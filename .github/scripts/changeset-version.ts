/**
 * Programmatic Changesets version runner that injects bundler release cascades
 * in memory before assembling and applying the release plan.
 *
 * Bundler cascade rules and the automatic bump cap are configured in
 * `.changeset/bundler-cascade.json`. Synthetic changesets exist only in memory,
 * so no generated `.changeset/*.md` files are written to disk or moved into
 * `.changeset/pre/` across pre-release rounds.
 *
 * Usage:
 *   `node .github/scripts/changeset-version.ts`
 *   `node .github/scripts/changeset-version.ts --dry-run`
 *   `node .github/scripts/changeset-version.ts --status`
 *
 * @packageDocumentation
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyReleasePlan } from '@changesets/apply-release-plan';
import { assembleReleasePlan } from '@changesets/assemble-release-plan';
import { readConfig } from '@changesets/config';
import { readPreState } from '@changesets/pre';
import { readChangesets } from '@changesets/read';
import type { DependencyType, NewChangeset, ReleasePlan, VersionType } from '@changesets/types';
import { getPackages, type Package } from '@manypkg/get-packages';

/** Active semver bump levels (excluding `'none'`). */
export type BumpType = Exclude<VersionType, 'none'>;

/** Bump levels that automatic bundler cascades are allowed to emit. */
export type CascadeBumpType = 'patch' | 'minor';

/** Rule describing which workspace dependencies are inlined or cascaded by a bundler package. */
export interface BundlerRule {
  /** Workspace package name that receives the cascaded bump. */
  readonly name: string;
  /** Human-readable explanation of what this package bundles or why it cascades. */
  readonly reason: string;
  /** Manifest dependency fields whose workspace entries are bundled into published output. */
  readonly bundledFields?: readonly DependencyType[];
  /** Manifest dependency fields kept external by the bundler and excluded from traversal. */
  readonly externalFields?: readonly DependencyType[];
  /** Specific workspace dependencies excluded from the bundled closure (e.g. dev-only helpers). */
  readonly exclude?: readonly string[];
  /** External workspace packages whose releases should also trigger a cascade bump. */
  readonly cascadeOn?: readonly string[];
}

/** Configuration loaded from `.changeset/bundler-cascade.json`. */
export interface BundlerCascadeConfig {
  /** Maximum semver level that automatic cascades may emit (`'patch'` or `'minor'`). */
  readonly maxCascadeBump: CascadeBumpType;
  /** Ordered list of bundler cascade rules applied during versioning. */
  readonly rules: readonly BundlerRule[];
}

/** Computed cascade release for a bundler package. */
export interface BundlerCascade {
  /** Workspace package name to receive an in-memory cascade changeset. */
  name: string;
  /** Resulting cascade bump level capped by `maxCascadeBump`. */
  type: CascadeBumpType;
  /** Sorted triggering workspace dependency names causing this cascade. */
  triggers: string[];
}

/** Input options for running {@link changesetVersion}. */
export interface ChangesetVersionOptions {
  /** Working directory inside the workspace (defaults to `process.cwd()`). */
  cwd?: string;
  /** When true, computes the release plan without modifying files on disk. */
  dryRun?: boolean;
  /** Optional inline cascade configuration overriding `.changeset/bundler-cascade.json`. */
  config?: BundlerCascadeConfig;
  /** Optional custom config file path overriding `.changeset/bundler-cascade.json`. */
  configPath?: string;
}

/** Output returned by {@link changesetVersion}. */
export interface ChangesetVersionResult {
  /** Final assembled Changesets release plan including any in-memory bundler cascades. */
  releasePlan: ReleasePlan;
  /** Bundler cascades injected into the release plan. */
  cascades: BundlerCascade[];
  /** Files modified on disk by `applyReleasePlan` (empty when `dryRun` is true). */
  touchedFiles: string[];
  /** True when no changeset files exist on disk and pre-release exit is not active. */
  noChangesets: boolean;
}

const VALID_DEPENDENCY_FIELDS: ReadonlySet<string> = new Set<DependencyType>([
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
]);

