import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { enterPre, exitPre } from '@changesets/pre';
import type { BundlerCascadeConfig } from '../changeset-version.ts';
import { changesetVersion } from '../changeset-version.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const cliScriptPath = resolve(dirname(fileURLToPath(import.meta.url)), '../changeset-version.ts');
const repoCascadeConfig = JSON.parse(
  readFileSync(join(repoRoot, '.changeset', 'bundler-cascade.json'), 'utf8'),
) as BundlerCascadeConfig;

interface FixtureManifest {
  name: string;
  version: string;
  private?: boolean;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

interface FixtureOptions {
  changesets?: Record<string, string>;
  cascadeConfig?: unknown;
  omitCascadeConfig?: boolean;
  rawCascadeConfig?: string;
}

const samplePackages: Record<string, FixtureManifest> = {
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

function createFixture(
  packages: Record<string, FixtureManifest>,
  {
    changesets = {},
    cascadeConfig = repoCascadeConfig,
    omitCascadeConfig = false,
    rawCascadeConfig,
  }: FixtureOptions = {},
): string {
  const root = mkdtempSync(join(tmpdir(), 'fusion-changeset-version-test-'));
  const changesetDir = join(root, '.changeset');
  mkdirSync(changesetDir, { recursive: true });

  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({ name: 'test-workspace', private: true }, null, 2),
    'utf8',
  );
  writeFileSync(join(root, 'pnpm-workspace.yaml'), 'packages:\n  - "packages/**"\n', 'utf8');
  writeFileSync(
    join(changesetDir, 'config.json'),
    JSON.stringify(
      {
        changelog: '@changesets/changelog-git',
        format: false,
        fixed: [],
        linked: [],
        ignore: [],
        commit: false,
        access: 'public',
        baseBranch: 'main',
        updateInternalDependencies: 'minor',
        privatePackages: { version: true, tag: true },
        ___experimentalUnsafeOptions_WILL_CHANGE_IN_PATCH: {
          onlyUpdatePeerDependentsWhenOutOfRange: true,
        },
      },
      null,
      2,
    ),
    'utf8',
  );

  if (!omitCascadeConfig) {
    const content =
      rawCascadeConfig !== undefined ? rawCascadeConfig : JSON.stringify(cascadeConfig, null, 2);
    writeFileSync(join(changesetDir, 'bundler-cascade.json'), content, 'utf8');
  }

  for (const [relDir, manifest] of Object.entries(packages)) {
    const pkgDir = join(root, 'packages', relDir);
    mkdirSync(pkgDir, { recursive: true });
    writeFileSync(join(pkgDir, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  }

  for (const [id, content] of Object.entries(changesets)) {
    writeFileSync(join(changesetDir, `${id}.md`), content, 'utf8');
  }

  execFileSync('git', ['init', '-q'], { cwd: root });
  return root;
}

function readPkgJson(root: string, relDir: string): FixtureManifest {
  return JSON.parse(
    readFileSync(join(root, 'packages', relDir, 'package.json'), 'utf8'),
  ) as FixtureManifest;
}

function listMarkdownFiles(dir: string): string[] {
  if (!existsSync(dir)) {
    return [];
  }
  return readdirSync(dir)
    .filter((entry) => entry.endsWith('.md'))
    .sort();
}

test('cascades patch transitively, updates manifests and changelogs, and leaves zero synthetic changeset files', async () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'fix-http': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nFix retry.\n',
    },
  });
  try {
    const result = await changesetVersion({ cwd: root });
    assert.deepEqual(
      result.cascades.map((c) => ({ name: c.name, type: c.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'patch' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'patch' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'patch' },
      ],
    );
    const cliCascade = result.cascades.find((c) => c.name === '@equinor/fusion-framework-cli');
    assert.ok(cliCascade);
    assert.deepEqual(cliCascade.triggers, [
      '@equinor/fusion-framework-dev-portal',
      '@equinor/fusion-framework-module-http',
    ]);

    assert.equal(readPkgJson(root, 'modules/http').version, '10.0.1');
    assert.equal(readPkgJson(root, 'framework').version, '9.0.0');
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.0.1');
    assert.equal(readPkgJson(root, 'vite-plugins/spa').version, '5.0.1');
    assert.equal(readPkgJson(root, 'cli').version, '15.0.1');

    const cliChangelog = readFileSync(join(root, 'packages/cli/CHANGELOG.md'), 'utf8');
    assert.match(cliChangelog, /## 15\.0\.1/);
    assert.match(cliChangelog, /Internal: rebuild release for updated workspace dependencies/);
    assert.match(cliChangelog, /`@equinor\/fusion-framework-dev-portal`/);

    assert.deepEqual(listMarkdownFiles(join(root, '.changeset')), []);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset/pre')), []);

    const secondRun = await changesetVersion({ cwd: root });
    assert.deepEqual(secondRun.cascades, []);
    assert.deepEqual(secondRun.releasePlan.releases, []);
    assert.deepEqual(secondRun.touchedFiles, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('propagates minor bumps, caps major triggers at minor, and respects maxCascadeBump patch', async () => {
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
  const patchCapRoot = createFixture(samplePackages, {
    changesets: {
      'feat-http': '---\n"@equinor/fusion-framework-module-http": minor\n---\n\nNew feature.\n',
    },
    cascadeConfig: {
      ...repoCascadeConfig,
      maxCascadeBump: 'patch',
    },
  });

  try {
    const minorResult = await changesetVersion({ cwd: minorRoot });
    assert.deepEqual(
      minorResult.cascades.map((c) => ({ name: c.name, type: c.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'minor' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'minor' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'minor' },
      ],
    );
    assert.equal(readPkgJson(minorRoot, 'dev-portal').version, '11.1.0');
    assert.equal(readPkgJson(minorRoot, 'vite-plugins/spa').version, '5.1.0');
    assert.equal(readPkgJson(minorRoot, 'cli').version, '15.1.0');

    const majorResult = await changesetVersion({ cwd: majorRoot });
    assert.deepEqual(
      majorResult.cascades.map((c) => ({ name: c.name, type: c.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'minor' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'minor' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'minor' },
      ],
    );
    assert.equal(readPkgJson(majorRoot, 'modules/http').version, '11.0.0');
    assert.equal(readPkgJson(majorRoot, 'dev-portal').version, '11.1.0');
    assert.equal(readPkgJson(majorRoot, 'cli').version, '15.1.0');

    const patchCapResult = await changesetVersion({ cwd: patchCapRoot });
    assert.deepEqual(
      patchCapResult.cascades.map((c) => ({ name: c.name, type: c.type })),
      [
        { name: '@equinor/fusion-framework-cli', type: 'patch' },
        { name: '@equinor/fusion-framework-dev-portal', type: 'patch' },
        { name: '@equinor/fusion-framework-vite-plugin-spa', type: 'patch' },
      ],
    );
    assert.equal(readPkgJson(patchCapRoot, 'dev-portal').version, '11.0.1');
  } finally {
    rmSync(minorRoot, { recursive: true, force: true });
    rmSync(majorRoot, { recursive: true, force: true });
    rmSync(patchCapRoot, { recursive: true, force: true });
  }
});

test('escalates explicit patch to minor and skips bundlers already at minor or major', async () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'feat-http': '---\n"@equinor/fusion-framework-module-http": minor\n---\n\nNew feature.\n',
      'patch-portal': '---\n"@equinor/fusion-framework-dev-portal": patch\n---\n\nUI tweak.\n',
      'minor-spa': '---\n"@equinor/fusion-framework-vite-plugin-spa": minor\n---\n\nSPA feat.\n',
      'major-cli': '---\n"@equinor/fusion-framework-cli": major\n---\n\nCLI breaking.\n',
    },
  });
  try {
    const result = await changesetVersion({ cwd: root });
    assert.deepEqual(
      result.cascades.map((c) => ({ name: c.name, type: c.type })),
      [{ name: '@equinor/fusion-framework-dev-portal', type: 'minor' }],
    );
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.1.0');
    assert.equal(readPkgJson(root, 'vite-plugins/spa').version, '5.1.0');
    assert.equal(readPkgJson(root, 'cli').version, '16.0.0');

    const portalChangelog = readFileSync(join(root, 'packages/dev-portal/CHANGELOG.md'), 'utf8');
    assert.match(portalChangelog, /### Minor Changes/);
    assert.match(portalChangelog, /### Patch Changes/);
    assert.match(portalChangelog, /UI tweak\./);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cascades direct dev-portal release to cli while preserving cli workspace:^ range', async () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'portal-major': '---\n"@equinor/fusion-framework-dev-portal": major\n---\n\nBreaking UI.\n',
    },
  });
  try {
    const result = await changesetVersion({ cwd: root });
    assert.deepEqual(result.cascades, [
      {
        name: '@equinor/fusion-framework-cli',
        type: 'minor',
        triggers: ['@equinor/fusion-framework-dev-portal'],
      },
    ]);
    const cliManifest = readPkgJson(root, 'cli');
    assert.equal(cliManifest.version, '15.1.0');
    assert.equal(cliManifest.dependencies?.['@equinor/fusion-framework-dev-portal'], 'workspace:^');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('does not cascade excluded non-bundled dependencies and cascades lint chain', async () => {
  const excludedRoot = createFixture(samplePackages, {
    changesets: {
      'dev-server-fix': '---\n"@equinor/fusion-framework-dev-server": patch\n---\n\nFix.\n',
      'mock-fix': '---\n"@equinor/fusion-framework-cli-plugin-mock-server": patch\n---\n\nFix.\n',
    },
  });
  const lintRoot = createFixture(samplePackages, {
    changesets: {
      'lint-fix': '---\n"@equinor/fusion-framework-lint-rules": patch\n---\n\nRule fix.\n',
    },
  });
  try {
    const excludedResult = await changesetVersion({ cwd: excludedRoot });
    assert.deepEqual(excludedResult.cascades, []);
    assert.equal(readPkgJson(excludedRoot, 'dev-portal').version, '11.0.0');
    assert.equal(readPkgJson(excludedRoot, 'cli').version, '15.0.0');

    const lintResult = await changesetVersion({ cwd: lintRoot });
    assert.deepEqual(
      lintResult.cascades.map((c) => c.name),
      ['@equinor/fusion-framework-lint-lsp', 'fusion-ts-lint-vscode'],
    );
    assert.equal(readPkgJson(lintRoot, 'linting/lsp').version, '0.2.1');
    assert.equal(readPkgJson(lintRoot, 'linting/vscode').version, '0.3.1');
  } finally {
    rmSync(excludedRoot, { recursive: true, force: true });
    rmSync(lintRoot, { recursive: true, force: true });
  }
});

test('handles Changesets v3 pre mode across multiple rounds and pre exit without synthetic files', async () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'round-1': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nRound 1.\n',
    },
  });
  try {
    await enterPre(root, 'next');

    // Round 1: initial stable -> prerelease transition already bumps runtime workspace:^ dependents
    // (framework, vite-plugin-spa, dev-server, cli) in basePlan, while our cascade adds dev-portal.
    const round1 = await changesetVersion({ cwd: root });
    assert.deepEqual(
      round1.cascades.map((c) => c.name),
      ['@equinor/fusion-framework-dev-portal'],
    );
    assert.equal(readPkgJson(root, 'modules/http').version, '10.0.1-next.0');
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.0.1-next.0');
    assert.equal(readPkgJson(root, 'vite-plugins/spa').version, '5.0.1-next.0');
    assert.equal(readPkgJson(root, 'cli').version, '15.0.1-next.0');
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset')), []);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset/pre')), ['round-1.md']);

    // Idle round: no new changesets exist (only .changeset/pre/round-1.md) -> no-op.
    const idleRound = await changesetVersion({ cwd: root });
    assert.deepEqual(idleRound.cascades, []);
    assert.deepEqual(idleRound.touchedFiles, []);

    // Round 2: new patch changeset bumps module-http and bundlers to -next.1 without touching framework.
    const frameworkBeforeRound2 = readPkgJson(root, 'framework').version;
    writeFileSync(
      join(root, '.changeset', 'round-2.md'),
      '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nRound 2.\n',
      'utf8',
    );
    const round2 = await changesetVersion({ cwd: root });
    assert.deepEqual(
      round2.cascades.map((c) => c.name),
      [
        '@equinor/fusion-framework-cli',
        '@equinor/fusion-framework-dev-portal',
        '@equinor/fusion-framework-vite-plugin-spa',
      ],
    );
    assert.equal(readPkgJson(root, 'modules/http').version, '10.0.1-next.1');
    assert.equal(readPkgJson(root, 'framework').version, frameworkBeforeRound2);
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.0.1-next.1');
    assert.equal(readPkgJson(root, 'vite-plugins/spa').version, '5.0.1-next.1');
    assert.equal(readPkgJson(root, 'cli').version, '15.0.1-next.1');
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset')), []);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset/pre')), ['round-1.md', 'round-2.md']);

    // Pre exit: graduates all prerelease packages to stable versions and cleans up pre state.
    await exitPre(root);
    const exitResult = await changesetVersion({ cwd: root });
    assert.ok(exitResult.touchedFiles.length > 0);
    assert.equal(readPkgJson(root, 'modules/http').version, '10.0.1');
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.0.1');
    assert.equal(readPkgJson(root, 'vite-plugins/spa').version, '5.0.1');
    assert.equal(readPkgJson(root, 'cli').version, '15.0.1');
    assert.equal(existsSync(join(root, '.changeset', 'pre.json')), false);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset')), []);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset/pre')), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('dryRun computes release plan and cascades without modifying any files on disk', async () => {
  const root = createFixture(samplePackages, {
    changesets: {
      'portal-fix': '---\n"@equinor/fusion-framework-dev-portal": patch\n---\n\nUI tweak.\n',
    },
  });
  try {
    const result = await changesetVersion({ cwd: root, dryRun: true });
    assert.equal(result.cascades.length, 1);
    assert.equal(result.cascades[0].name, '@equinor/fusion-framework-cli');
    assert.deepEqual(result.touchedFiles, []);
    assert.equal(readPkgJson(root, 'dev-portal').version, '11.0.0');
    assert.equal(readPkgJson(root, 'cli').version, '15.0.0');
    assert.equal(existsSync(join(root, 'packages/cli/CHANGELOG.md')), false);
    assert.deepEqual(listMarkdownFiles(join(root, '.changeset')), ['portal-fix.md']);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('fails loudly on missing, malformed, or invalid bundler-cascade.json configs', async () => {
  const missingRoot = createFixture(samplePackages, { omitCascadeConfig: true });
  const malformedRoot = createFixture(samplePackages, { rawCascadeConfig: '{not-json' });
  const badCapRoot = createFixture(samplePackages, {
    cascadeConfig: { maxCascadeBump: 'major', rules: [] },
  });
  const badFieldRoot = createFixture(samplePackages, {
    cascadeConfig: {
      maxCascadeBump: 'minor',
      rules: [
        {
          name: '@equinor/fusion-framework-cli',
          reason: 'Test invalid field',
          bundledFields: ['peerDeps'],
        },
      ],
    },
  });
  const missingReasonRoot = createFixture(samplePackages, {
    cascadeConfig: {
      maxCascadeBump: 'minor',
      rules: [{ name: '@equinor/fusion-framework-cli', reason: '   ' }],
    },
  });

  try {
    await assert.rejects(changesetVersion({ cwd: missingRoot }), /Missing bundler cascade config/);
    await assert.rejects(
      changesetVersion({ cwd: malformedRoot }),
      /Failed to parse bundler cascade config/,
    );
    await assert.rejects(changesetVersion({ cwd: badCapRoot }), /Invalid maxCascadeBump/);
    await assert.rejects(changesetVersion({ cwd: badFieldRoot }), /Invalid dependency field/);
    await assert.rejects(
      changesetVersion({ cwd: missingReasonRoot }),
      /\.reason must be a non-empty string/,
    );
  } finally {
    rmSync(missingRoot, { recursive: true, force: true });
    rmSync(malformedRoot, { recursive: true, force: true });
    rmSync(badCapRoot, { recursive: true, force: true });
    rmSync(badFieldRoot, { recursive: true, force: true });
    rmSync(missingReasonRoot, { recursive: true, force: true });
  }
});

test('fails fast on unknown workspace package names in rules before early returns', async () => {
  // Empty `.changeset/` verifies validation runs before empty-input early returns (both apply and dry-run).
  const root = createFixture(samplePackages, {
    cascadeConfig: {
      maxCascadeBump: 'minor',
      rules: [
        {
          name: '@equinor/nonexistent-bundler',
          reason: 'Unknown rule target',
        },
        {
          name: '@equinor/fusion-framework-cli',
          reason: 'Unknown exclude and cascadeOn targets',
          bundledFields: ['devDependencies'],
          exclude: ['@equinor/nonexistent-exclude'],
          cascadeOn: ['@equinor/nonexistent-cascade-on'],
        },
      ],
    },
  });

  try {
    await assert.rejects(changesetVersion({ cwd: root, dryRun: true }), (error: unknown) => {
      assert.ok(error instanceof Error);
      assert.match(error.message, /unknown workspace package\(s\)/);
      assert.match(error.message, /rules\[0\]\.name.*@equinor\/nonexistent-bundler/);
      assert.match(error.message, /rules\[1\]\.exclude.*@equinor\/nonexistent-exclude/);
      assert.match(error.message, /rules\[1\]\.cascadeOn.*@equinor\/nonexistent-cascade-on/);
      return true;
    });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('CLI exit codes match Changesets v3 across empty, consumed-pre, pre-exit, and status modes', async () => {
  const emptyRoot = createFixture(samplePackages);
  const preRoot = createFixture(samplePackages, {
    changesets: {
      'round-1': '---\n"@equinor/fusion-framework-module-http": patch\n---\n\nRound 1.\n',
    },
  });

  const runCli = (cwd: string, args: string[] = []) =>
    spawnSync(process.execPath, [cliScriptPath, ...args], { cwd, encoding: 'utf8' });

  try {
    // Empty input outside pre-exit: apply exits 1, while --dry-run and --status succeed with exit 0.
    const emptyApply = runCli(emptyRoot);
    assert.equal(emptyApply.status, 1);
    assert.match(emptyApply.stderr, /No unreleased changesets found/);
    assert.equal(runCli(emptyRoot, ['--dry-run']).status, 0);
    assert.equal(runCli(emptyRoot, ['--status']).status, 0);

    // Pre mode with genuinely empty input still exits 1 on apply and 0 on --dry-run.
    await enterPre(emptyRoot, 'next');
    assert.equal(runCli(emptyRoot).status, 1);
    assert.equal(runCli(emptyRoot, ['--dry-run']).status, 0);

    // Pre mode: round 1 consumes round-1.md into .changeset/pre/; idle apply with only consumed pre/*.md exits 0.
    await enterPre(preRoot, 'next');
    assert.equal(runCli(preRoot).status, 0);
    assert.deepEqual(listMarkdownFiles(join(preRoot, '.changeset')), []);
    assert.deepEqual(listMarkdownFiles(join(preRoot, '.changeset/pre')), ['round-1.md']);

    const consumedPreApply = runCli(preRoot);
    assert.equal(consumedPreApply.status, 0);
    assert.match(consumedPreApply.stdout, /no unreleased changesets found/);
    assert.equal(runCli(preRoot, ['--status']).status, 0);

    // Pre exit succeeds with exit 0 even with no new changesets in .changeset/.
    await exitPre(preRoot);
    assert.equal(runCli(preRoot).status, 0);
    assert.equal(readPkgJson(preRoot, 'modules/http').version, '10.0.1');
  } finally {
    rmSync(emptyRoot, { recursive: true, force: true });
    rmSync(preRoot, { recursive: true, force: true });
  }
});

test('repository .changeset/bundler-cascade.json passes workspace validation and dry-run succeeds', async () => {
  const dryRunResult = await changesetVersion({ cwd: repoRoot, dryRun: true });
  assert.deepEqual(dryRunResult.touchedFiles, []);
});
