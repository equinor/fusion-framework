import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { normalizeRoute, rewriteNamespaceHref, type NamespaceRouteMaps } from './namespace-links';
import { withBase } from './site-base';

/** Options passed to {@link preprocessMarkdown}. */
export interface PreprocessOptions {
  /** Absolute path to the repository root. */
  repoRoot: string;
  /** Configured site base path (e.g. `/fusion-framework/` or `/`). */
  base: string;
  /** Public route of the current document (e.g. `/modules/http/`). */
  currentRoute: string;
  /** Absolute path to the current Markdown file (for resolving relative code imports). */
  currentFilePath: string;
  /** Repo-root-relative path of the canonical source file, when loaded from the repo. */
  sourceRepoPath?: string;
  /** Route lookup maps for rewriting internal/namespace links. */
  routeMaps: NamespaceRouteMaps;
}

const extensionLanguageMap: Readonly<Record<string, string>> = {
  '.ts': 'ts',
  '.tsx': 'tsx',
  '.js': 'js',
  '.jsx': 'jsx',
  '.mjs': 'js',
  '.cjs': 'js',
  '.json': 'json',
  '.jsonc': 'jsonc',
  '.md': 'md',
  '.sh': 'bash',
  '.bash': 'bash',
  '.yml': 'yaml',
  '.yaml': 'yaml',
  '.css': 'css',
  '.scss': 'scss',
  '.html': 'html',
  '.svg': 'xml',
};

const alertTitles: Readonly<Record<string, { kind: string; title: string }>> = {
  NOTE: { kind: 'info', title: 'Note' },
  TIP: { kind: 'tip', title: 'Tip' },
  IMPORTANT: { kind: 'important', title: 'Important' },
  WARNING: { kind: 'warning', title: 'Warning' },
  CAUTION: { kind: 'danger', title: 'Caution' },
};

const calloutIcons: Readonly<Record<string, string>> = {
  newcomer:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.25"/><polygon points="10.8 5.2 9.2 9.2 5.2 10.8 6.8 6.8 10.8 5.2"/></svg>',
  expert:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.75 1.75 5 8 8.25 14.25 5 8 1.75Z"/><path d="M1.75 8 8 11.25 14.25 8"/><path d="M1.75 11 8 14.25 14.25 11"/></svg>',
  tip: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.75a4.25 4.25 0 0 0-2.5 7.68c.45.34.75.87.75 1.44v.38h3.5v-.38c0-.57.3-1.1.75-1.44A4.25 4.25 0 0 0 8 1.75Z"/><path d="M6.25 13.75h3.5"/></svg>',
  info: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v3.5"/><circle cx="8" cy="4.75" r=".5" fill="currentColor" stroke="none"/></svg>',
  important:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.75 1.75 3.5 9h4.25l-.5 5.25L12.5 7H8.25l.5-5.25Z"/></svg>',
  warning:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.13 2.5a1 1 0 0 1 1.74 0l5.5 9.75a1 1 0 0 1-.87 1.5h-11a1 1 0 0 1-.87-1.5l5.5-9.75Z"/><path d="M8 6v3"/><circle cx="8" cy="11.25" r=".5" fill="currentColor" stroke="none"/></svg>',
  danger:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5.25 1.75 10.75 1.75 14.25 5.25 14.25 10.75 10.75 14.25 5.25 14.25 1.75 10.75 1.75 5.25 5.25 1.75"/><path d="M8 5.25v3.25"/><circle cx="8" cy="10.75" r=".5" fill="currentColor" stroke="none"/></svg>',
};

const audienceCalloutPatterns: ReadonlyArray<{
  pattern: RegExp;
  kind: 'newcomer' | 'expert';
  title: string;
}> = [
  { pattern: /^(\s*)\*\*For newcomers:\*\*\s*/i, kind: 'newcomer', title: 'For newcomers' },
  { pattern: /^(\s*)\*\*For experts:\*\*\s*/i, kind: 'expert', title: 'For experts' },
];

