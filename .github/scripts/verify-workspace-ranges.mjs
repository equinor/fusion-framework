// Prevent public workspace packages from pinning internal runtime dependencies
// with `workspace:*`, which resolves to exact versions on publish and causes
// duplicate framework instances when consumers upgrade (especially on `next`).
//
// Usage: node .github/scripts/verify-workspace-ranges.mjs

import { globSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RUNTIME_DEPENDENCY_FIELDS = [
  'dependencies',
  'peerDependencies',
  'optionalDependencies',
];

/**
 * Finds all `workspace:*` runtime dependency violations across public packages
 * under `packages/**`.
 *
 * @param {string} repoRoot
 * @returns {Array<{ file: string, packageName: string, field: string, dependency: string, specifier: string }>}
 */
export function findWorkspaceRangeProblems(repoRoot) {
  const problems = [];
  const manifestPaths = globSync('packages/**/package.json', {
    cwd: repoRoot,
    exclude: (path) => path.includes('node_modules') || path.includes('/dist/'),
  }).sort();

  for (const manifestPath of manifestPaths) {
    const manifest = JSON.parse(readFileSync(resolve(repoRoot, manifestPath), 'utf8'));

    if (manifest.private) {
      continue;
    }

    for (const field of RUNTIME_DEPENDENCY_FIELDS) {
      const deps = manifest[field];
      if (!deps || typeof deps !== 'object') {
        continue;
      }
      for (const [dependency, specifier] of Object.entries(deps)) {
        if (specifier === 'workspace:*') {
          problems.push({
            file: manifestPath,
            packageName: manifest.name ?? manifestPath,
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
if (isMain) {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const problems = findWorkspaceRangeProblems(repoRoot);

  if (problems.length === 0) {
    console.log('✓ public packages use workspace ranges (no runtime workspace:* pins)');
    process.exit(0);
  }

  console.error(`✗ ${problems.length} workspace:* runtime dependency problem(s) found:\n`);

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
