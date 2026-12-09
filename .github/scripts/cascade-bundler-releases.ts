/**
 * Generates cascade changesets for packages that bundle workspace dependencies
 * (or must advance their consumer-facing range floor when a bundled peer changes)
 * before `pnpm changeset version` runs.
 *
 * Auto-cascades mirror `patch` and `minor` bumps from triggering dependencies and
 * cap at `minor` so explicit PR changesets remain the only way to trigger a `major`
 * release.
 *
 * Usage: `node .github/scripts/cascade-bundler-releases.ts [--dry-run]`
 *
 * @packageDocumentation
 */

import { createHash } from 'node:crypto';
import { existsSync, globSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Supported Changesets semver bump levels. */
export type BumpType = 'patch' | 'minor' | 'major';

/** Bump levels that automatic bundler cascades are allowed to emit. */
export type CascadeBumpType = 'patch' | 'minor';

/** Package manifest fields that hold workspace dependencies. */
export type DependencyField =
  | 'dependencies'
  | 'devDependencies'
  | 'peerDependencies'
  | 'optionalDependencies';

/** Minimal workspace `package.json` manifest shape inspected for dependency traversal. */
export interface PackageManifest {
  name?: string;
  version?: string;
  private?: boolean;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

/** Rule describing which workspace dependencies are inlined or cascaded by a bundler package. */
export interface BundlerRule {
  readonly name: string;
  readonly bundledFields?: readonly DependencyField[];
  readonly externalFields?: readonly DependencyField[];
  readonly exclude?: readonly string[];
  readonly cascadeOn?: readonly string[];
}

/** Single package release entry parsed from a changeset frontmatter block. */
export interface ChangesetRelease {
  name: string;
  type: BumpType;
}

/** Active pre-release state read from `.changeset/pre.json`. */
export interface PreState {
  inPreMode: boolean;
  consumedIds: Set<string>;
}

/** Unconsumed pending changesets discovered under `.changeset/`. */
export interface PendingChangesets {
  pendingIds: string[];
  pendingPackages: Map<string, BumpType>;
  consumedIds: Set<string>;
  inPreMode: boolean;
}

/** Computed cascade release for a bundler package. */
export interface BundlerCascade {
  name: string;
  type: CascadeBumpType;
  triggers: string[];
}

/** Generated (or dry-run) cascade changeset artifact. */
export interface CreatedCascadeChangeset extends BundlerCascade {
  id: string;
  path: string;
}

/** Input options for computing bundler release cascades. */
export interface ComputeBundlerCascadesOptions {
  manifests: Map<string, PackageManifest>;
  pendingPackages: Map<string, BumpType>;
  rules?: readonly BundlerRule[];
}

/** Input options for running {@link cascadeBundlerReleases}. */
export interface CascadeBundlerReleasesOptions {
  repoRoot: string;
  dryRun?: boolean;
  rules?: readonly BundlerRule[];
}

/** Output returned by {@link cascadeBundlerReleases}. */
export interface CascadeBundlerReleasesResult {
  created: CreatedCascadeChangeset[];
  cascades: BundlerCascade[];
}

const RUNTIME_DEP_FIELDS: readonly DependencyField[] = [
  'dependencies',
  'peerDependencies',
  'optionalDependencies',
];

const BUMP_RANK: Readonly<Record<BumpType, number>> = {
  patch: 1,
  minor: 2,
  major: 3,
};

const MAX_CASCADE_BUMP: CascadeBumpType = 'minor';

/**
 * Checks whether a frontmatter value is a valid Changesets bump type.
 *
 * @param value - Raw bump token from changeset frontmatter
 * @returns True when `value` is `'patch'`, `'minor'`, or `'major'`
 */
function isBumpType(value: string): value is BumpType {
  return Object.hasOwn(BUMP_RANK, value);
}

/**
 * Returns the higher of two changeset bump levels.
 *
 * @template T - Bump level union (`BumpType` or `CascadeBumpType`)
 * @param a - Current bump level, if present
 * @param b - Candidate bump level
 * @returns The higher bump level between `a` and `b`
 */
function maxBump<T extends BumpType>(a: T | undefined, b: T): T {
  if (!a) {
    return b;
  }
  return BUMP_RANK[a] >= BUMP_RANK[b] ? a : b;
}

/**
 * Caps a dependency bump level at `minor` for automatic bundler cascades so
 * explicit changesets remain the only way to trigger a `major` release.
 *
 * @param type - Effective bump level of the triggering dependency
 * @returns `'patch'` for patch triggers, or `'minor'` for minor/major triggers
 */
function capCascadeBump(type: BumpType): CascadeBumpType {
  return BUMP_RANK[type] > BUMP_RANK[MAX_CASCADE_BUMP]
    ? MAX_CASCADE_BUMP
    : (type as CascadeBumpType);
}

/**
 * Packages whose published artifacts inline workspace dependencies (so an update
 * to an inlined dependency requires rebuilding and republishing them), plus
 * explicit range-floor cascades.
 */
export const BUNDLER_RULES: readonly BundlerRule[] = [
  {
    name: '@equinor/fusion-framework-dev-portal',
    // `vite build` bundles all workspace packages imported from `src/main.tsx` (declared in devDependencies).
    // `dev-server` is only imported by the local `dev-server.ts` harness, never bundled into `dist/main.js`.
    bundledFields: ['dependencies', 'devDependencies'],
    exclude: ['@equinor/fusion-framework-dev-server'],
  },
  {
    name: '@equinor/fusion-framework-vite-plugin-spa',
    // `rollup` bundles `html/bootstrap` and `html/sw` with all imported workspace dependencies inlined.
    bundledFields: ['dependencies', 'devDependencies'],
  },
  {
    name: '@equinor/fusion-framework-cli',
    // `rollup.config.js` marks `dependencies` external and inlines workspace `devDependencies`
    // into `bin/build/*.mjs` (excluding dynamically loaded optional plugins).
    // Also cascades on `dev-portal` so consumers depending only on `cli` pick up its updated `^` floor.
    bundledFields: ['devDependencies'],
    externalFields: ['dependencies'],
    exclude: ['@equinor/fusion-framework-cli-plugin-mock-server'],
    cascadeOn: ['@equinor/fusion-framework-dev-portal'],
  },
  {
    name: '@equinor/fusion-framework-lint-lsp',
    // `esbuild --bundle` inlines all workspace dependencies into `dist/esm/server.mjs`.
    bundledFields: ['dependencies', 'devDependencies'],
  },
  {
    name: 'fusion-ts-lint-vscode',
    // `esbuild --bundle` + `copy-server` embeds `lint-lsp`'s `server.mjs` and `lint-rules` WASM into the VSIX.
    bundledFields: ['dependencies', 'devDependencies'],
  },
];

/**
 * Parses package names and bump types from a changeset file's YAML frontmatter.
 *
 * @param content - Full markdown content of a `.changeset/*.md` file
 * @returns Parsed package release entries with valid bump types
 */
export function parseChangesetFrontmatter(content: string): ChangesetRelease[] {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    return [];
  }

  const releases: ChangesetRelease[] = [];
  for (const rawLine of match[1].split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }
    const entryMatch = line.match(/^(?:"([^"]+)"|'([^']+)'|([^:\s]+))\s*:\s*(\S+)\s*$/);
    if (!entryMatch) {
      continue;
    }
    const name = entryMatch[1] ?? entryMatch[2] ?? entryMatch[3];
    const type = entryMatch[4];
    if (name && type && isBumpType(type)) {
      releases.push({ name, type });
    }
  }
  return releases;
}

