const MAX_BYTES = 1_048_576;
const MAX_DEPTH = 32;

function requireValid(condition: unknown, location: string, reason: string): asserts condition {
  // Fail on the first invalid field so the pack error stays bounded.
  if (!condition) throw new Error(`Invalid routes.json: ${location}: ${reason}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateText(value: unknown, location: string): void {
  requireValid(typeof value === 'string', location, 'Expected a string.');
  requireValid(value.isWellFormed(), location, 'Unpaired Unicode surrogates are not allowed.');
  requireValid(!/\p{Cc}/u.test(value), location, 'Control characters are not allowed.');
  requireValid(!/\p{Bidi_Control}/u.test(value), location, 'Bidi controls are not allowed.');
  requireValid(!/<[A-Za-z/!?]/.test(value), location, 'Expected plain text without markup tags.');

  // Match .NET's whitespace handling, including spaces inside link schemes.
  const compact = value.replace(/\p{White_Space}+/gu, '');
  requireValid(
    !/(javascript|vbscript):|data:([A-Za-z]+\/|[,;])/i.test(compact),
    location,
    'Script and data links are not allowed.',
  );
}

function validateExtension(value: unknown, location: string, depth: number): void {
  // The service checks strings even within otherwise untyped future fields.
  if (typeof value === 'string') validateText(value, location);
  // Only containers count towards the JSON depth limit.
  if (!Array.isArray(value) && !isRecord(value)) return;
  requireValid(depth <= MAX_DEPTH, location, `JSON nesting exceeds ${MAX_DEPTH} levels.`);

  // Only objects have property names that need validation as text.
  if (Array.isArray(value)) {
    // Preserve offsets in errors from nested array values.
    value.forEach((item, index) => {
      validateExtension(item, `${location}[${index}]`, depth + 1);
    });
  } else {
    // Validate names before including them in locations shown in the terminal.
    for (const [name, item] of Object.entries(value)) {
      validateText(name, `${location} property name`);
      validateExtension(item, `${location}.${name.slice(0, 50)}`, depth + 1);
    }
  }
}

function validateOptions(value: unknown, location: string): void {
  requireValid(
    isRecord(value),
    `${location}[2]`,
    'Expected an object with optional params and search.',
  );
  // Known options are parameter maps; future options only have to pass the general JSON rules.
  for (const [key, field] of Object.entries(value)) {
    // The service preserves future options, so don't strip or coerce them.
    if (key !== 'params' && key !== 'search') {
      validateText(key, `${location}[2] property name`);
      validateExtension(field, `${location}.${key.slice(0, 50)}`, 5);
      // The name and value constraints below only apply to params and search.
      continue;
    }

    const fieldLocation = `${location}.${key}`;
    requireValid(
      isRecord(field),
      fieldLocation,
      'Expected an object mapping names to descriptions.',
    );
    const namePattern = key === 'params' ? /^[A-Za-z0-9_-]+$/ : /^\$?[A-Za-z0-9_.-]+$/;
    // Search keys can include Fusion's `$contextId` or dotted names; path params cannot.
    for (const [name, description] of Object.entries(field)) {
      // Quote invalid names so control characters cannot alter the error output.
      requireValid(
        namePattern.test(name),
        `${fieldLocation}[${JSON.stringify(name.slice(0, 50))}]`,
        'Invalid parameter name.',
      );
      validateText(description, `${fieldLocation}.${name.slice(0, 50)}`);
    }
  }
}

/**
 * Serializes app routes and checks the Apps service v1 upload contract before packing.
 * @param routes - The resolved, nonempty route entries from the app manifest.
 * @returns Compact JSON to write to `routes.json`.
 * @throws If the serialized payload is invalid or exceeds the service's size limit.
 */
export function serializeAppRoutes(routes: readonly unknown[]): string {
  let json: string;
  try {
    json = JSON.stringify({ schemaVersion: 1, routes });
  } catch (cause) {
    throw new Error('Invalid routes.json: routes: Could not serialize route metadata.', { cause });
  }

  const bytes = Buffer.byteLength(json);
  requireValid(
    bytes <= MAX_BYTES,
    'file size',
    `${bytes} bytes exceeds the 1 MiB limit (${MAX_BYTES} bytes).`,
  );

  // Check the wire representation, not the input: JSON serialization can invoke toJSON or change values.
  const payload: unknown = JSON.parse(json);
  requireValid(isRecord(payload) && payload.schemaVersion === 1, 'schemaVersion', 'Expected 1.');
  requireValid(
    Array.isArray(payload.routes) && payload.routes.length > 0,
    'routes',
    'Expected a nonempty array of route tuples.',
  );

  // Use the service's field names rather than tuple offsets for known fields in errors.
  payload.routes.forEach((entry: unknown, index) => {
    const location = `routes[${index}]`;
    requireValid(
      Array.isArray(entry) && entry.length >= 2,
      location,
      'Expected a [path, description, options?] tuple.',
    );
    const [path, description, options, ...extensions]: unknown[] = entry;
    requireValid(
      typeof path === 'string' &&
        /^[A-Za-z0-9/_\-.~:*?]*$/.test(path) &&
        !path.startsWith('//') &&
        !path.includes('..') &&
        !/^[A-Za-z][A-Za-z0-9+.-]*:/.test(path),
      `${location}.path`,
      'Expected an app route path without a URL scheme, // prefix or "..".',
    );
    validateText(description, `${location}.description`);
    // An omitted third position is valid, but an explicit null is not an options object.
    if (entry.length > 2) validateOptions(options, location);
    // Later positions are reserved for extensions, not part of the known tuple.
    extensions.forEach((extension, i) => {
      validateExtension(extension, `${location}[${i + 3}]`, 4);
    });
  });

  return json;
}
