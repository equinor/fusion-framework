import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { findWorkspaceRangeProblems } from './verify-workspace-ranges.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * Creates a temporary workspace fixture populated with `packages/<dir>/package.json` files.
 *
 * @param packages - Map of relative directory under `packages/` to manifest JSON objects
 * @returns Absolute path to the temporary fixture root
 */
function createFixture(packages: Record<string, Record<string, unknown>>): string {
  const root = mkdtempSync(join(tmpdir(), 'fusion-workspace-ranges-test-'));
  for (const [relDir, manifest] of Object.entries(packages)) {
    const dir = join(root, 'packages', relDir);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'package.json'), JSON.stringify(manifest, null, 2), 'utf8');
  }
  return root;
}

test('passes when public packages use workspace:^ in runtime fields and allows workspace:* in devDependencies', () => {
  const root = createFixture({
    foo: {
      name: '@equinor/foo',
      dependencies: { '@equinor/bar': 'workspace:^' },
      peerDependencies: { '@equinor/baz': 'workspace:^' },
      optionalDependencies: { '@equinor/qux': 'workspace:^' },
      devDependencies: { '@equinor/dev': 'workspace:*' },
    },
  });
  try {
    assert.deepEqual(findWorkspaceRangeProblems(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('flags workspace:* in dependencies, peerDependencies, and optionalDependencies of public packages', () => {
  const root = createFixture({
    foo: {
      name: '@equinor/foo',
      dependencies: { '@equinor/a': 'workspace:*', '@equinor/ok': 'workspace:^' },
      peerDependencies: { '@equinor/b': 'workspace:*' },
      optionalDependencies: { '@equinor/c': 'workspace:*' },
    },
  });
  try {
    const problems = findWorkspaceRangeProblems(root);
    assert.deepEqual(
      problems.map((p) => `${p.field}.${p.dependency}`),
      ['dependencies.@equinor/a', 'peerDependencies.@equinor/b', 'optionalDependencies.@equinor/c'],
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('ignores private packages', () => {
  const root = createFixture({
    internal: {
      name: 'internal-tool',
      private: true,
      dependencies: { '@equinor/a': 'workspace:*' },
    },
  });
  try {
    assert.deepEqual(findWorkspaceRangeProblems(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('current repository has zero runtime workspace:* pins in public packages', () => {
  assert.deepEqual(findWorkspaceRangeProblems(repoRoot), []);
});