/**
 * Reads `.changeset/pre.json` when present and returns the set of already-consumed
 * changeset IDs if pre-release mode (`mode === "pre"`) is active.
 *
 * @param changesetDir - Absolute path to the repository `.changeset` directory
 * @returns Pre-release mode flag and set of consumed changeset IDs
 */
export function readPreState(changesetDir: string): PreState {
  const prePath = join(changesetDir, 'pre.json');
  if (!existsSync(prePath)) {
    return { inPreMode: false, consumedIds: new Set() };
  }
  const pre = JSON.parse(readFileSync(prePath, 'utf8')) as {
    mode?: unknown;
    changesets?: unknown;
  };
  if (pre?.mode !== 'pre') {
    return { inPreMode: false, consumedIds: new Set() };
  }
  const consumed = Array.isArray(pre.changesets)
    ? pre.changesets.filter((item): item is string => typeof item === 'string')
    : [];
  return {
    inPreMode: true,
    consumedIds: new Set(consumed),
  };
}

/**
 * Reads all pending (unconsumed) changesets from `.changeset/`, recording each
 * package's highest scheduled bump level.
 *
 * @param changesetDir - Absolute path to the repository `.changeset` directory
 * @returns Pending changeset IDs, per-package highest bump map, and pre-release state
 */
export function readPendingChangesets(changesetDir: string): PendingChangesets {
  const { inPreMode, consumedIds } = readPreState(changesetDir);
  const pendingIds: string[] = [];
  const pendingPackages = new Map<string, BumpType>();

  if (!existsSync(changesetDir)) {
    return { pendingIds, pendingPackages, consumedIds, inPreMode };
  }

  const entries = readdirSync(changesetDir).sort();
  for (const entry of entries) {
    if (!entry.endsWith('.md') || entry.toLowerCase() === 'readme.md') {
      continue;
    }
    const id = basename(entry, '.md');
    // In `pre` mode, already-published changesets remain on disk and must be ignored.
    if (consumedIds.has(id)) {
      continue;
    }
    const content = readFileSync(join(changesetDir, entry), 'utf8');
    const releases = parseChangesetFrontmatter(content);
    if (releases.length === 0) {
      continue;
    }
    pendingIds.push(id);
    for (const release of releases) {
      pendingPackages.set(release.name, maxBump(pendingPackages.get(release.name), release.type));
    }
  }

  return { pendingIds, pendingPackages, consumedIds, inPreMode };
}

