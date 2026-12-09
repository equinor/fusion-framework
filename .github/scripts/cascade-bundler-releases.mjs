// Generates patch changesets for packages that bundle workspace dependencies
// (or must advance their consumer-facing range floor when a bundled peer changes)
// before `pnpm changeset version` runs.
//
// Usage: node .github/scripts/cascade-bundler-releases.mjs [--dry-run]

import { createHash } from 'node:crypto';
import { existsSync, globSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RUNTIME_DEP_FIELDS = ['dependencies', 'peerDependencies', 'optionalDependencies'];
const BUMP_TYPES = new Set(['patch', 'minor', 'major']);

/**
 * Packages whose published artifacts inline workspace dependencies (so a patch
 * bump to an inlined dependency requires rebuilding and republishing them),
 * plus explicit range-floor cascades.
 */
export const BUNDLER_RULES = [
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
 * @param {string} content
 * @returns {Array<{ name: string, type: string }>}
 */
export function parseChangesetFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    return [];
  }

  const releases = [];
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
    if (name && BUMP_TYPES.has(type)) {
      releases.push({ name, type });
    }
  }
  return releases;
}

/**
 * Reads `.changeset/pre.json` when present and returns the set of already-consumed
 * changeset IDs if pre-release mode (`mode === "pre"`) is active.
 *
 * @param {string} changesetDir
 * @returns {{ inPreMode: boolean, consumedIds: Set<string> }}
 */
export function readPreState(changesetDir) {
  const prePath = join(changesetDir, 'pre.json');
  if (!existsSync(prePath)) {
    return { inPreMode: false, consumedIds: new Set() };
  }
  const pre = JSON.parse(readFileSync(prePath, 'utf8'));
  if (pre?.mode !== 'pre') {
    return { inPreMode: false, consumedIds: new Set() };
  }
  return {
    inPreMode: true,
    consumedIds: new Set(Array.isArray(pre.changesets) ? pre.changesets : []),
  };
}

/**
 * Reads all pending (unconsumed) changesets from `.changeset/`.
 *
 * @param {string} changesetDir
 * @returns {{ pendingIds: string[], pendingPackages: Set<string>, consumedIds: Set<string>, inPreMode: boolean }}
 */
export function readPendingChangesets(changesetDir) {
  const { inPreMode, consumedIds } = readPreState(changesetDir);
  const pendingIds = [];
  const pendingPackages = new Set();

  if (!existsSync(changesetDir)) {
    return { pendingIds, pendingPackages, consumedIds, inPreMode };
  }

  const entries = readdirSync(changesetDir).sort();
  for (const entry of entries) {
    if (!entry.endsWith('.md') || entry.toLowerCase() === 'readme.md') {
      continue;
    }
    const id = basename(entry, '.md');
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
      pendingPackages.add(release.name);
    }
  }

  return { pendingIds, pendingPackages, consumedIds, inPreMode };
}

/**
 * Loads all workspace package manifests under `packages/**`.
 *
 * @param {string} repoRoot
 * @returns {Map<string, Record<string, unknown>>}
 */
export function loadWorkspacePackages(repoRoot) {
  const manifestPaths = globSync('packages/**/package.json', {
    cwd: repoRoot,
    exclude: (path) => path.includes('node_modules') || path.includes('/dist/'),
  }).sort();

  const manifests = new Map();
  for (const manifestPath of manifestPaths) {
    const manifest = JSON.parse(readFileSync(resolve(repoRoot, manifestPath), 'utf8'));
    if (typeof manifest.name === 'string') {
      manifests.set(manifest.name, manifest);
    }
  }
  return manifests;
}

/**
 * Computes the transitive workspace dependency closure bundled by a rule.
 *
 * @param {Record<string, unknown>} rootManifest
 * @param {typeof BUNDLER_RULES[number]} rule
 * @param {Map<string, Record<string, unknown>>} manifests
 * @returns {Set<string>}
 */
