# @equinor/fusion-load-env

Lightweight Node.js utilities for loading, parsing, and serializing environment variables with prefix-based namespacing.  
Use it to read `.env` files at startup, convert between flat `KEY=value` records and nested configuration objects, and ensure only variables with a known prefix leak into your application.

Use `@equinor/fusion-load-env` in Node.js CLIs, build scripts, and dev servers that need namespaced
environment configuration. For browser-exposed environment values, use your bundler's environment
handling instead; this package reads the filesystem and `process.env`.

```mermaid
flowchart LR
    A[".env files"] --> B["loadEnv"]
    C["process.env overrides"] --> B
    B --> D["Prefix-filtered flat record"]
    D --> E["envToObject"]
    F["Nested config object"] --> G["objectToEnv"]
    G --> H["Flat string record"]
```

## When to use this package

- You need to load `.env` / `.env.local` / `.env.<mode>` files in a Node CLI, dev-server, or build script.
- You want to convert a nested config object into `UPPER_SNAKE_CASE` env vars (e.g. for Docker or CI).
- You want to rehydrate structured config from `process.env` at runtime.

## Installation

```bash
pnpm add @equinor/fusion-load-env
```

## Quick start

```ts
import { loadEnv, envToObject, objectToEnv, DEFAULT_ENV_PREFIX } from '@equinor/fusion-load-env';

// .env.dev can contain: FUSION_API_URL='"https://api.example.com"'
// 1. Load FUSION_* variables from .env files for "dev" mode
const env = loadEnv({ mode: 'dev' });

// 2. Parse the flat env record into a nested config object
const config = envToObject<{ api: { url: string } }>(env);
// → { api: { url: '...' } }

// 3. Serialize a config object back to flat env vars
const flat = objectToEnv({ api: { url: 'https://example.com' } });
// → { FUSION_API_URL: 'https://example.com' }
```

> [!TIP]
> **For newcomers:** Set `mode` to load `.env.<mode>` and pass one prefix to keep the returned
> variables scoped to your app.

## Key concepts

### Prefix namespacing

Every utility defaults to the `FUSION` prefix (exported as `DEFAULT_ENV_PREFIX`).  
Only variables whose key starts with the prefix are included when loading or parsing, and the prefix is prepended when serializing. Pass a custom `prefix` / `prefixes` option to override.

### Mode-specific `.env` files

`loadEnv` resolves files in this order (later files override earlier ones):

| Priority | File                    |
| -------- | ----------------------- |
| 1        | `.env`                  |
| 2        | `.env.local`            |
| 3        | `.env.<mode>`           |
| 4        | `.env.<mode>.local`     |

Inline `process.env` values always take the highest priority so that CI/CD flags win.

### CamelCase flattening control

By default `envToObject` splits every `_` segment into a nested level. Pass `camelcase: ['SOME_KEY']` to keep specific suffixes flat and convert them to camelCase instead.

## API reference

| Export               | Description |
| -------------------- | ----------- |
| `loadEnv(options)`   | Load `.env` files for a given mode and return matching variables as a flat record. |
| `envToObject(env, options?)` | Parse a flat env-var record into a nested typed configuration object. |
| `objectToEnv(obj, options?)` | Serialize a nested config object into a flat `UPPER_SNAKE_CASE` record. |
| `DEFAULT_ENV_PREFIX` | The default prefix constant (`"FUSION"`). |

The root entry point exports `loadEnv`, `envToObject`, `objectToEnv`, and `DEFAULT_ENV_PREFIX`.
`loadEnv` accepts `envDir`, `mode`, and `prefixes`; `envToObject` accepts `prefix` and
`camelcase`; `objectToEnv` accepts `prefix`.

## Common patterns

### Custom prefix

```ts
const env = loadEnv({ mode: 'production', prefixes: 'MY_APP' });
const config = envToObject(env, { prefix: 'MY_APP' });
```

### Multiple prefixes

```ts
const env = loadEnv({ prefixes: ['FUSION', 'VITE'] });
```

### Serialize config for Docker

```ts
import { objectToEnv } from '@equinor/fusion-load-env';

const envRecord = objectToEnv(
  { clientId: 'abc-123', feature: { darkMode: true } },
  { prefix: 'FUSION' },
);
// { FUSION_CLIENT_ID: 'abc-123', FUSION_FEATURE_DARK_MODE: 'true' }
```

## Notes

- The mode name `"local"` is reserved and will throw — it conflicts with the `.local` file-suffix convention.
- Leaf values are JSON-parsed by `envToObject`, so booleans, numbers, arrays, objects, and quoted JSON strings can become native values. For a string literal, the value must still contain JSON quotes after dotenv parsing; for example, use `FUSION_NAME='"hello"'` in a dotenv file.
- Ensure `.env` files are listed in `.gitignore` to prevent secrets from being committed.

> [!NOTE]
> **For experts:** `envToObject` parses each matching leaf with `JSON.parse`; it expects JSON
> literals in the input record. `objectToEnv` stringifies leaves, so they are not automatic
> round-trip inverses for arbitrary strings.

## FAQ

### Which `.env` files are read, and in what order?

The loader checks `.env`, `.env.local`, `.env.<mode>`, and `.env.<mode>.local`. Later files
override earlier file values; matching values in `process.env` take final precedence.

### Does `loadEnv()` return every environment variable?

No. It returns only keys beginning with one of the configured `prefixes` (default: `FUSION`).
Pass a string or an array of prefixes to include other namespaces.

### Why does `envToObject()` reject a plain string?

Every included leaf is parsed as JSON. Encode a string as a JSON string literal in the input record
(for example, the value should be `"hello"` including its JSON quotes), or keep it in the flat
record instead.

### Can `objectToEnv()` serialize arrays as nested variables?

No. It recursively flattens plain nested objects. Other leaves, including arrays, are converted
with `String()`.

## Further reading

- [Runtime config importing](../imports/README.md)
- [Environment-based log-level resolution](../log/README.md)