/**
 * Renders a styled callout block, promoting `**For newcomers:**` and `**For experts:**`
 * GitHub alerts into dedicated audience callout cards without changing npm/GitHub Markdown.
 * @param kind - Base callout variant (`tip`, `info`, `important`, `warning`, `danger`).
 * @param title - Base callout heading text.
 * @param rawBody - Raw Markdown body inside the callout.
 * @param options - Current preprocessing context.
 * @returns Rendered HTML block and resolved variant kind.
 */
const renderCalloutHtml = (
  kind: string,
  title: string,
  rawBody: string,
  options: PreprocessOptions,
): { html: string; kind: string } => {
  let resolvedKind = kind;
  let resolvedTitle = title;
  let body = rawBody;

  for (const audience of audienceCalloutPatterns) {
    if (audience.pattern.test(body)) {
      resolvedKind = audience.kind;
      resolvedTitle = audience.title;
      body = body.replace(audience.pattern, '$1');
      // Capitalize plain leading sentence word after stripping `**For newcomers:**` / `**For experts:**`.
      body = body.replace(
        /^(\s*)([a-z])/,
        (_m, lead: string, ch: string) => `${lead}${ch.toUpperCase()}`,
      );
      break;
    }
  }

  const processedBody = preprocessMarkdown(body, options);
  const icon = calloutIcons[resolvedKind] ?? calloutIcons.info;
  const html = [
    `<aside class="callout callout-${resolvedKind}">`,
    `<p class="callout-title"><span class="callout-icon" aria-hidden="true">${icon}</span><span>${escapeHtml(resolvedTitle)}</span></p>`,
    '<div class="callout-body">',
    '',
    processedBody,
    '',
    '</div>',
    '</aside>',
  ].join('\n');

  return { html, kind: resolvedKind };
};

/**
 * Escapes HTML special characters for safe embedding inside raw HTML blocks.
 * @param text - Plain text to escape.
 * @returns HTML-escaped string.
 */
const escapeHtml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/**
 * Reads the current `ag-grid-enterprise` version from `packages/modules/ag-grid/package.json`.
 * @param repoRoot - Absolute repository root path.
 * @returns Version string without leading range character.
 */
const readAgGridVersion = (repoRoot: string): string => {
  const pkgPath = path.resolve(repoRoot, 'packages/modules/ag-grid/package.json');
  if (!existsSync(pkgPath)) {
    return 'unknown';
  }
  const manifest = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
    devDependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
  };
  const raw =
    manifest.devDependencies?.['ag-grid-enterprise'] ??
    manifest.peerDependencies?.['ag-grid-enterprise'] ??
    '';
  return raw.replace(/^[\^~]/, '') || 'unknown';
};

const packageIconSvg =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5 2 4.75v6.5L8 14.5l6-3.25v-6.5L8 1.5Z"/><path d="M2 4.75 8 8l6-3.25M8 8v6.5"/></svg>';

/**
 * Reads `name` and `version` from a workspace package's `package.json` when available.
 * @param mod - Package path relative to `packages/` (e.g. `cli` or `modules/http`).
 * @param repoRoot - Absolute repository root path.
 * @returns Manifest name and version when present.
 */
const readModuleManifest = (
  mod: string,
  repoRoot?: string,
): { name?: string; version?: string } => {
  if (!mod || !repoRoot) {
    return {};
  }
  const pkgPath = path.resolve(repoRoot, 'packages', mod, 'package.json');
  if (!existsSync(pkgPath)) {
    return {};
  }
  try {
    const manifest = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
      name?: unknown;
      version?: unknown;
    };
    return {
      name: typeof manifest.name === 'string' ? manifest.name : undefined,
      version: typeof manifest.version === 'string' ? manifest.version : undefined,
    };
  } catch {
    return {};
  }
};

/**
 * Renders a `<ModuleBadge ... />` tag into a native themed package badge link
 * using the real `name` and `version` from the workspace `package.json`.
 * @param attrsRaw - Raw attribute string from the tag.
 * @param repoRoot - Optional repository root for reading live package metadata.
 * @returns Static HTML anchor styled as a hairline package badge.
 */
