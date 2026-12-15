import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { verifyWorkspaceRanges } from '../verify-workspace-ranges.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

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

test('allows workspace:^ and non-workspace runtime ranges, plus any workspace: range in devDependencies', () => {
  const root = createFixture({
    foo: {
      name: '@equinor/foo',
      dependencies: {
        '@equinor/bar': 'workspace:^',
        semver: '^7.7.4',
        pinned: '1.2.3',
        react: 'catalog:react',
      },
      peerDependencies: { '@equinor/baz': 'workspace:^', react: '^19.0.0' },
      optionalDependencies: { '@equinor/qux': 'workspace:^' },
      devDependencies: {
        '@equinor/dev-star': 'workspace:*',
        '@equinor/dev-tilde': 'workspace:~',
        '@equinor/dev-exact': 'workspace:1.2.3',
      },
    },
  });
  try {
    assert.deepEqual(verifyWorkspaceRanges(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('flags non-workspace:^ runtime workspace: specifiers in public packages', () => {
  const root = createFixture({
    foo: {
      name: '@equinor/foo',
      dependencies: {
        '@equinor/star': 'workspace:*',
        '@equinor/exact': 'workspace:1.2.3',
        '@equinor/ok': 'workspace:^',
      },
      peerDependencies: { '@equinor/tilde': 'workspace:~' },
      optionalDependencies: { '@equinor/caret-exact': 'workspace:^1.2.3' },
    },
  });
  try {
    const problems = verifyWorkspaceRanges(root);
    assert.deepEqual(
      problems.map((p) => `${p.field}.${p.dependency}=${p.specifier}`),
      [
        'dependencies.@equinor/star=workspace:*',
        'dependencies.@equinor/exact=workspace:1.2.3',
        'peerDependencies.@equinor/tilde=workspace:~',
        'optionalDependencies.@equinor/caret-exact=workspace:^1.2.3',
      ],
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
      dependencies: {
        '@equinor/a': 'workspace:*',
        '@equinor/b': 'workspace:~',
        '@equinor/c': 'workspace:1.2.3',
      },
    },
  });
  try {
    assert.deepEqual(verifyWorkspaceRanges(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('current repository uses workspace:^ for all runtime workspace: dependencies in public packages', () => {
  assert.deepEqual(verifyWorkspaceRanges(repoRoot), []);
});