const RUNTIME_DEP_FIELDS: readonly DependencyType[] = [
  'dependencies',
  'peerDependencies',
  'optionalDependencies',
];

const BUMP_RANK: Readonly<Record<BumpType, number>> = {
  patch: 1,
  minor: 2,
  major: 3,
};

const DEFAULT_CONFIG_RELATIVE_PATH = join('.changeset', 'bundler-cascade.json');

/**
 * Type guard verifying a parsed JSON value is a non-null plain object.
 *
 * @param value - Unknown value to inspect
 * @returns True when `value` is a non-array object record
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Checks whether a value is a valid automatic cascade bump cap.
 *
 * @param value - Raw cap value from configuration
 * @returns True when `value` is `'patch'` or `'minor'`
 */
function isCascadeBumpType(value: unknown): value is CascadeBumpType {
  return value === 'patch' || value === 'minor';
}

/**
 * Checks whether a value is a valid `package.json` dependency field name.
 *
 * @param value - Raw field name from configuration
 * @returns True when `value` is one of the four dependency fields
 */
function isDependencyField(value: unknown): value is DependencyType {
  return typeof value === 'string' && VALID_DEPENDENCY_FIELDS.has(value);
}

/**
 * Extracts a validated optional array of non-empty strings from a rule field.
 *
 * @param value - Raw field value from config JSON
 * @param label - Context label for error messages
 * @returns Validated string array or undefined when omitted
 */
function readOptionalStringArray(value: unknown, label: string): string[] | undefined {
  // Optional fields may be omitted from rule objects.
  if (value === undefined) {
    return undefined;
  }
  // Reject non-array values loudly so typos do not silently disable exclusions or cascades.
  if (!Array.isArray(value)) {
    throw new Error(`${label} must be an array of non-empty strings`);
  }
  const items: string[] = [];
  // Validate every entry to catch empty strings or wrong JSON types.
  for (const item of value) {
    // Reject empty or non-string entries immediately with actionable context.
    if (typeof item !== 'string' || item.trim().length === 0) {
      throw new Error(`${label} must contain only non-empty strings`);
    }
    items.push(item);
  }
  return items;
}

/**
 * Extracts a validated optional array of dependency field names from a rule field.
 *
 * @param value - Raw field value from config JSON
 * @param label - Context label for error messages
 * @returns Validated dependency field array or undefined when omitted
 */
function readOptionalDependencyFields(value: unknown, label: string): DependencyType[] | undefined {
  // Optional dependency field lists may be omitted when not applicable to a rule.
  if (value === undefined) {
    return undefined;
  }
  // Reject non-array values so invalid config fails fast before release versioning.
  if (!Array.isArray(value)) {
    throw new Error(`${label} must be an array of valid dependency field names`);
  }
  const fields: DependencyType[] = [];
  // Confirm every configured field matches a real package.json dependency section.
  for (const item of value) {
    // Unknown field names (e.g. typos like "peerDeps") must fail loudly instead of being skipped.
    if (!isDependencyField(item)) {
      throw new Error(
        `Invalid dependency field ${JSON.stringify(item)} in ${label}; expected one of: ${[...VALID_DEPENDENCY_FIELDS].join(', ')}`,
      );
    }
    fields.push(item);
  }
  return fields;
}

/**
 * Validates one rule object from `.changeset/bundler-cascade.json`.
 *
 * @param raw - Unknown parsed rule entry
 * @param index - Zero-based index in the `rules` array
 * @param source - Human-readable config source label for error messages
 * @returns Validated {@link BundlerRule}
 */
function validateRule(raw: unknown, index: number, source: string): BundlerRule {
  const prefix = `${source} rules[${index}]`;
  // Every rule entry must be a JSON object with explicit properties.
  if (!isRecord(raw)) {
    throw new Error(`${prefix} must be an object`);
  }
  // Each rule must target a non-empty workspace package name.
  if (typeof raw.name !== 'string' || raw.name.trim().length === 0) {
    throw new Error(`${prefix}.name must be a non-empty string`);
  }
  // Require a human-readable reason so maintainers understand why each package cascades.
  if (typeof raw.reason !== 'string' || raw.reason.trim().length === 0) {
    throw new Error(`${prefix}.reason must be a non-empty string`);
  }

  const bundledFields = readOptionalDependencyFields(raw.bundledFields, `${prefix}.bundledFields`);
  const externalFields = readOptionalDependencyFields(
    raw.externalFields,
    `${prefix}.externalFields`,
  );
  const exclude = readOptionalStringArray(raw.exclude, `${prefix}.exclude`);
  const cascadeOn = readOptionalStringArray(raw.cascadeOn, `${prefix}.cascadeOn`);

  return {
    name: raw.name,
    reason: raw.reason,
    bundledFields,
    externalFields,
    exclude,
    cascadeOn,
  };
}

