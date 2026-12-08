import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

import type { RepoDocEntry } from './docs-manifest';

/** Lookup maps between repository files and public documentation routes. */
export interface NamespaceRouteMaps {
  /** Maps repo-root-relative paths (e.g. `packages/cli/README.md`) to public routes (e.g. `/cli/`). */
  bySource: Readonly<Record<string, string>>;
  /** Set of all known public routes (normalized with leading and trailing `/`). */
  knownRoutes: ReadonlySet<string>;
}

/**
 * Normalizes a doc entry ID or source path into a trailing-slash public route.
 * @param idOrPath - Entry ID (e.g. `modules/http/docs/testing`) or relative Markdown path.
 * @returns Public route starting and ending with `/` (e.g. `/modules/http/docs/testing/`).
 */
export const normalizeRoute = (idOrPath: string): string => {
  let clean = idOrPath.split(path.sep).join('/').replace(/^\/+/, '').replace(/\/+$/, '');
  if (clean === 'README.md' || clean === 'index.md' || clean === '') {
    return '/';
  }
  clean = clean
    .replace(/\/(?:README|index)\.md$/i, '')
    .replace(/\.(?:md|html)$/i, '')
    .replace(/\/index$/i, '');
  return clean ? `/${clean}/` : '/';
};

/**
 * Builds the repository-source-to-public-route lookup maps for link rewriting.
 * @param manifest - Declarative repo-backed documentation entries.
 * @param localDocRoutes - Extra local doc routes and optional included repo source mappings.
 * @returns Route maps used by {@link rewriteNamespaceHref}.
 */
export const createNamespaceRouteMaps = (
  manifest: readonly RepoDocEntry[],
  localDocRoutes: readonly { route: string; includedSources?: readonly string[] }[] = [],
): NamespaceRouteMaps => {
  const bySource: Record<string, string> = {};
  const knownRoutes = new Set<string>(['/']);

  for (const entry of manifest) {
    const route = normalizeRoute(entry.id);
    knownRoutes.add(route);
    const normalizedSource = entry.source.split(path.sep).join('/');
    bySource[normalizedSource] = route;
  }

  for (const local of localDocRoutes) {
    const route = normalizeRoute(local.route);
    knownRoutes.add(route);
    for (const src of local.includedSources ?? []) {
      const normalizedSource = src.split(path.sep).join('/');
      if (!bySource[normalizedSource]) {
        bySource[normalizedSource] = route;
      }
    }
  }

  return { bySource, knownRoutes };
};

/**
 * Options describing the document currently being rendered when rewriting a link.
 */
export interface RewriteLinkContext {
  /** Configured site base path (e.g. `/fusion-framework/` or `/`). */
  base: string;
  /** Public route of the current page (e.g. `/modules/http/`). */
  currentRoute: string;
  /** Repo-root-relative path of the canonical Markdown file if this page came from the repo. */
  sourceRepoPath?: string;
  /** Absolute path to the repository root, used to check directory targets. */
  repoRoot?: string;
}

/**
 * Resolves a repository-relative or site-relative href to its public Astro route with base prefix.
 * @param href - Original link target from Markdown or HTML.
 * @param routeMaps - Route lookup maps from {@link createNamespaceRouteMaps}.
 * @param context - Current page route, base path, and optional repo source path.
 * @returns Rewritten public URL, or the original href when external or unmapped.
 */
export const rewriteNamespaceHref = (
  href: string,
  routeMaps: NamespaceRouteMaps,
  context: RewriteLinkContext,
): string => {
  // Never rewrite external, protocol-relative, or same-page fragment URLs.
  if (!href || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) {
    return href;
  }

  const suffixIndex = href.search(/[?#]/);
  const rawPathname = suffixIndex === -1 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? '' : href.slice(suffixIndex);
  const normalizedBase = context.base.endsWith('/') ? context.base.slice(0, -1) : context.base;

  // Strip an already-applied base prefix so we normalize consistently.
  const withoutBase =
    normalizedBase && rawPathname.startsWith(`${normalizedBase}/`)
      ? rawPathname.slice(normalizedBase.length)
      : rawPathname;

  // 1. If the current page originates from a repo file and the link is relative, resolve against the repo file first.
  if (context.sourceRepoPath && !withoutBase.startsWith('/')) {
    const sourceDir = path.posix.dirname(context.sourceRepoPath.split(path.sep).join('/'));
    const resolvedSource = path.posix.normalize(path.posix.join(sourceDir, withoutBase));
    const directCandidate = resolvedSource.replace(/\.html$/i, '.md');
    const dirReadmeCandidate = `${resolvedSource.replace(/\/$/, '')}/README.md`;
    const mapped =
      routeMaps.bySource[directCandidate] ??
      routeMaps.bySource[dirReadmeCandidate] ??
      (context.repoRoot &&
      existsSync(path.resolve(context.repoRoot, resolvedSource)) &&
      statSync(path.resolve(context.repoRoot, resolvedSource)).isDirectory()
        ? context.currentRoute
        : undefined);
    if (mapped) {
      return `${normalizedBase}${mapped}${suffix}`;
    }
  }

  // 2. Check explicit `packages/...` or `cookbooks/...` or `contributing/...` namespace paths.
  const namespaceMatch = withoutBase.match(/(?:^|\/)(packages|cookbooks|contributing)\/(.+)$/);
  if (namespaceMatch) {
    const [, namespace, target] = namespaceMatch;
    const candidate = target.endsWith('/')
      ? `${namespace}/${target}README.md`
      : `${namespace}/${target.replace(/\.html$/i, '.md')}`;
    const mapped = routeMaps.bySource[candidate] ?? routeMaps.bySource[`${candidate}/README.md`];
    if (mapped) {
      return `${normalizedBase}${mapped}${suffix}`;
    }
  }

  // 3. Resolve relative or absolute site links against known public routes.
  const resolvedSitePath = withoutBase.startsWith('/')
    ? withoutBase
    : new URL(withoutBase, `https://docs.test${normalizeRoute(context.currentRoute)}`).pathname;
  const candidateRoute = normalizeRoute(resolvedSitePath);
  if (routeMaps.knownRoutes.has(candidateRoute)) {
    return `${normalizedBase}${candidateRoute}${suffix}`;
  }

  return href;
};