/**
 * Loads all workspace package manifests under `packages/**`.
 *
 * @param repoRoot - Absolute path to the repository root
 * @returns Map of package name to parsed `package.json` manifest
 */
export function loadWorkspacePackages(repoRoot: string): Map<string, PackageManifest> {
  const manifestPaths = globSync('packages/**/package.json', {
    cwd: repoRoot,
    exclude: (path: string) => path.includes('node_modules') || path.includes('/dist/'),
  }).sort();

  const manifests = new Map<string, PackageManifest>();
  for (const manifestPath of manifestPaths) {
    const manifest = JSON.parse(
      readFileSync(resolve(repoRoot, manifestPath), 'utf8'),
    ) as PackageManifest;
    if (typeof manifest.name === 'string') {
      manifests.set(manifest.name, manifest);
    }
  }
  return manifests;
}

/**
 * Computes the transitive workspace dependency closure bundled by a rule.
 *
 * @param rootManifest - Manifest of the bundler package
 * @param rule - Bundler rule specifying bundled, external, and excluded fields
 * @param manifests - All workspace package manifests keyed by package name
 * @returns Set of workspace package names bundled directly or transitively
 */
export function collectBundledClosure(
  rootManifest: PackageManifest,
  rule: BundlerRule,
  manifests: Map<string, PackageManifest>,
): Set<string> {
  const externals = new Set<string>(rule.exclude ?? []);
  for (const field of rule.externalFields ?? []) {
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      externals.add(dep);
    }
  }

  const visited = new Set<string>();
  const queue: string[] = [];

  for (const field of rule.bundledFields ?? []) {
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      if (dep !== rule.name && !externals.has(dep) && manifests.has(dep)) {
        queue.push(dep);
      }
    }
  }

  // BFS through runtime dependencies of each bundled package to find all inlined workspace leaves.
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || visited.has(current)) {
      continue;
    }
    visited.add(current);
    const pkg = manifests.get(current);
    if (!pkg) {
      continue;
    }
    for (const field of RUNTIME_DEP_FIELDS) {
      for (const dep of Object.keys(pkg[field] ?? {})) {
        if (dep !== rule.name && !externals.has(dep) && !visited.has(dep) && manifests.has(dep)) {
          queue.push(dep);
        }
      }
    }
  }

  return visited;
}

/**
 * Computes which bundler packages need a cascaded changeset and at which bump
 * level (`patch` or `minor`, capped at `minor`). Escalates an explicit `patch`
 * changeset to `minor` when a triggering dependency requires `minor`.
 *
 * @param options - Workspace manifests, pending explicit package bumps, and optional rules
 * @returns Sorted list of required bundler cascades
 */
