import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

import { withBase } from '../lib/site-base';

/**
 * Emits a static JSON search index consumed by the client-side search modal.
 * @returns JSON response containing titles, routes, URLs, and plain-text excerpts.
 */
export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  const index = entries
    .map((entry) => ({
      title: entry.data.title,
      route: entry.data.route,
      url: withBase(entry.data.route),
      text: entry.data.searchText,
    }))
    .sort((a, b) => a.route.localeCompare(b.route));

  return new Response(JSON.stringify(index), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