/**
 * Validates parsed bundler cascade configuration and fails loudly on malformed input.
 *
 * @param raw - Unknown parsed configuration value
 * @param source - Config path or identifier included in error messages
 * @returns Validated {@link BundlerCascadeConfig}
 */
function validateCascadeConfig(raw: unknown, source: string): BundlerCascadeConfig {
  // Top-level config must be a JSON object.
  if (!isRecord(raw)) {
    throw new Error(`Invalid bundler cascade config in ${source}: expected a JSON object`);
  }
  // Automatic cascades are capped at patch or minor so major bumps remain explicit.
  if (!isCascadeBumpType(raw.maxCascadeBump)) {
    throw new Error(
      `Invalid maxCascadeBump in ${source}: expected "patch" or "minor", got ${JSON.stringify(raw.maxCascadeBump)}`,
    );
  }
  // Rules must be an array so iteration and indexing behave predictably.
  if (!Array.isArray(raw.rules)) {
    throw new Error(`Invalid bundler cascade config in ${source}: "rules" must be an array`);
  }

  const rules: BundlerRule[] = [];
  // Validate each rule sequentially so errors pinpoint the offending index.
  for (let index = 0; index < raw.rules.length; index += 1) {
    rules.push(validateRule(raw.rules[index], index, source));
  }

  return {
    maxCascadeBump: raw.maxCascadeBump,
    rules,
  };
}

/**
 * Loads and validates the bundler cascade configuration from disk or inline options.
 *
 * @param rootDir - Workspace root used to resolve `.changeset/bundler-cascade.json`
 * @param config - Optional inline configuration override
 * @param configPath - Optional custom path to a JSON configuration file
 * @returns Validated {@link BundlerCascadeConfig}
 */
function loadCascadeConfig(
  rootDir: string,
  config?: BundlerCascadeConfig,
  configPath?: string,
): BundlerCascadeConfig {
  // Validate inline overrides through the same schema checks as disk files.
  if (config !== undefined) {
    return validateCascadeConfig(config, 'options.config');
  }

  const resolvedPath = configPath ?? join(rootDir, DEFAULT_CONFIG_RELATIVE_PATH);
  // Missing config must fail loudly rather than silently skipping all bundler cascades.
  if (!existsSync(resolvedPath)) {
    throw new Error(`Missing bundler cascade config at ${resolvedPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(resolvedPath, 'utf8'));
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to parse bundler cascade config at ${resolvedPath}: ${detail}`, {
      cause: error,
    });
  }

  return validateCascadeConfig(parsed, resolvedPath);
}

/**
 * Validates that every package referenced by cascade rules (`name`, `exclude`,
 * and `cascadeOn`) exists in the workspace so package renames fail fast instead
 * of silently drifting.
 *
 * @param cascadeConfig - Validated bundler cascade configuration
 * @param workspacePackages - All workspace packages returned by `@manypkg/get-packages`
 * @throws {Error} When any rule references a package name absent from the workspace
 */