export function computeBundlerCascades({
  manifests,
  pendingPackages,
  rules = BUNDLER_RULES,
}: ComputeBundlerCascadesOptions): BundlerCascade[] {
  if (pendingPackages.size === 0) {
    return [];
  }

  const resolvedRules: Array<{ name: string; triggerDeps: Set<string> }> = [];
  for (const rule of rules) {
    const manifest = manifests.get(rule.name);
    if (!manifest) {
      continue;
    }
    const triggerDeps = collectBundledClosure(manifest, rule, manifests);
    for (const extra of rule.cascadeOn ?? []) {
      if (extra !== rule.name && manifests.has(extra)) {
        triggerDeps.add(extra);
      }
    }
    resolvedRules.push({ name: rule.name, triggerDeps });
  }

  const releasing = new Map<string, BumpType>(pendingPackages);

  // Iterate to a fixed point so multi-hop cascades (e.g. module -> dev-portal -> cli)
  // converge regardless of rule declaration order.
  let changed = true;
  while (changed) {
    changed = false;
    for (const rule of resolvedRules) {
      let requiredBump: CascadeBumpType | undefined;
      for (const dep of rule.triggerDeps) {
        const depBump = releasing.get(dep);
        if (depBump) {
          requiredBump = maxBump(requiredBump, capCascadeBump(depBump));
        }
      }
      if (!requiredBump) {
        continue;
      }
      const currentBump = releasing.get(rule.name);
      if (!currentBump || BUMP_RANK[requiredBump] > BUMP_RANK[currentBump]) {
        releasing.set(rule.name, requiredBump);
        changed = true;
      }
    }
  }

  const cascades: BundlerCascade[] = [];
  for (const rule of resolvedRules) {
    const effectiveBump = releasing.get(rule.name);
    const explicitBump = pendingPackages.get(rule.name);
    if (!effectiveBump) {
      continue;
    }
    // Skip when an explicit changeset already meets or exceeds the cascaded bump level.
    if (explicitBump && BUMP_RANK[effectiveBump] <= BUMP_RANK[explicitBump]) {
      continue;
    }
    cascades.push({
      name: rule.name,
      type: capCascadeBump(effectiveBump),
      triggers: [...rule.triggerDeps].filter((dep) => releasing.has(dep)).sort(),
    });
  }

  return cascades.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Builds a deterministic, collision-free changeset ID for a cascaded package.
 *
 * @param pkgName - Cascaded package name
 * @param type - Cascade bump level
 * @param pendingIds - Sorted IDs of pending unconsumed changesets
 * @param triggers - Sorted names of triggering workspace dependencies
 * @param consumedIds - Changeset IDs already recorded in `pre.json`
 * @param changesetDir - Path to `.changeset/` for on-disk collision checks
 * @returns Collision-free changeset ID (without `.md` extension)
 */
function buildChangesetId(
  pkgName: string,
  type: CascadeBumpType,
  pendingIds: string[],
  triggers: string[],
  consumedIds: Set<string>,
  changesetDir: string,
): string {
  const shortName = pkgName
    .replace(/^@equinor\/fusion-framework-/, '')
    .replace(/^@equinor\//, '')
    .replace(/[^a-z0-9-]+/gi, '-');
  const digest = createHash('sha256')
    .update(JSON.stringify({ pkgName, type, pendingIds, triggers }))
    .digest('hex')
    .slice(0, 8);
  const baseId = `cascade-${shortName}-${digest}`;

  let id = baseId;
  let counter = 2;
  while (consumedIds.has(id) || existsSync(join(changesetDir, `${id}.md`))) {
    id = `${baseId}-${counter++}`;
  }
  return id;
}

/**
 * Formats the markdown content for a cascaded changeset.
 *
 * @param pkgName - Cascaded package name
 * @param type - Cascade bump level (`patch` or `minor`)
 * @param triggers - Sorted names of triggering workspace dependencies
 * @returns Formatted `.changeset/*.md` file content
 */
export function formatCascadeChangeset(
  pkgName: string,
  type: CascadeBumpType,
  triggers: string[],
): string {
  const triggerList = triggers.map((name) => `\`${name}\``).join(', ');
  return `---\n"${pkgName}": ${type}\n---\n\nInternal: rebuild release for updated workspace dependencies (${triggerList}).\n`;
}

/**
 * Detects bundler packages affected by pending changesets and writes cascade
 * changesets for any whose effective bump exceeds their explicit changeset.
 *
 * @param options - Repository root, optional dry-run flag, and optional rule overrides
 * @returns Created changeset metadata and computed cascades
 */
export function cascadeBundlerReleases({
  repoRoot,
  dryRun = false,
  rules = BUNDLER_RULES,
}: CascadeBundlerReleasesOptions): CascadeBundlerReleasesResult {
  const changesetDir = join(repoRoot, '.changeset');
  const { pendingIds, pendingPackages, consumedIds } = readPendingChangesets(changesetDir);
  const manifests = loadWorkspacePackages(repoRoot);
  const cascades = computeBundlerCascades({ manifests, pendingPackages, rules });

  const created: CreatedCascadeChangeset[] = [];
  for (const cascade of cascades) {
    const id = buildChangesetId(
      cascade.name,
      cascade.type,
      pendingIds,
      cascade.triggers,
      consumedIds,
      changesetDir,
    );
    const filePath = join(changesetDir, `${id}.md`);
    if (!dryRun) {
      writeFileSync(
        filePath,
        formatCascadeChangeset(cascade.name, cascade.type, cascade.triggers),
        'utf8',
      );
    }
    created.push({
      id,
      path: filePath,
      name: cascade.name,
      type: cascade.type,
      triggers: cascade.triggers,
    });
  }

  return { created, cascades };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const dryRun = process.argv.includes('--dry-run');
  const { created } = cascadeBundlerReleases({ repoRoot, dryRun });

  if (created.length === 0) {
    console.log('✓ no bundler release cascades needed');
  } else {
    const verb = dryRun ? 'would create' : 'created';
    console.log(`✓ ${verb} ${created.length} bundler cascade changeset(s):`);
    for (const item of created) {
      console.log(`  - ${item.name} (${item.type}, ${item.id}.md) ← ${item.triggers.join(', ')}`);
    }
  }
}
