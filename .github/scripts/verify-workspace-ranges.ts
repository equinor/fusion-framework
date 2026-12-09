/**
 * Prevents public workspace packages from pinning internal runtime dependencies
 * with `workspace:*`, which resolves to exact versions on publish and causes
 * duplicate framework instances when consumers upgrade (especially on `next`).
 *
 * Usage: `node .github/scripts/verify-workspace-ranges.ts`
 *
 * @packageDocumentation
 */

import { globSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RUNTIME_DEPENDENCY_FIELDS = [
  'dependencies',
  'peerDependencies',
  'optionalDependencies',
] as const;

/** Union of runtime manifest dependency field names inspected by this check. */
export type RuntimeDependencyField = (typeof RUNTIME_DEPENDENCY_FIELDS)[number];

/** Violation reported when a public package pins a runtime workspace dependency with `workspace:*`. */
export interface WorkspaceRangeProblem {
  /** Workspace-relative path to the offending `package.json`. */
  file: string;
  /** Package name from the manifest, falling back to its file path. */
  packageName: string;
  /** Runtime dependency field containing the forbidden `workspace:*` pin. */
  field: RuntimeDependencyField;
  /** Dependency name pinned with `workspace:*`. */
  dependency: string;
  /** Offending version specifier value. */
  specifier: string;
}

/**
 * Type guard verifying a parsed JSON value is a non-null plain object.
 *
 * @param value - Unknown JSON value
 * @returns True when `value` is a plain object record
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Finds all `workspace:*` runtime dependency violations across public packages
 * under `packages/**`.
 *
 * @param repoRoot - Absolute path to the repository root
 * @returns List of detected `workspace:*` runtime dependency violations
 */
export function verifyWorkspaceRanges(repoRoot: string): WorkspaceRangeProblem[] {
  const problems: WorkspaceRangeProblem[] = [];
  const manifestPaths = globSync('packages/**/package.json', {
    cwd: repoRoot,
    exclude: (path: string) => path.includes('node_modules') || path.includes('/dist/'),
  }).sort();

  // Check every workspace package manifest in deterministic path order.
  for (const manifestPath of manifestPaths) {
    const manifest: unknown = JSON.parse(readFileSync(resolve(repoRoot, manifestPath), 'utf8'));

    // Private packages are never published to npm, so exact workspace pins do not leak to consumers.
    if (!isRecord(manifest) || manifest.private === true) {
      // Skip non-object or private manifests that cannot publish exact pins.
      continue;
    }

    const packageName = typeof manifest.name === 'string' ? manifest.name : manifestPath;

    // Inspect each runtime dependency section that survives into published package manifests.
    for (const field of RUNTIME_DEPENDENCY_FIELDS) {
      const deps = manifest[field];
      // Skip absent or non-object dependency sections.
      if (!isRecord(deps)) {
        // Move to the next runtime dependency section.
        continue;
      }
      // Flag any exact `workspace:*` specifier that would publish an exact version pin.
      for (const [dependency, specifier] of Object.entries(deps)) {
        // Only exact `workspace:*` pins violate the caret-range policy.
        if (specifier === 'workspace:*') {
          problems.push({
            file: manifestPath,
            packageName,
            field,
            dependency,
            specifier,
          });
        }
      }
    }
  }

  return problems;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
// Execute the CLI entrypoint only when invoked directly via `node`, not when imported by tests.
if (isMain) {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const problems = verifyWorkspaceRanges(repoRoot);

  // Exit cleanly when all public packages comply with the workspace range policy.
  if (problems.length === 0) {
    console.log('✓ public packages use workspace ranges (no runtime workspace:* pins)');
    process.exit(0);
  }

  console.error(`✗ ${problems.length} workspace:* runtime dependency problem(s) found:\n`);

  // Report each offending manifest path, dependency field, and package name.
  for (const problem of problems) {
    console.error(
      `  ${relative(repoRoot, resolve(repoRoot, problem.file))}: ${problem.field}.${problem.dependency} uses "${problem.specifier}" (use "workspace:^")`,
    );
  }

  console.error(
    '\nReplace runtime workspace:* specifiers with workspace:^ so published packages emit caret ranges.',
  );
  process.exit(1);
}