export const renderModuleBadgeHtml = (attrsRaw: string, repoRoot?: string): string => {
  const attrs: Record<string, string> = {};
  for (const match of attrsRaw.matchAll(/(\w+)="([^"]*)"/g)) {
    attrs[match[1]] = match[2];
  }
  const mod = attrs.module ?? '';
  const manifest = readModuleManifest(mod, repoRoot);
  const packageName =
    attrs.package || manifest.name || `@equinor/fusion-framework-${mod.replaceAll('/', '-')}`;
  const label = attrs.label || packageName;
  const version = manifest.version;
  const npmUrl = `https://www.npmjs.com/package/${packageName}`;
  const versionHtml = version
    ? `<span class="module-badge-version">v${escapeHtml(version)}</span>`
    : '';
  return `<a class="module-badge" href="${escapeHtml(npmUrl)}" target="_blank" rel="noopener noreferrer"><span class="module-badge-icon" aria-hidden="true">${packageIconSvg}</span><span class="module-badge-name">${escapeHtml(label)}</span>${versionHtml}</a>`;
};

/**
 * Expands `@[code...](path)` directives into standard fenced code blocks.
 * @param line - Markdown line outside a fenced code block.
 * @param options - Current preprocessing context.
 * @returns Fenced code block string, or the original line when not a code import.
 */
const expandCodeImportLine = (line: string, options: PreprocessOptions): string => {
  const match = line.match(/^\s*@\[code([^\]]*)\]\(([^)]+)\)\s*$/);
  if (!match) {
    return line;
  }
  const [, meta, rawTarget] = match;
  const target = rawTarget.trim();
  const resolved = target.startsWith('@packages/')
    ? path.resolve(options.repoRoot, 'packages', target.slice('@packages/'.length))
    : target.startsWith('@cookbooks/')
      ? path.resolve(options.repoRoot, 'cookbooks', target.slice('@cookbooks/'.length))
      : path.resolve(path.dirname(options.currentFilePath), target);

  if (!existsSync(resolved)) {
    return `> Missing code import: \`${target}\``;
  }

  const ext = path.extname(resolved).toLowerCase();
  const explicitLang = meta
    .trim()
    .split(/\s+/)[0]
    ?.replace(/^\{.*\}$/, '');
  const lang = explicitLang || extensionLanguageMap[ext] || '';
  const code = readFileSync(resolved, 'utf8').trimEnd();
  return `\`\`\`${lang}\n${code}\n\`\`\``;
};

/**
 * Converts a `::: tabs` or `::: code-tabs` block body into accessible tab HTML.
 * @param blockLines - Lines inside the `:::` container.
 * @param groupId - Optional synchronization group identifier (e.g. `shell`).
 * @returns Raw HTML with blank-line-padded panels so Astro still renders Markdown inside each tab.
 */
const renderTabsBlock = (blockLines: readonly string[], groupId: string): string => {
  const tabs: { label: string; active: boolean; lines: string[] }[] = [];
  for (const line of blockLines) {
    const tabMatch = line.match(/^@tab(?::(active))?\s+(.+?)\s*$/);
    if (tabMatch) {
      tabs.push({ label: tabMatch[2], active: Boolean(tabMatch[1]), lines: [] });
    } else if (tabs.length > 0) {
      tabs[tabs.length - 1].lines.push(line);
    }
  }
  if (tabs.length === 0) {
    return blockLines.join('\n');
  }
  if (!tabs.some((tab) => tab.active)) {
    tabs[0].active = true;
  }

  const buttons = tabs
    .map(
      (tab, index) =>
        `<button type="button" class="code-tab-btn${tab.active ? ' is-active' : ''}" role="tab" aria-selected="${tab.active}" data-tab-index="${index}" data-tab-label="${escapeHtml(tab.label)}">${escapeHtml(tab.label)}</button>`,
    )
    .join('');

  const panels = tabs
    .map(
      (tab, index) =>
        `<div class="code-tab-panel${tab.active ? ' is-active' : ''}" role="tabpanel" data-tab-index="${index}"${tab.active ? '' : ' hidden'}>\n\n${tab.lines.join('\n').trim()}\n\n</div>`,
    )
    .join('\n');

  const groupAttr = groupId ? ` data-tab-group="${escapeHtml(groupId)}"` : '';
  return `<div class="code-tabs"${groupAttr}>\n<div class="code-tabs-nav" role="tablist">${buttons}</div>\n${panels}\n</div>`;
};

