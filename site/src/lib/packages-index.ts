import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { type RepoDocEntry, repoDocsManifest } from './docs-manifest';
import { normalizeRoute } from './namespace-links';

/** Logical package group shown in the `/build/` package index. */
export type PackageCategoryId = 'core' | 'modules' | 'react' | 'tooling' | 'linting' | 'utils';

/** A sub-document under a package's `docs/` directory. */
export interface PackageSubDoc {
  title: string;
  route: string;
  source: string;
}

/** Metadata for a single monorepo package surfaced in `/build/`. */
export interface PackageIndexItem {
  name: string;
  version: string;
  description: string;
  repoPath: string;
  category: PackageCategoryId;
  docsRoute?: string;
  subDocs: readonly PackageSubDoc[];
  githubUrl: string;
  npmUrl?: string;
}

/** Category display metadata for grouping packages on `/build/`. */
export interface PackageCategoryMeta {
  id: PackageCategoryId;
  label: string;
  description: string;
}

/** Ordered categories for the developer package directory. */
export const packageCategories: readonly PackageCategoryMeta[] = [
  {
    id: 'core',
    label: 'Core',
    description: 'Framework runtime, app/widget hosts, services, and runtime plugins.',
  },
  {
    id: 'modules',
    label: 'Modules',
    description:
      'Composable domain modules for auth, HTTP, context, routing, roles, and telemetry.',
  },
  {
    id: 'react',
    label: 'React',
    description: 'React bindings, hooks, router integration, components, and AG Grid/Charts.',
  },
  {
    id: 'tooling',
    label: 'CLI & Dev',
    description: 'CLI, dev portal, dev server, Vite plugins, Vitest helpers, and CLI plugins.',
  },
  {
    id: 'linting',
    label: 'Linting',
    description: 'Fusion lint CLI, ruleset, LSP server, and VS Code integration.',
  },
  {
    id: 'utils',
    label: 'Utilities',
    description: 'Observable, query, logging, env loading, and OpenAPI mock packages.',
  },
];

/**
 * Removes HTML comment spans (`<!-- ... -->`) in linear time without regex backtracking.
 * @param input - Raw Markdown text.
 * @returns Text with all HTML comment spans removed.
 */
const stripHtmlComments = (input: string): string => {
  let result = input;
  let start = result.indexOf('<!--');
  while (start !== -1) {
    const end = result.indexOf('-->', start + 4);
    if (end === -1) {
      result = result.slice(0, start);
      break;
    }
    result = result.slice(0, start) + result.slice(end + 3);
    start = result.indexOf('<!--');
  }
  return result;
};

/**
 * Extracts a clean one-line plain-text summary from a package `README.md` when
 * `package.json` omits `description`.
 * @param absFile - Absolute path to the package README file.
 * @returns Plain-text summary capped to ~155 characters, or empty string.
 */
