import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { PackageManifest } from './cascade-bundler-releases.ts';
import {
  BUNDLER_RULES,
  cascadeBundlerReleases,
  loadWorkspacePackages,
  parseChangesetFrontmatter,
} from './cascade-bundler-releases.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

interface FixtureOptions {
  changesets?: Record<string, string>;
  preJson?: Record<string, unknown>;
}

/**
 * Creates a temporary workspace fixture with package manifests, changesets, and optional `pre.json`.
 *
 * @param packages - Map of relative directory under `packages/` to `package.json` content
 * @param options - Optional changeset files and `pre.json` payload
 * @returns Absolute path to the temporary fixture root
 */
function createFixture(
  packages: Record<string, PackageManifest>,
  { changesets = {}, preJson }: FixtureOptions = {},
): string {
  const root = mkdtempSync(join(tmpdir(), 'fusion-cascade-test-'));
  const changesetDir = join(root, '.changeset');
  mkdirSync(changesetDir, { recursive: true });

  for (const [relDir, manifest] of Object.entries(packages)) {
    const pkgDir = join(root, 'packages', relDir);
    mkdirSync(pkgDir, { recursive: true });
    writeFileSync(join(pkgDir, 'package.json'), JSON.stringify(manifest, null, 2), 'utf8');
  }

  for (const [id, content] of Object.entries(changesets)) {
    writeFileSync(join(changesetDir, `${id}.md`), content, 'utf8');
  }

  if (preJson !== undefined) {
    writeFileSync(join(changesetDir, 'pre.json'), JSON.stringify(preJson, null, 2), 'utf8');
  }

  return root;
}

const samplePackages: Record<string, PackageManifest> = {
  'modules/http': {
    name: '@equinor/fusion-framework-module-http',
    version: '10.0.0',
  },
  framework: {
    name: '@equinor/fusion-framework',
    version: '9.0.0',
    dependencies: {
      '@equinor/fusion-framework-module-http': 'workspace:^',
    },
  },
  'dev-server': {
    name: '@equinor/fusion-framework-dev-server',
    version: '2.0.0',
    dependencies: {
      '@equinor/fusion-framework-vite-plugin-spa': 'workspace:^',
    },
  },
  'vite-plugins/spa': {
    name: '@equinor/fusion-framework-vite-plugin-spa',
    version: '5.0.0',
    dependencies: {
      '@equinor/fusion-framework-module-http': 'workspace:^',
    },
  },
  'dev-portal': {
    name: '@equinor/fusion-framework-dev-portal',
    version: '11.0.0',
    devDependencies: {
      '@equinor/fusion-framework': 'workspace:*',
      '@equinor/fusion-framework-dev-server': 'workspace:*',
    },
  },
  'cli-plugins/mock-server': {
    name: '@equinor/fusion-framework-cli-plugin-mock-server',
    version: '0.3.0',
  },
  cli: {
    name: '@equinor/fusion-framework-cli',
    version: '15.0.0',
    dependencies: {
      '@equinor/fusion-framework-dev-portal': 'workspace:^',
      '@equinor/fusion-framework-dev-server': 'workspace:^',
    },
    devDependencies: {
      '@equinor/fusion-framework-cli-plugin-mock-server': 'workspace:^',
      '@equinor/fusion-framework-module-http': 'workspace:*',
    },
  },
  'linting/rules': {
    name: '@equinor/fusion-framework-lint-rules',
    version: '1.0.0',
  },
  'linting/config': {
    name: '@equinor/fusion-framework-lint-config',
    version: '1.0.0',
    dependencies: {
      '@equinor/fusion-framework-lint-rules': 'workspace:^',
    },
  },
  'linting/lsp': {
    name: '@equinor/fusion-framework-lint-lsp',
    version: '0.2.0',
    dependencies: {
      '@equinor/fusion-framework-lint-config': 'workspace:^',
    },
  },
  'linting/vscode': {
    name: 'fusion-ts-lint-vscode',
    version: '0.3.0',
    private: true,
    devDependencies: {
      '@equinor/fusion-framework-lint-lsp': 'workspace:^',
    },
  },
};