/**
 * Rewrites relative `./foo.png` image references to base-prefixed public asset URLs.
 * @param line - Markdown line outside fenced code blocks.
 * @param options - Current preprocessing context.
 * @returns Line with relative image URLs rewritten.
 */
const rewriteRelativeImages = (line: string, options: PreprocessOptions): string => {
  const routeDir = normalizeRoute(options.currentRoute).replace(/\/$/, '');
  return line.replace(
    /!\[([^\]]*)\]\(\.\/([^)\s]+)\)/g,
    (_match, alt: string, imgPath: string) =>
      `![${alt}](${withBase(`${routeDir}/${imgPath}`, options.base)})`,
  );
};

/**
 * Rewrites Markdown links `[text](href)` and HTML `<a href="...">` outside code fences.
 * @param line - Markdown line outside fenced code blocks.
 * @param options - Current preprocessing context.
 * @returns Line with internal and namespace links rewritten.
 */
const rewriteLinksInLine = (line: string, options: PreprocessOptions): string => {
  const rewriteCtx = {
    base: options.base,
    currentRoute: options.currentRoute,
    sourceRepoPath: options.sourceRepoPath,
    repoRoot: options.repoRoot,
  };
  // Rewrite Markdown links `[label](href "optional title")` while skipping images `![alt](src)`.
  const withMdLinks = line.replace(
    /(?<!!)\[([^\]]+)\]\(([^)\s]+)(\s+"[^"]*")?\)/g,
    (_match, label: string, href: string, title = '') =>
      `[${label}](${rewriteNamespaceHref(href, options.routeMaps, rewriteCtx)}${title})`,
  );
  // Rewrite raw HTML `<a href="...">` attributes.
  return withMdLinks.replace(
    /(<a\s[^>]*\bhref=")([^"]+)(")/g,
    (_match, prefix: string, href: string, suffix: string) =>
      `${prefix}${rewriteNamespaceHref(href, options.routeMaps, rewriteCtx)}${suffix}`,
  );
};

/**
 * Expands `<!-- @include: ... -->` directives while leaving fenced code blocks untouched.
 * @param markdown - Raw Markdown content.
 * @param options - Preprocessing context.
 * @returns Markdown with non-fenced `@include` directives expanded.
 */
const expandIncludesOutsideFences = (markdown: string, options: PreprocessOptions): string => {
  const lines = markdown.split(/\r?\n/);
  const result: string[] = [];
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!inFence) {
        inFence = true;
        fenceChar = marker[0];
        fenceLen = marker.length;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen && line.trim() === marker) {
        inFence = false;
      }
      result.push(line);
      continue;
    }

    if (inFence) {
      result.push(line);
      continue;
    }

    result.push(
      line.replace(/<!--\s*@include:\s*([^\s#]+)\s*-->/g, (_match, includeTarget: string) => {
        const targetPath = includeTarget.startsWith('@repo/')
          ? path.resolve(options.repoRoot, includeTarget.slice('@repo/'.length))
          : path.resolve(path.dirname(options.currentFilePath), includeTarget);
        if (!existsSync(targetPath)) {
          return `> Missing include: \`${includeTarget}\``;
        }
        const included = readFileSync(targetPath, 'utf8');
        return included.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
      }),
    );
  }

  return result.join('\n');
};

/**
 * Preprocesses Fusion documentation Markdown before handing it to Astro's Markdown renderer.
 *
 * Expands `@include` directives, `@[code]` imports, `<ModuleBadge>` / `<AgGridVersion>` tags,
 * `:::` callouts and tab groups, GitHub blockquote alerts, Mermaid fences, relative images,
 * and repository-namespace links while leaving fenced code blocks untouched.
 *
 * @param markdown - Raw Markdown content.
 * @param options - Repository, base-path, and route context.
 * @returns Clean Markdown + HTML ready for Astro's `renderMarkdown`.
 */