function validateCascadePackageNames(
  cascadeConfig: BundlerCascadeConfig,
  workspacePackages: readonly Package[],
): void {
  const workspaceNames = new Set<string>();
  // Index all workspace package names once for O(1) rule membership checks.
  for (const pkg of workspacePackages) {
    workspaceNames.add(pkg.packageJson.name);
  }

  const unknownRefs: string[] = [];
  // Check every rule target, exclusion, and cascadeOn peer against actual workspace packages.
  for (let index = 0; index < cascadeConfig.rules.length; index += 1) {
    const rule = cascadeConfig.rules[index];
    // Fail when a bundler rule names a package absent from the workspace.
    if (!workspaceNames.has(rule.name)) {
      unknownRefs.push(`rules[${index}].name: unknown workspace package "${rule.name}"`);
    }
    // Fail when an exclusion names a package absent from the workspace.
    for (const dep of rule.exclude ?? []) {
      // Collect missing excluded package names with rule context.
      if (!workspaceNames.has(dep)) {
        unknownRefs.push(
          `rules[${index}].exclude (${rule.name}): unknown workspace package "${dep}"`,
        );
      }
    }
    // Fail when a cascadeOn trigger names a package absent from the workspace.
    for (const dep of rule.cascadeOn ?? []) {
      // Collect missing cascadeOn package names with rule context.
      if (!workspaceNames.has(dep)) {
        unknownRefs.push(
          `rules[${index}].cascadeOn (${rule.name}): unknown workspace package "${dep}"`,
        );
      }
    }
  }

  // Abort before early returns or release assembly when any configured package name is unknown.
  if (unknownRefs.length > 0) {
    throw new Error(
      `Invalid bundler cascade config: unknown workspace package(s):\n- ${unknownRefs.join('\n- ')}`,
    );
  }
}

/**
 * Returns the higher of two semver bump levels.
 *
 * @template T - Bump level union (`BumpType` or `CascadeBumpType`)
 * @param a - Current bump level, if present
 * @param b - Candidate bump level
 * @returns The higher bump level between `a` and `b`
 */
function maxBump<T extends BumpType>(a: T | undefined, b: T): T {
  // Use the candidate directly when no previous bump has been recorded.
  if (!a) {
    return b;
  }
  return BUMP_RANK[a] >= BUMP_RANK[b] ? a : b;
}

/**
 * Caps a dependency bump level at `maxCascadeBump` so explicit PR changesets
 * remain the only way to trigger a `major` release.
 *
 * @param type - Effective bump level of the triggering dependency
 * @param maxCascadeBump - Configured automatic cascade ceiling (`'patch'` or `'minor'`)
 * @returns Capped cascade bump level
 */
function capCascadeBump(type: BumpType, maxCascadeBump: CascadeBumpType): CascadeBumpType {
  // Patch triggers or a patch-only cap always yield a patch cascade without casting.
  if (type === 'patch' || maxCascadeBump === 'patch') {
    return 'patch';
  }
  return maxCascadeBump;
}

/**
 * Computes the transitive workspace dependency closure bundled by a rule.
 *
 * @param rootManifest - Manifest of the bundler package
 * @param rule - Bundler rule specifying bundled, external, and excluded fields
 * @param manifests - All workspace package manifests keyed by package name
 * @returns Set of workspace package names bundled directly or transitively
 */
function collectBundledClosure(
  rootManifest: Package['packageJson'],
  rule: BundlerRule,
  manifests: Map<string, Package['packageJson']>,
): Set<string> {
  const externals = new Set<string>(rule.exclude ?? []);
  // Mark every dependency in externalFields as non-bundled so traversal stops at external boundaries.
  for (const field of rule.externalFields ?? []) {
    // Record each external dependency name in the exclusion set.
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      externals.add(dep);
    }
  }

  const visited = new Set<string>();
  const queue: string[] = [];

  // Seed BFS with direct workspace dependencies declared in the bundler's bundledFields.
  for (const field of rule.bundledFields ?? []) {
    // Inspect each direct dependency in this bundled section.
    for (const dep of Object.keys(rootManifest[field] ?? {})) {
      // Enqueue only non-external workspace packages other than the bundler itself.
      if (dep !== rule.name && !externals.has(dep) && manifests.has(dep)) {
        queue.push(dep);
      }
    }
  }

  // BFS through runtime dependencies of each bundled package to find all inlined workspace leaves.
  while (queue.length > 0) {
    const current = queue.shift();
    // Skip already-visited nodes to guard against cyclic workspace graphs.
    if (!current || visited.has(current)) {
      // Avoid reprocessing nodes already in the closure.
      continue;
    }
    visited.add(current);
    const pkg = manifests.get(current);
    // Stop expanding if the manifest cannot be found in the workspace map.
    if (!pkg) {
      // Nothing further to traverse for an unindexed package.
      continue;
    }
    // Follow runtime dependency fields of each bundled package into its transitive closure.
    for (const field of RUNTIME_DEP_FIELDS) {
      // Inspect each transitive runtime dependency.
      for (const dep of Object.keys(pkg[field] ?? {})) {
        // Enqueue unvisited, non-external workspace packages so all bundled leaves are reached.
        if (dep !== rule.name && !externals.has(dep) && !visited.has(dep) && manifests.has(dep)) {
          queue.push(dep);
        }
      }
    }
  }

  return visited;
}

