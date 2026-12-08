import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { preprocessMarkdown, renderModuleBadgeHtml } from './markdown-preprocess';
import { createNamespaceRouteMaps } from './namespace-links';

const tempDirs: string[] = [];

const createTempRepo = (): string => {
  const dir = mkdtempSync(path.join(tmpdir(), 'fusion-preprocess-'));
  tempDirs.push(dir);
  return dir;
};

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe('renderModuleBadgeHtml', () => {
  it('renders a native package badge reading real name and version from package.json', () => {
    const repoRoot = createTempRepo();
    mkdirSync(path.join(repoRoot, 'packages/modules/http'), { recursive: true });
    writeFileSync(
      path.join(repoRoot, 'packages/modules/http/package.json'),
      JSON.stringify({ name: '@equinor/fusion-framework-module-http', version: '11.2.1' }),
    );
    const html = renderModuleBadgeHtml('module="modules/http"', repoRoot);
    expect(html).toContain(
      'href="https://www.npmjs.com/package/@equinor/fusion-framework-module-http"',
    );
    expect(html).toContain('@equinor/fusion-framework-module-http');
    expect(html).toContain('v11.2.1');
    expect(html).not.toContain('shields.io');
  });

  it('respects explicit package attribute overrides', () => {
    const html = renderModuleBadgeHtml(
      'module="modules/context" package="@equinor/fusion-framework-module-context"',
    );
    expect(html).toContain(
      'href="https://www.npmjs.com/package/@equinor/fusion-framework-module-context"',
    );
    expect(html).toContain('@equinor/fusion-framework-module-context');
  });
});

describe('preprocessMarkdown', () => {
  const routeMaps = createNamespaceRouteMaps([
    { id: 'modules/http', source: 'packages/modules/http/README.md' },
    { id: 'modules/http/docs/testing', source: 'packages/modules/http/docs/testing.md' },
  ]);

  it('transforms callouts, GitHub alerts, code-tabs, and mermaid blocks while leaving code fences untouched', () => {
    const repoRoot = createTempRepo();
    const input = [
      '::: tip Pro tip',
      'Check [testing](./docs/testing.md).',
      ':::',
      '',
      '> [!WARNING]',
      '> Watch out.',
      '',
      '::: code-tabs#pkg',
      '@tab npm',
      '```sh',
      'npm i foo',
      '```',
      '@tab:active pnpm',
      '```sh',
      'pnpm add foo',
      '```',
      ':::',
      '',
      '```mermaid',
      'graph TD; A-->B;',
      '```',
      '',
      '```md',
      '::: tip Inside fence should not transform',
      ':::',
      '```',
    ].join('\n');

    const result = preprocessMarkdown(input, {
      repoRoot,
      base: '/fusion-framework/',
      currentRoute: '/modules/http/',
      currentFilePath: path.join(repoRoot, 'packages/modules/http/README.md'),
      sourceRepoPath: 'packages/modules/http/README.md',
      routeMaps,
    });

    expect(result).toContain('<aside class="callout callout-tip">');
    expect(result).toContain('<span>Pro tip</span></p>');
    expect(result).toContain('(/fusion-framework/modules/http/docs/testing/)');
    expect(result).toContain('<aside class="callout callout-warning">');
    expect(result).toContain('data-tab-group="pkg"');
    expect(result).toContain('class="code-tab-btn is-active"');
    expect(result).toContain('<pre class="mermaid">graph TD; A--&gt;B;</pre>');
    expect(result).toContain('::: tip Inside fence should not transform');
  });

  it('promotes newcomer/expert GitHub alerts into stacked audience callouts and strips redundant prefixes', () => {
    const repoRoot = createTempRepo();
    const input = [
      '> [!TIP]',
      '> **For newcomers:** Start with a single plugin.',
      '',
      '> [!NOTE]',
      '> **For experts:** Plugin order controls override precedence.',
    ].join('\n');

    const result = preprocessMarkdown(input, {
      repoRoot,
      base: '/fusion-framework/',
      currentRoute: '/modules/feature-flag/module/',
      currentFilePath: path.join(repoRoot, 'packages/modules/feature-flag/README.md'),
      sourceRepoPath: 'packages/modules/feature-flag/README.md',
      routeMaps,
    });

    expect(result).not.toContain('callout-pair');
    expect(result).toContain('<aside class="callout callout-newcomer">');
    expect(result).toContain('<span>For newcomers</span></p>');
    expect(result).toContain('Start with a single plugin.');
    expect(result).not.toContain('**For newcomers:**');
    expect(result).toContain('<aside class="callout callout-expert">');
    expect(result).toContain('<span>For experts</span></p>');
    expect(result).toContain('Plugin order controls override precedence.');
    expect(result).not.toContain('**For experts:**');
  });

  it('expands @[code] imports and <AgGridVersion /> from repository files', () => {
    const repoRoot = createTempRepo();
    mkdirSync(path.join(repoRoot, 'packages/modules/ag-grid'), { recursive: true });
    writeFileSync(
      path.join(repoRoot, 'packages/modules/ag-grid/package.json'),
      JSON.stringify({ devDependencies: { 'ag-grid-enterprise': '^33.2.1' } }),
    );
    mkdirSync(path.join(repoRoot, 'cookbooks/demo/src'), { recursive: true });
    writeFileSync(path.join(repoRoot, 'cookbooks/demo/src/app.ts'), 'export const x = 1;\n');

    const result = preprocessMarkdown(
      'Version: <AgGridVersion />\n\n@[code](@cookbooks/demo/src/app.ts)\n',
      {
        repoRoot,
        base: '/',
        currentRoute: '/guide/ag-grid/',
        currentFilePath: path.join(repoRoot, 'site/src/content/docs/guide/ag-grid.md'),
        routeMaps,
      },
    );

    expect(result).toContain('Version: <strong>33.2.1</strong>');
    expect(result).toContain('```ts\nexport const x = 1;\n```');
  });

  it('does not expand @include directives inside fenced code blocks', () => {
    const repoRoot = createTempRepo();
    const result = preprocessMarkdown('```md\n<!-- @include: @repo/does-not-exist.md -->\n```\n', {
      repoRoot,
      base: '/',
      currentRoute: '/contributing/documentation/',
      currentFilePath: path.join(repoRoot, 'contributing/documentation.md'),
      routeMaps,
    });

    expect(result).toContain('<!-- @include: @repo/does-not-exist.md -->');
    expect(result).not.toContain('Missing include');
  });
});
