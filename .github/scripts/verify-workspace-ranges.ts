/**
 * Prevents public workspace packages from declaring internal runtime dependencies
 * with any `workspace:` specifier other than `workspace:^` (for example `workspace:*`,
 * `workspace:~`, or `workspace:1.2.3`), which publish exact or overly tight version
 * constraints and hinder deduplication when consumers upgrade.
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

/** Violation reported when a public package uses a runtime `workspace:` specifier other than `workspace:^`. */
export interface WorkspaceRangeProblem {
  /** Workspace-relative path to the offending `package.json`. */
  file: string;
  /** Package name from the manifest, falling back to its file path. */
  packageName: string;
  /** Runtime dependency field containing the disallowed `workspace:` specifier. */
  field: RuntimeDependencyField;
  /** Dependency name using a disallowed `workspace:` specifier. */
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
 * Finds all runtime `workspace:` dependency specifiers other than `workspace:^`
 * across public packages under `packages/**`.
 *
 * @param repoRoot - Absolute path to the repository root
 * @returns List of detected runtime `workspace:` range violations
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

    // Private packages are never published to npm, so workspace pins do not leak to consumers.
    if (!isRecord(manifest) || manifest.private === true) {
      // Skip non-object or private manifests that cannot publish restricted workspace ranges.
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
      // Flag any runtime `workspace:` specifier other than `workspace:^`.
      for (const [dependency, specifier] of Object.entries(deps)) {
        // Reject `workspace:*`, `workspace:~`, `workspace:1.2.3`, etc. while leaving non-workspace ranges alone.
        if (
          typeof specifier === 'string' &&
          specifier.startsWith('workspace:') &&
          specifier !== 'workspace:^'
        ) {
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
    console.log('✓ public packages use workspace:^ for all runtime workspace dependencies');
    process.exit(0);
  }

  console.error(`✗ ${problems.length} runtime workspace range problem(s) found:\n`);

  // Report each offending manifest path, dependency field, and package name.
  for (const problem of problems) {
    console.error(
      `  ${relative(repoRoot, resolve(repoRoot, problem.file))}: ${problem.field}.${problem.dependency} uses "${problem.specifier}" (use "workspace:^")`,
    );
  }

  console.error(
    '\nReplace runtime workspace: specifiers other than workspace:^ with workspace:^ so published packages emit caret ranges.',
  );
  process.exit(1);
}