/**
 * Computes which bundler packages need a cascaded release and at which bump
 * level, seeded from the base Changesets release plan and capped by
 * `cascadeConfig.maxCascadeBump`.
 *
 * @param basePlan - First-pass release plan assembled from on-disk changesets
 * @param workspacePackages - All workspace packages returned by `@manypkg/get-packages`
 * @param cascadeConfig - Validated bundler cascade configuration
 * @returns Sorted list of required bundler cascades
 */
function computeBundlerCascades(
  basePlan: ReleasePlan,
  workspacePackages: readonly Package[],
  cascadeConfig: BundlerCascadeConfig,
): BundlerCascade[] {
  const baseBumps = new Map<string, BumpType>();
  // Seed the cascade loop from every package actually releasing in the base plan.
  for (const release of basePlan.releases) {
    // Ignore `'none'` entries (for example ignored or non-releasing packages).
    if (release.type !== 'none') {
      baseBumps.set(release.name, maxBump(baseBumps.get(release.name), release.type));
    }
  }

  // Short-circuit when the base release plan has no releasing packages.
  if (baseBumps.size === 0) {
    return [];
  }

  const manifests = new Map<string, Package['packageJson']>();
  // Index workspace manifests by name for dependency closure traversal.
  for (const pkg of workspacePackages) {
    manifests.set(pkg.packageJson.name, pkg.packageJson);
  }

  const resolvedRules: Array<{ name: string; triggerDeps: Set<string> }> = [];
  // Precompute each rule's bundled closure plus explicit range-floor cascade triggers.
  for (const rule of cascadeConfig.rules) {
    const manifest = manifests.get(rule.name);
    // Skip rules targeting packages absent from the current fixture or workspace.
    if (!manifest) {
      // Cannot resolve dependency closure without the bundler's manifest.
      continue;
    }
    const triggerDeps = collectBundledClosure(manifest, rule, manifests);
    // Include explicit cascadeOn peers that stay external but require range-floor bumps.
    for (const extra of rule.cascadeOn ?? []) {
      // Ignore self-references and packages not present in the workspace.
      if (extra !== rule.name && manifests.has(extra)) {
        triggerDeps.add(extra);
      }
    }
    resolvedRules.push({ name: rule.name, triggerDeps });
  }

  const releasing = new Map<string, BumpType>(baseBumps);

  // Iterate to a fixed point so multi-hop cascades (e.g. module -> dev-portal -> cli)
  // converge regardless of rule declaration order.
  let changed = true;
  // Repeat propagation passes until no bundler's effective bump level increases.
  while (changed) {
    changed = false;
    // Evaluate each bundler rule against the latest set of releasing packages.
    for (const rule of resolvedRules) {
      let requiredBump: CascadeBumpType | undefined;
      // Compute the highest capped bump required by any releasing trigger dependency.
      for (const dep of rule.triggerDeps) {
        const depBump = releasing.get(dep);
        // Only releasing dependencies contribute to the bundler's required bump level.
        if (depBump) {
          requiredBump = maxBump(
            requiredBump,
            capCascadeBump(depBump, cascadeConfig.maxCascadeBump),
          );
        }
      }
      // Leave bundlers unaffected when none of their trigger dependencies are releasing.
      if (!requiredBump) {
        // Proceed to the next bundler rule.
        continue;
      }
      const currentBump = releasing.get(rule.name);
      // Promote the bundler's releasing bump when the cascade exceeds its current level.
      if (!currentBump || BUMP_RANK[requiredBump] > BUMP_RANK[currentBump]) {
        releasing.set(rule.name, requiredBump);
        changed = true;
      }
    }
  }

  const cascades: BundlerCascade[] = [];
  // Emit a cascade entry only when the effective bump exceeds the base plan's bump.
  for (const rule of resolvedRules) {
    const effectiveBump = releasing.get(rule.name);
    const baseBump = baseBumps.get(rule.name);
    // Ignore bundlers that were never triggered in the fixed-point loop.
    if (!effectiveBump) {
      // Nothing to emit for unaffected bundlers.
      continue;
    }
    // Skip when the base plan already meets or exceeds the cascaded bump level.
    if (baseBump && BUMP_RANK[effectiveBump] <= BUMP_RANK[baseBump]) {
      // Avoid redundant synthetic changesets when explicit releases already cover the bump.
      continue;
    }
    // Keep only triggering dependencies that are actually part of this release set.
    const activeTriggers = [...rule.triggerDeps].filter((dep) => releasing.has(dep)).sort();
    cascades.push({
      name: rule.name,
      type: capCascadeBump(effectiveBump, cascadeConfig.maxCascadeBump),
      triggers: activeTriggers,
    });
  }

  return cascades.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Builds an in-memory Changesets `NewChangeset` entry for a bundler cascade so
 * `assembleReleasePlan` and `applyReleasePlan` include its version bump and
 * changelog line without creating temporary `.changeset/*.md` files.
 *
 * @param cascade - Computed bundler cascade
 * @returns Synthetic in-memory changeset object
 */
function buildSyntheticChangeset(cascade: BundlerCascade): NewChangeset {
  const shortName = cascade.name
    .replace(/^@equinor\/fusion-framework-/, '')
    .replace(/^@equinor\//, '')
    .replace(/[^a-z0-9-]+/gi, '-');
  // Wrap each triggering package name in inline code ticks for readable changelog entries.
  const formattedTriggers = cascade.triggers.map((name) => `\`${name}\``);
  return {
    id: `cascade-${shortName}`,
    summary: `Internal: rebuild release for updated workspace dependencies (${formattedTriggers.join(', ')}).`,
    releases: [{ name: cascade.name, type: cascade.type }],
  };
}

/**
 * Formats a concise human-readable summary of the planned or applied release.
 *
 * @param result - Result returned by {@link changesetVersion}
 * @param dryRun - Whether the invocation ran in preview (`--dry-run` / `--status`) mode
 * @returns Printable summary lines for CLI output
 */
function formatReleaseSummary(result: ChangesetVersionResult, dryRun: boolean): string[] {
  const activeReleases = result.releasePlan.releases
    // Exclude non-releasing packages from the status table.
    .filter((release) => release.type !== 'none')
    .sort((a, b) => a.name.localeCompare(b.name));

  // Report clearly when no packages are scheduled for release.
  if (activeReleases.length === 0) {
    return ['✓ no unreleased changesets found'];
  }

  const cascadeMap = new Map<string, BundlerCascade>();
  // Index cascades by package name to annotate cascaded releases inline.
  for (const cascade of result.cascades) {
    cascadeMap.set(cascade.name, cascade);
  }

  const modeLabel = dryRun ? 'scheduled for release (dry-run)' : 'versioned';
  const cascadeNote = result.cascades.length > 0 ? ` (${result.cascades.length} cascaded)` : '';
  const lines = [`✓ ${activeReleases.length} package(s) ${modeLabel}${cascadeNote}:`];

  // Format each releasing package with its version transition, bump type, and cascade triggers.
  for (const release of activeReleases) {
    const cascade = cascadeMap.get(release.name);
    const annotation = cascade ? ` [cascaded from: ${cascade.triggers.join(', ')}]` : '';
    lines.push(
      `  - ${release.name}: ${release.oldVersion} -> ${release.newVersion} (${release.type})${annotation}`,
    );
  }

  return lines;
}

/**
 * Runs programmatic Changesets versioning with in-memory bundler cascades.
 *
 * Reads workspace packages, Changesets config, pending changesets, and pre-release
 * state through the official `@changesets/*` APIs, computes any required bundler
 * cascades from `.changeset/bundler-cascade.json`, injects synthetic in-memory
 * changesets into `assembleReleasePlan`, and optionally applies the plan to disk.
 *
 * @param options - Working directory, dry-run flag, and optional cascade config overrides
 * @returns Final release plan, computed bundler cascades, and touched file paths
 * @throws {Error} When `.changeset/bundler-cascade.json` or `.changeset/config.json` is missing or invalid
 */
export async function changesetVersion({
  cwd = process.cwd(),
  dryRun = false,
  config: cascadeConfigOverride,
  configPath,
}: ChangesetVersionOptions = {}): Promise<ChangesetVersionResult> {
  const packages = await getPackages(cwd);
  const cascadeConfig = loadCascadeConfig(packages.rootDir, cascadeConfigOverride, configPath);
  validateCascadePackageNames(cascadeConfig, packages.packages);

  const parsedConfig = await readConfig(packages.rootDir, packages);
  // Fail loudly on any invalid `.changeset/config.json` instead of proceeding with partial config.
  if (parsedConfig.errors !== undefined || parsedConfig.config === undefined) {
    const details = (parsedConfig.errors ?? ['Unknown configuration error']).join('\n- ');
    throw new Error(`Invalid Changesets configuration:\n- ${details}`);
  }
  const { config } = parsedConfig;

  const [changesets, preState] = await Promise.all([
    readChangesets(packages.rootDir),
    readPreState(packages.rootDir),
  ]);

  // Return an empty plan cleanly when there are no pending changesets and no active pre-exit.
  if (changesets.length === 0 && preState?.mode !== 'exit') {
    return {
      releasePlan: {
        changesets: [],
        releases: [],
        preState,
      },
      cascades: [],
      touchedFiles: [],
      noChangesets: true,
    };
  }

  const basePlan = assembleReleasePlan(changesets, packages, config, preState);
  const cascades = computeBundlerCascades(basePlan, packages.packages, cascadeConfig);

  // Convert each computed cascade into an in-memory NewChangeset so no temp `.md` files are written.
  const syntheticChangesets = cascades.map(buildSyntheticChangeset);
  const releasePlan =
    syntheticChangesets.length > 0
      ? assembleReleasePlan(changesets.concat(syntheticChangesets), packages, config, preState)
      : basePlan;

  // Check whether at least one package will actually receive a version bump.
  const hasReleasingPackage = releasePlan.releases.some((release) => release.type !== 'none');
  const hasWork =
    hasReleasingPackage || releasePlan.changesets.length > 0 || preState?.mode === 'exit';

  // Skip writing to disk when previewing (`dryRun`) or when all changesets were already consumed in `pre/`.
  if (dryRun || !hasWork) {
    return { releasePlan, cascades, touchedFiles: [], noChangesets: false };
  }

  // Resolve changelog modules (e.g. `@changesets/changelog-git`) from this script's root node_modules
  // as a fallback when running against isolated test workspaces outside the repo.
  const contextDir = dirname(fileURLToPath(import.meta.url));
  const touchedFiles = await applyReleasePlan(releasePlan, packages, config, undefined, contextDir);

  return { releasePlan, cascades, touchedFiles, noChangesets: false };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
// Execute the CLI entrypoint only when invoked directly via `node`, not when imported by tests.
if (isMain) {
  const dryRun = process.argv.includes('--dry-run') || process.argv.includes('--status');
  const result = await changesetVersion({ cwd: process.cwd(), dryRun });

  // Match pinned `@changesets/cli` v3: exit 1 only when applying with genuinely empty input
  // (no changeset files and not exiting pre mode). Already-consumed `.changeset/pre/*.md` in
  // `pre` mode and `--dry-run` / `--status` runs succeed with exit code 0.
  if (!dryRun && result.noChangesets) {
    console.error('No unreleased changesets found.');
    process.exit(1);
  }

  // Print each formatted status line for terminal or release workflow logs.
  for (const line of formatReleaseSummary(result, dryRun)) {
    console.log(line);
  }
}