test('parseChangesetFrontmatter handles quoted, single-quoted, unquoted, and CRLF entries', () => {
  const input =
    '---\r\n"@equinor/a": patch\r\n\'@equinor/b\': minor\r\nfusion-ts-lint-vscode: major\r\n---\r\n\r\nBody';
  assert.deepEqual(parseChangesetFrontmatter(input), [
    { name: '@equinor/a', type: 'patch' },
    { name: '@equinor/b', type: 'minor' },
    { name: 'fusion-ts-lint-vscode', type: 'major' },
  ]);
});

test('cascades transitively to dev-portal, vite-plugin-spa, and cli when a bundled leaf changes', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'fix-http': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nFix retry.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(
      result.created.map((item) => ({ name: item.name, type: item.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'patch' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'patch' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'patch' },
      ],
    );
    const cliItem = result.created.find((item) => item.name === '@equinor/fusion-framework-cli');
    assert.ok(cliItem);
    assert.deepEqual(cliItem.triggers, [
      '@equinor/fusion-framework-dev-portal',
      '@equinor/fusion-framework-module-http',
    ]);
    assert.equal(existsSync(cliItem.path), true);
    assert.match(readFileSync(cliItem.path, 'utf8'), /"@equinor\/fusion-framework-cli": patch/);

    // Re-running before `changeset version` is a no-op (no duplicate changesets).
    const secondRun = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(secondRun.created, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('propagates minor bumps and caps major triggers at minor', () => {
  const minorRoot = createFixture(samplePackages, {
    changesets: {
      'feat-http': '---\n"@equinor/fusion-framework-module-http": minor\n---\n\nNew feature.\n',
    },
  });
  const majorRoot = createFixture(samplePackages, {
    changesets: {
      'breaking-http': '---\n"@equinor/fusion-framework-module-http": major\n---\n\nBreaking.\n',
    },
  });
  try {
    const minorResult = cascadeBundlerReleases({ repoRoot: minorRoot });
    assert.deepEqual(
      minorResult.created.map((item) => ({ name: item.name, type: item.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'minor' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'minor' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'minor' },
      ],
    );
    for (const item of minorResult.created) {
      assert.match(readFileSync(item.path, 'utf8'), new RegExp(`"${item.name}": minor`));
    }

    const majorResult = cascadeBundlerReleases({ repoRoot: majorRoot });
    assert.deepEqual(
      majorResult.created.map((item) => ({ name: item.name, type: item.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'minor' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'minor' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'minor' },
      ],
    );
    for (const item of majorResult.created) {
      assert.match(readFileSync(item.path, 'utf8'), new RegExp(`"${item.name}": minor`));
    }
  } finally {
    rmSync(minorRoot, { recursive: true, force: true });
    rmSync(majorRoot, { recursive: true, force: true });
  }
});

test('escalates an existing explicit patch changeset to minor and skips existing minor/major', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'feat-http': '---\n"@equinor/fusion-framework-module-http": minor\n---\n\nNew feature.\n',
      'patch-portal': '---\n"@equinor/fusion-framework-dev-portal": patch\n---\n\nUI tweak.\n',
      'minor-spa': '---\n"@equinor/fusion-framework-vite-plugin-spa": minor\n---\n\nSPA feat.\n',
      'major-cli': '---\n"@equinor/fusion-framework-cli": major\n---\n\nCLI breaking.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    // Only dev-portal needs escalation from patch -> minor; spa (minor) and cli (major) are skipped.
    assert.deepEqual(
      result.created.map((item) => ({ name: item.name, type: item.type })),
      [{ name: '@equinor/fusion-framework-dev-portal', type: 'minor' }],
    );
    assert.match(
      readFileSync(result.created[0].path, 'utf8'),
      /"@equinor\/fusion-framework-dev-portal": minor/,
    );

    // Re-running after emitting the escalation changeset is a no-op.
    const secondRun = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(secondRun.created, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cascades dev-portal to cli even when dev-portal is bumped directly (capped at minor)', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'portal-major': '---\n"@equinor/fusion-framework-dev-portal": major\n---\n\nBreaking UI.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(
      result.created.map((item) => ({ name: item.name, type: item.type, triggers: item.triggers })),
      [
        {
          name: '@equinor/fusion-framework-cli',
          type: 'minor',
          triggers: ['@equinor/fusion-framework-dev-portal'],
        },
      ],
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('skips excluded non-bundled devDependencies (dev-server on dev-portal, mock-server on cli)', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'dev-server-fix': '---\n"@equinor/fusion-framework-dev-server": patch\n---\n\nFix.\n',
      'mock-fix': '---\n"@equinor/fusion-framework-cli-plugin-mock-server": patch\n---\n\nFix.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(result.created, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cascades lint-rules -> lint-lsp -> fusion-ts-lint-vscode', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'lint-rule-fix': '---\n"@equinor/fusion-framework-lint-rules": patch\n---\n\nRule fix.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(
      result.created.map((item) => item.name),
      ['@equinor/fusion-framework-lint-lsp', 'fusion-ts-lint-vscode'],
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('ignores consumed pre.json changesets in pre-release mode and avoids ID collisions', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'old-http': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nAlready released.\n',
      'new-lint': '---\n"@equinor/fusion-framework-lint-rules": patch\n---\n\nNew pre-release.\n',
    },
    preJson: {
      mode: 'pre',
      tag: 'next',
      initialVersions: {},
      changesets: ['old-http'],
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    // Only the new unconsumed lint changeset triggers cascades — old-http is ignored.
    assert.deepEqual(
      result.created.map((item) => item.name),
      ['@equinor/fusion-framework-lint-lsp', 'fusion-ts-lint-vscode'],
    );

    // Simulate consuming those changesets in pre.json, then landing a second pre-release changeset
    // that cascades to the same packages — generated IDs must not collide with consumed ones.
    const prePath = join(root, '.changeset', 'pre.json');
    const firstIds = result.created.map((item) => item.id);
    writeFileSync(
      prePath,
      JSON.stringify(
        {
          mode: 'pre',
          tag: 'next',
          initialVersions: {},
          changesets: ['old-http', 'new-lint', ...firstIds],
        },
        null,
        2,
      ),
      'utf8',
    );
    writeFileSync(
      join(root, '.changeset', 'second-lint.md'),
      '---\n"@equinor/fusion-framework-lint-rules": patch\n---\n\nSecond pre-release.\n',
      'utf8',
    );

    const secondResult = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(
      secondResult.created.map((item) => item.name),
      ['@equinor/fusion-framework-lint-lsp', 'fusion-ts-lint-vscode'],
    );
    for (const item of secondResult.created) {
      assert.equal(firstIds.includes(item.id), false, `expected fresh ID, got reused ${item.id}`);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('does nothing in pre-release mode when all changesets on disk are already consumed', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'old-http': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nAlready released.\n',
    },
    preJson: {
      mode: 'pre',
      tag: 'next',
      initialVersions: {},
      changesets: ['old-http'],
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root });
    assert.deepEqual(result.created, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('respects dryRun without writing any files', () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'portal-fix': '---\n"@equinor/fusion-framework-dev-portal": patch\n---\n\nUI tweak.\n',
    },
  });
  try {
    const result = cascadeBundlerReleases({ repoRoot: root, dryRun: true });
    assert.equal(result.created.length, 1);
    assert.equal(existsSync(result.created[0].path), false);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('every package declared in BUNDLER_RULES exists in the repository workspace', () => {
  const manifests = loadWorkspacePackages(repoRoot);
  for (const rule of BUNDLER_RULES) {
    assert.ok(manifests.has(rule.name), `missing bundler package ${rule.name} in workspace`);
    for (const dep of [...(rule.exclude ?? []), ...(rule.cascadeOn ?? [])]) {
      assert.ok(manifests.has(dep), `missing referenced package ${dep} in rule for ${rule.name}`);
    }
  }
});