const extractReadmeSummary = (absFile: string): string => {
  if (!existsSync(absFile)) {
    return '';
  }
  const text = stripHtmlComments(
    readFileSync(absFile, 'utf8').replace(frontmatterPattern, ''),
  ).replace(/```[\s\S]*?```/g, '');

  const para: string[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      if (para.length > 0) {
        break;
      }
      continue;
    }
    if (
      line.startsWith('#') ||
      line.startsWith('![') ||
      line.startsWith('[![') ||
      line.startsWith('<') ||
      line.startsWith('|') ||
      line.startsWith('>') ||
      line.startsWith(':::') ||
      line.startsWith('- ') ||
      line.startsWith('* ')
    ) {
      if (para.length > 0) {
        break;
      }
      continue;
    }
    para.push(line);
  }

  const clean = para
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (clean.length <= 155) {
    return clean;
  }
  return `${clean.slice(0, 152).replace(/\s+\S*$/, '')}…`;
};
const REPO_GITHUB_BASE = 'https://github.com/equinor/fusion-framework/tree/main';
const includePattern = /<!--\s*@include:\s*@repo\/(packages\/[^\s#]+)\s*-->/g;
const moduleBadgePattern = /<ModuleBadge\b[^>]*\bmodule=["']([^"']+)["']/g;
const frontmatterPattern = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

/**
 * Maps a `packages/...` relative path to its logical developer category.
 * @param repoPath - Repository-relative package directory (e.g. `packages/modules/http`).
 * @returns The matching {@link PackageCategoryId}.
 */
const classifyPackage = (repoPath: string): PackageCategoryId => {
  if (repoPath.startsWith('packages/modules/')) {
    return 'modules';
  }
  if (repoPath.startsWith('packages/react/')) {
    return 'react';
  }
  if (repoPath.startsWith('packages/linting/')) {
    return 'linting';
  }
  if (repoPath.startsWith('packages/utils/')) {
    return 'utils';
  }
  if (
    repoPath === 'packages/cli' ||
    repoPath === 'packages/dev-portal' ||
    repoPath === 'packages/dev-server' ||
    repoPath.startsWith('packages/cli-plugins/') ||
    repoPath.startsWith('packages/vite-plugins/') ||
    repoPath.startsWith('packages/vitest-plugin/')
  ) {
    return 'tooling';
  }
  return 'core';
};

/**
 * Infers a human-readable title from a Markdown file's frontmatter, first H1, or filename.
 * @param absFile - Absolute path to the Markdown file.
 * @param fallbackSlug - Fallback slug when no heading or title is present.
 * @returns Human-readable document title.
 */
const readMarkdownTitle = (absFile: string, fallbackSlug: string): string => {
  if (existsSync(absFile)) {
    const raw = readFileSync(absFile, 'utf8');
    const fmMatch = raw.match(frontmatterPattern);
    if (fmMatch) {
      for (const line of fmMatch[1].split(/\r?\n/)) {
        const titleMatch = line.match(/^title:\s*(.+)$/);
        if (titleMatch) {
          return titleMatch[1].trim().replace(/^['"]|['"]$/g, '');
        }
      }
    }
    const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;
    const h1 = body.match(/^#\s+(.+)$/m);
    if (h1) {
      return h1[1].replace(/[`*_~[\]]/g, '').trim();
    }
  }
  const segment = fallbackSlug.split('/').filter(Boolean).pop() ?? 'Overview';
  return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
};

/**
 * Computes the default auto-discovered route ID for an unmapped package directory.
 * Modules live under `modules/<name>` to match existing module URLs; other packages live
 * under `packages/<relDir>`.
 * @param relDir - Path relative to `packages/` (e.g. `modules/ai`, `app`, `utils/observable`).
 * @returns Route ID without leading or trailing slashes.
 */
const defaultPackageRouteId = (relDir: string): string =>
  relDir.startsWith('modules/') ? relDir : `packages/${relDir}`;

/**
 * Collects explicit source-to-route and package-to-route mappings from `repoDocsManifest`
 * and local authored docs under `site/src/content/docs`.
 * @param repoRoot - Absolute path to the repository root.
 * @returns Explicit source routes, package root routes, and occupied route IDs.
 */
const collectExplicitDocMappings = (
  repoRoot: string,
): {
  sourceToRoute: Map<string, string>;
  pkgToRoute: Map<string, string>;
  usedIds: Set<string>;
} => {
  const sourceToRoute = new Map<string, string>();
  const pkgToRoute = new Map<string, string>();
  const usedIds = new Set<string>();

  for (const entry of repoDocsManifest) {
    const route = normalizeRoute(entry.id);
    usedIds.add(entry.id.replace(/^\/|\/$/g, ''));
    if (!sourceToRoute.has(entry.source)) {
      sourceToRoute.set(entry.source, route);
    }
    const readmeMatch = entry.source.match(/^(packages\/.+)\/README\.md$/i);
    if (readmeMatch && !pkgToRoute.has(readmeMatch[1])) {
      pkgToRoute.set(readmeMatch[1], route);
    }
  }

  const localDocsDir = path.join(repoRoot, 'site/src/content/docs');
  if (existsSync(localDocsDir)) {
    for (const relFile of globSync('**/*.md', { cwd: localDocsDir }).sort()) {
      const route = normalizeRoute(relFile);
      usedIds.add(route.replace(/^\/|\/$/g, ''));
      const raw = readFileSync(path.join(localDocsDir, relFile), 'utf8');

      for (const match of raw.matchAll(includePattern)) {
        const source = match[1];
        if (!sourceToRoute.has(source)) {
          sourceToRoute.set(source, route);
        }
        const readmeMatch = source.match(/^(packages\/.+)\/README\.md$/i);
        if (readmeMatch && !pkgToRoute.has(readmeMatch[1])) {
          pkgToRoute.set(readmeMatch[1], route);
        }
      }

      // Local module pages like `modules/bookmark/README.md` bind via `<ModuleBadge module="..." />`.
      // Only map the primary badge on a page when it doesn't already belong to another route.
      const badges = [...raw.matchAll(moduleBadgePattern)].map((m) => m[1]);
      if (badges.length > 0) {
        const primaryPkg = `packages/${badges[0].replace(/^packages\//, '')}`;
        if (!pkgToRoute.has(primaryPkg)) {
          pkgToRoute.set(primaryPkg, route);
        }
        const primaryReadme = `${primaryPkg}/README.md`;
        if (!sourceToRoute.has(primaryReadme)) {
          sourceToRoute.set(primaryReadme, route);
        }
      }
    }
  }

  return { sourceToRoute, pkgToRoute, usedIds };
};

interface RawPackageJson {
  name?: string;
  version?: string;
  description?: string;
  private?: boolean;
  publishConfig?: { access?: string };
}

/**
 * Discovers all unmapped `packages/**\/README.md` and `packages/**\/docs/**\/*.md` files
 * so every workspace package and its `docs/` folder is automatically mounted as a site page
 * without duplicating entries already declared in `repoDocsManifest` or `site/src/content/docs`.
 *
 * @param repoRoot - Absolute path to the repository root.
 * @returns Auto-discovered {@link RepoDocEntry} items to merge with `repoDocsManifest`.
 */
export const discoverPackageDocEntries = (repoRoot: string): RepoDocEntry[] => {
  const packagesDir = path.join(repoRoot, 'packages');
  if (!existsSync(packagesDir)) {
    return [];
  }

  const { sourceToRoute, pkgToRoute, usedIds } = collectExplicitDocMappings(repoRoot);
  const discovered: RepoDocEntry[] = [];

  const manifests = globSync('**/package.json', { cwd: packagesDir })
    .filter((rel) => !rel.includes('node_modules'))
    .sort();

  // Pass 1: mount every package's README.md that isn't already explicitly mapped.
  for (const relManifest of manifests) {
    const absManifest = path.join(packagesDir, relManifest);
    const pkg = JSON.parse(readFileSync(absManifest, 'utf8')) as RawPackageJson;
    if (!pkg.name) {
      continue;
    }

    const relDir = path.dirname(relManifest).split(path.sep).join('/');
    const repoPath = `packages/${relDir}`;
    const readmeSource = `${repoPath}/README.md`;
    const absReadme = path.join(repoRoot, readmeSource);

    if (!pkgToRoute.has(repoPath) && existsSync(absReadme)) {
      const id = defaultPackageRouteId(relDir);
      if (!usedIds.has(id)) {
        usedIds.add(id);
        const route = normalizeRoute(id);
        pkgToRoute.set(repoPath, route);
        sourceToRoute.set(readmeSource, route);
        discovered.push({
          id,
          source: readmeSource,
          description: (pkg.description ?? '').trim() || undefined,
        });
      }
    }
  }

  // Pass 2: mount every `packages/<dir>/docs/**/*.md` file not already explicitly mapped.
  for (const relManifest of manifests) {
    const relDir = path.dirname(relManifest).split(path.sep).join('/');
    const repoPath = `packages/${relDir}`;
    const pkgDocsDir = path.join(packagesDir, relDir, 'docs');
    if (!existsSync(pkgDocsDir)) {
      continue;
    }

    const pkgRoute = pkgToRoute.get(repoPath) ?? normalizeRoute(defaultPackageRouteId(relDir));
    const pkgRouteId = pkgRoute.replace(/^\/|\/$/g, '');

    const docFiles = globSync('**/*.md', { cwd: pkgDocsDir }).sort();
    for (const relDoc of docFiles) {
      const normalizedRelDoc = relDoc.split(path.sep).join('/');
      const source = `${repoPath}/docs/${normalizedRelDoc}`;
      if (sourceToRoute.has(source)) {
        continue;
      }

      const docSlug = normalizedRelDoc
        .replace(/\/README\.md$/i, '')
        .replace(/\/index\.md$/i, '')
        .replace(/\.md$/i, '');
      const id = docSlug ? `${pkgRouteId}/docs/${docSlug}` : `${pkgRouteId}/docs`;

      if (usedIds.has(id)) {
        continue;
      }

      usedIds.add(id);
      sourceToRoute.set(source, normalizeRoute(id));
      discovered.push({
        id,
        source,
      });
    }
  }

  return discovered;
};

/**
 * Returns the complete list of repo-backed documentation entries: explicit `repoDocsManifest`
 * entries plus all auto-discovered package READMEs and `docs/` pages.
 * @param repoRoot - Absolute path to the repository root.
 * @returns Combined list of {@link RepoDocEntry} items.
 */
export const getAllRepoDocEntries = (repoRoot: string): readonly RepoDocEntry[] => [
  ...repoDocsManifest,
  ...discoverPackageDocEntries(repoRoot),
];

/**
 * Reads all workspace packages under `packages/` at build time for the `/build/` directory,
 * resolving each package's canonical documentation route and any `docs/` sub-pages.
 * @param repoRoot - Absolute path to the repository root.
 * @returns Sorted list of {@link PackageIndexItem} entries.
 */
export const loadPackagesIndex = (repoRoot: string): PackageIndexItem[] => {
  const packagesDir = path.join(repoRoot, 'packages');
  if (!existsSync(packagesDir)) {
    return [];
  }

  const { sourceToRoute, pkgToRoute } = collectExplicitDocMappings(repoRoot);
  for (const entry of discoverPackageDocEntries(repoRoot)) {
    const route = normalizeRoute(entry.id);
    if (!sourceToRoute.has(entry.source)) {
      sourceToRoute.set(entry.source, route);
    }
    const readmeMatch = entry.source.match(/^(packages\/.+)\/README\.md$/i);
    if (readmeMatch && !pkgToRoute.has(readmeMatch[1])) {
      pkgToRoute.set(readmeMatch[1], route);
    }
  }

  const manifests = globSync('**/package.json', { cwd: packagesDir })
    .filter((rel) => !rel.includes('node_modules'))
    .sort();

  const items: PackageIndexItem[] = [];

  for (const relManifest of manifests) {
    const absManifest = path.join(packagesDir, relManifest);
    const pkg = JSON.parse(readFileSync(absManifest, 'utf8')) as RawPackageJson;
    if (!pkg.name) {
      continue;
    }

    const relDir = path.dirname(relManifest).split(path.sep).join('/');
    const repoPath = `packages/${relDir}`;
    const isPublic = !pkg.private || pkg.publishConfig?.access === 'public';

    // Collect all `docs/**/*.md` pages belonging to this package.
    const pkgDocsDir = path.join(packagesDir, relDir, 'docs');
    const subDocs: PackageSubDoc[] = [];
    if (existsSync(pkgDocsDir)) {
      for (const relDoc of globSync('**/*.md', { cwd: pkgDocsDir }).sort()) {
        const normalizedRelDoc = relDoc.split(path.sep).join('/');
        const source = `${repoPath}/docs/${normalizedRelDoc}`;
        const route = sourceToRoute.get(source);
        if (route) {
          subDocs.push({
            title: readMarkdownTitle(
              path.join(repoRoot, source),
              normalizedRelDoc.replace(/\.md$/i, ''),
            ),
            route,
            source,
          });
        }
      }
    }

    const rawDesc = (pkg.description ?? '').trim();
    const manifestDesc = repoDocsManifest.find(
      (e) => e.source === `${repoPath}/README.md`,
    )?.description;
    const description =
      rawDesc || manifestDesc || extractReadmeSummary(path.join(repoRoot, repoPath, 'README.md'));

    items.push({
      name: pkg.name,
      version: pkg.version ?? '',
      description,
      repoPath,
      category: classifyPackage(repoPath),
      docsRoute: pkgToRoute.get(repoPath),
      subDocs,
      githubUrl: `${REPO_GITHUB_BASE}/${repoPath}`,
      npmUrl: isPublic ? `https://www.npmjs.com/package/${pkg.name}` : undefined,
    });
  }

  return items.sort((a, b) => a.name.localeCompare(b.name));
};