export const preprocessMarkdown = (markdown: string, options: PreprocessOptions): string => {
  const expanded = expandIncludesOutsideFences(markdown, options);

  const rawLines = expanded.split(/\r?\n/);
  const output: string[] = [];
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  let inMermaid = false;
  let mermaidLines: string[] = [];

  for (let i = 0; i < rawLines.length; i += 1) {
    const line = rawLines[i];

    // Track fenced code blocks so we never transform syntax inside code examples.
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      const info = fenceMatch[2].trim();
      if (!inFence) {
        if (marker[0] === '`' && info.toLowerCase() === 'mermaid') {
          inFence = true;
          inMermaid = true;
          fenceChar = marker[0];
          fenceLen = marker.length;
          mermaidLines = [];
          continue;
        }
        inFence = true;
        fenceChar = marker[0];
        fenceLen = marker.length;
        output.push(line);
        continue;
      }
      if (marker[0] === fenceChar && marker.length >= fenceLen && info === '') {
        if (inMermaid) {
          output.push(`<pre class="mermaid">${escapeHtml(mermaidLines.join('\n'))}</pre>`);
          inMermaid = false;
          mermaidLines = [];
        } else {
          output.push(line);
        }
        inFence = false;
        fenceChar = '';
        fenceLen = 0;
        continue;
      }
    }

    if (inFence) {
      if (inMermaid) {
        mermaidLines.push(line);
      } else {
        output.push(line);
      }
      continue;
    }

    // Handle `:::` containers (`tabs`, `code-tabs`, `tip`, `warning`, `danger`, `info`, `note`).
    const containerOpen = line.match(
      /^:::\s*(code-tabs|tabs|tip|warning|danger|info|note)(?:#([\w-]+))?(?:\s+(.*))?$/i,
    );
    if (containerOpen) {
      const kind = containerOpen[1].toLowerCase();
      const groupId = containerOpen[2] ?? '';
      const customTitle = containerOpen[3]?.trim() ?? '';
      const innerLines: string[] = [];
      let innerFence = false;
      i += 1;
      while (i < rawLines.length) {
        const inner = rawLines[i];
        if (/^\s*(`{3,}|~{3,})/.test(inner)) {
          innerFence = !innerFence;
        }
        if (!innerFence && /^\s*:::\s*$/.test(inner)) {
          break;
        }
        innerLines.push(inner);
        i += 1;
      }

      if (kind === 'tabs' || kind === 'code-tabs') {
        const processedInner = innerLines.map((innerLine) =>
          rewriteLinksInLine(
            rewriteRelativeImages(expandCodeImportLine(innerLine, options), options),
            options,
          ),
        );
        output.push(renderTabsBlock(processedInner, groupId));
      } else {
        const title = customTitle || kind.charAt(0).toUpperCase() + kind.slice(1);
        const callout = renderCalloutHtml(kind, title, innerLines.join('\n'), options);
        output.push(callout.html);
      }
      continue;
    }

    // Handle GitHub blockquote alerts (`> [!NOTE]`, `> [!WARNING]`, etc.).
    const alertOpen = line.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);
    if (alertOpen) {
      const alertInfo = alertTitles[alertOpen[1].toUpperCase()];
      const alertLines: string[] = [];
      while (i + 1 < rawLines.length && /^>\s?/.test(rawLines[i + 1])) {
        i += 1;
        alertLines.push(rawLines[i].replace(/^>\s?/, ''));
      }
      const callout = renderCalloutHtml(
        alertInfo.kind,
        alertInfo.title,
        alertLines.join('\n'),
        options,
      );
      output.push(callout.html);
      continue;
    }

    // Expand code imports, inline components, relative images, and links.
    let transformed = expandCodeImportLine(line, options);
    transformed = transformed.replace(/<ModuleBadge\s+([^>]+?)\s*\/>/g, (_match, attrs: string) =>
      renderModuleBadgeHtml(attrs, options.repoRoot),
    );
    if (transformed.includes('<AgGridVersion')) {
      const version = readAgGridVersion(options.repoRoot);
      transformed = transformed.replace(
        /<AgGridVersion\s*\/>/g,
        `<strong>${escapeHtml(version)}</strong>`,
      );
    }
    transformed = rewriteRelativeImages(transformed, options);
    transformed = rewriteLinksInLine(transformed, options);
    output.push(transformed);
  }

  return output.join('\n');
};
