import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

import { loadPackagesIndex } from '../lib/packages-index';
import { resolveRepoRoot } from '../lib/repo-root';
import { withBase } from '../lib/site-base';

/**
 * Emits a static JSON search index consumed by the client-side search modal.
 * @returns JSON response containing titles, routes, URLs, and plain-text excerpts.
 */
export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  // A package's canonical route can be under guides, modules or the CLI.
  const packages = new Map(
    loadPackagesIndex(resolveRepoRoot()).map((pkg) => [pkg.docsRoute, pkg.name]),
  );
  // Keep exact package names separate from the punctuation-stripped prose excerpt.
  const index = entries
    .map((entry) => ({
      title: entry.data.title,
      packageName: packages.get(entry.data.route),
      // Keep identifiers from code examples searchable without shipping the full Markdown.
      symbols: [...new Set(entry.body?.match(/\b[A-Za-z]+[a-z][A-Z]\w*\b/g))].join(' '),
      route: entry.data.route,
      url: withBase(entry.data.route),
      text: entry.data.searchText,
    }))
    .sort((a, b) => a.route.localeCompare(b.route));

  return new Response(JSON.stringify(index), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
