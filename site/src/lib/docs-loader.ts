import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Loader } from 'astro/loaders';

import { getAllRepoDocEntries } from './packages-index';
import { preprocessMarkdown } from './markdown-preprocess';
import { createNamespaceRouteMaps, normalizeRoute } from './namespace-links';
import { siteBase } from './site-base';

/** Options for {@link createDocsLoader}. */
export interface DocsLoaderOptions {
  /** Absolute path to the repository root. */
  repoRoot: string;
  /** Absolute path to the local authored docs directory (`site/src/content/docs`). */
  localDocsDir: string;
}

const frontmatterPattern = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
const includePattern = /<!--\s*@include:\s*([^\s#]+)\s*-->/g;

/**
 * Extracts `title` and `description` from simple YAML frontmatter.
 * @param markdown - Raw Markdown string possibly starting with `---` frontmatter.
 * @returns Parsed fields and the Markdown body without frontmatter.
 */
const splitFrontmatter = (
  markdown: string,
): { title?: string; description?: string; body: string } => {
  const match = markdown.match(frontmatterPattern);
  if (!match) {
    return { body: markdown };
  }
  const fm = match[1];
  const body = markdown.slice(match[0].length);
  let title: string | undefined;
  let description: string | undefined;
  for (const line of fm.split(/\r?\n/)) {
    const titleMatch = line.match(/^title:\s*(.+)$/);
    if (titleMatch) {
      title = titleMatch[1].trim().replace(/^['"]|['"]$/g, '');
    }
    const descMatch = line.match(/^description:\s*(.+)$/);
    if (descMatch) {
      description = descMatch[1].trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return { title, description, body };
};

/**
 * Extracts the first `# Heading` from Markdown when frontmatter does not declare a title.
 * @param body - Markdown body without frontmatter.
 * @param fallbackId - Route slug used as a last-resort title.
 * @returns Human-readable page title.
 */
const inferTitle = (body: string, fallbackId: string): string => {
  const headingMatch = body.match(/^#\s+(.+)$/m);
  if (headingMatch) {
    return headingMatch[1].replace(/[`*_~[\]]/g, '').trim();
  }
  const segment = fallbackId.split('/').filter(Boolean).pop() ?? 'Documentation';
  return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
};

/**
 * Produces a short plain-text excerpt for client-side search indexing.
 * @param body - Markdown body.
 * @returns Plain-text snippet capped to 240 characters.
 */
const extractSearchText = (body: string): string =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*`_~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 400);

/**
 * Creates an Astro Content Layer loader that combines declarative repository Markdown
 * (`packages/`, `cookbooks/`, `contributing/`) with local authored pages in `site/src/content/docs`.
 *
 * @param options - Repository root and local docs directory paths.
 * @returns An Astro Content Layer {@link Loader}.
 */
export const createDocsLoader = (options: DocsLoaderOptions): Loader => ({
  name: 'fusion-docs-loader',
  load: async (context) => {
    const { store, logger, parseData, renderMarkdown, generateDigest, watcher } = context;
    const { repoRoot, localDocsDir } = options;

    const syncDocs = async () => {
      // Discover local authored Markdown files and any `@repo/...` includes they reference.
      const localFiles = existsSync(localDocsDir)
        ? globSync('**/*.md', { cwd: localDocsDir }).sort()
        : [];

      const localMeta = localFiles.map((relFile) => {
        const absFile = path.join(localDocsDir, relFile);
        const raw = readFileSync(absFile, 'utf8');
        const route = normalizeRoute(relFile);
        const id = route.replace(/^\/|\/$/g, '');
        const includedSources = [...raw.matchAll(includePattern)]
          .map((match) => match[1])
          .filter((target) => target.startsWith('@repo/'))
          .map((target) => target.slice('@repo/'.length));
        return { relFile, absFile, raw, route, id, includedSources };
      });

      const allRepoDocs = getAllRepoDocEntries(repoRoot);

      const routeMaps = createNamespaceRouteMaps(
        allRepoDocs,
        localMeta.map((item) => ({ route: item.route, includedSources: item.includedSources })),
      );

      const seenIds = new Set<string>();

      // 1. Load all repo-backed entries directly from `packages/`, `cookbooks/`, and `contributing/`.
      for (const entry of allRepoDocs) {
        const absSource = path.resolve(repoRoot, entry.source);
        if (!existsSync(absSource)) {
          logger.warn(`Skipping missing repo doc source: ${entry.source}`);
          continue;
        }

        // Register watcher even on cache hits so dev mode reloads edits after warm starts.
        watcher?.add(absSource);

        const rawSource = readFileSync(absSource, 'utf8');
        const parsedSource = splitFrontmatter(rawSource);
        const assembled = [entry.prepend, parsedSource.body.trim(), entry.append]
          .filter(Boolean)
          .join('\n\n');

        const route = normalizeRoute(entry.id);
        const processed = preprocessMarkdown(assembled, {
          repoRoot,
          base: siteBase,
          currentRoute: route,
          currentFilePath: absSource,
          sourceRepoPath: entry.source,
          routeMaps,
        });

        const title = entry.title ?? parsedSource.title ?? inferTitle(parsedSource.body, entry.id);
        const description = entry.description ?? parsedSource.description ?? '';
        const digest = generateDigest({ processed, title, description, source: entry.source });
        seenIds.add(entry.id);

        const existing = store.get(entry.id);
        if (existing && existing.digest === digest) {
          continue;
        }

        const data = await parseData({
          id: entry.id,
          data: {
            title,
            description,
            route,
            sourceRepoPath: entry.source,
            searchText: extractSearchText(parsedSource.body),
          },
        });
        const rendered = await renderMarkdown(processed, {
          fileURL: pathToFileURL(absSource),
        });
        store.set({ id: entry.id, data, body: processed, rendered, digest });
      }

      // 2. Load local standalone and hybrid Markdown pages from `site/src/content/docs/`.
      for (const item of localMeta) {
        watcher?.add(item.absFile);
        for (const included of item.includedSources) {
          watcher?.add(path.resolve(repoRoot, included));
        }

        const parsed = splitFrontmatter(item.raw);
        const processed = preprocessMarkdown(parsed.body, {
          repoRoot,
          base: siteBase,
          currentRoute: item.route,
          currentFilePath: item.absFile,
          sourceRepoPath: item.includedSources[0],
          routeMaps,
        });

        const title = parsed.title ?? inferTitle(parsed.body, item.id);
        const description = parsed.description ?? '';
        const sourceRepoPath =
          item.includedSources[0] ??
          `site/src/content/docs/${item.relFile.split(path.sep).join('/')}`;
        const digest = generateDigest({ processed, title, description, sourceRepoPath });
        seenIds.add(item.id);

        const existing = store.get(item.id);
        if (existing && existing.digest === digest) {
          continue;
        }

        const data = await parseData({
          id: item.id,
          data: {
            title,
            description,
            route: item.route,
            sourceRepoPath,
            searchText: extractSearchText(processed),
          },
        });
        const rendered = await renderMarkdown(processed, {
          fileURL: pathToFileURL(item.absFile),
        });
        store.set({ id: item.id, data, body: processed, rendered, digest });
      }

      // Prune stale entries removed from manifest or local docs during dev.
      for (const key of store.keys()) {
        if (!seenIds.has(key)) {
          store.delete(key);
        }
      }
    };

    await syncDocs();

    if (watcher) {
      // Watch local docs directory for added/removed pages in addition to individual files.
      watcher.add(localDocsDir);
      const onFileEvent = (changedPath: string) => {
        if (changedPath.endsWith('.md')) {
          void syncDocs();
        }
      };
      watcher.on('change', onFileEvent);
      watcher.on('add', onFileEvent);
      watcher.on('unlink', onFileEvent);
    }
  },
});