export function collectBundledClosure(rootManifest, rule, manifests) {
  const externals = new Set(rule.exclude ?? []);
  for (const field of rule.externalFields ?? []) {
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      externals.add(dep);
    }
  }

  const visited = new Set();
  const queue = [];

  for (const field of rule.bundledFields ?? []) {
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      if (dep !== rule.name && !externals.has(dep) && manifests.has(dep)) {
        queue.push(dep);
      }
    }
  }

  while (queue.length > 0) {
    const current = queue.shift();
    if (visited.has(current)) {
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
 * Computes which bundler packages need a cascaded patch changeset.
 *
 * @param {{
 *   manifests: Map<string, Record<string, unknown>>,
 *   pendingPackages: Set<string>,
 *   rules?: typeof BUNDLER_RULES,
 * }} options
 * @returns {Array<{ name: string, triggers: string[] }>}
 */
export function computeBundlerCascades({ manifests, pendingPackages, rules = BUNDLER_RULES }) {
  if (pendingPackages.size === 0) {
    return [];
  }

  const resolvedRules = [];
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

  const releasing = new Set(pendingPackages);
  const cascadedNames = new Set();

  let changed = true;
  while (changed) {
    changed = false;
    for (const rule of resolvedRules) {
      if (pendingPackages.has(rule.name) || cascadedNames.has(rule.name)) {
        continue;
      }
      for (const dep of rule.triggerDeps) {
        if (releasing.has(dep)) {
          cascadedNames.add(rule.name);
          releasing.add(rule.name);
          changed = true;
          break;
        }
      }
    }
  }

  return resolvedRules
    .filter((rule) => cascadedNames.has(rule.name))
    .map((rule) => ({
      name: rule.name,
      triggers: [...rule.triggerDeps].filter((dep) => releasing.has(dep)).sort(),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Builds a deterministic, collision-free changeset ID for a cascaded package.
 *
 * @param {string} pkgName
 * @param {string[]} pendingIds
 * @param {string[]} triggers
 * @param {Set<string>} consumedIds
 * @param {string} changesetDir
 * @returns {string}
 */
function buildChangesetId(pkgName, pendingIds, triggers, consumedIds, changesetDir) {
  const shortName = pkgName
    .replace(/^@equinor\/fusion-framework-/, '')
    .replace(/^@equinor\//, '')
    .replace(/[^a-z0-9-]+/gi, '-');
  const digest = createHash('sha256')
    .update(JSON.stringify({ pkgName, pendingIds, triggers }))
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
 * Formats the markdown content for a cascaded patch changeset.
 *
 * @param {string} pkgName
 * @param {string[]} triggers
 * @returns {string}
 */
export function formatCascadeChangeset(pkgName, triggers) {
  const triggerList = triggers.map((name) => `\`${name}\``).join(', ');
  return `---\n"${pkgName}": patch\n---\n\nInternal: rebuild release for updated workspace dependencies (${triggerList}).\n`;
}

/**
 * Detects bundler packages affected by pending changesets and writes patch
 * changesets for any that are not already scheduled for release.
 *
 * @param {{ repoRoot: string, dryRun?: boolean, rules?: typeof BUNDLER_RULES }} options
 * @returns {{ created: Array<{ id: string, path: string, name: string, triggers: string[] }>, cascades: Array<{ name: string, triggers: string[] }> }}
 */
export function cascadeBundlerReleases({ repoRoot, dryRun = false, rules = BUNDLER_RULES }) {
  const changesetDir = join(repoRoot, '.changeset');
  const { pendingIds, pendingPackages, consumedIds } = readPendingChangesets(changesetDir);
  const manifests = loadWorkspacePackages(repoRoot);
  const cascades = computeBundlerCascades({ manifests, pendingPackages, rules });

  const created = [];
  for (const cascade of cascades) {
    const id = buildChangesetId(
      cascade.name,
      pendingIds,
      cascade.triggers,
      consumedIds,
      changesetDir,
    );
    const filePath = join(changesetDir, `${id}.md`);
    if (!dryRun) {
      writeFileSync(filePath, formatCascadeChangeset(cascade.name, cascade.triggers), 'utf8');
    }
    created.push({ id, path: filePath, name: cascade.name, triggers: cascade.triggers });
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
      console.log(`  - ${item.name} (${item.id}.md) ← ${item.triggers.join(', ')}`);
    }
  }
}
