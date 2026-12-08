import { mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { createNamespaceRouteMaps, normalizeRoute, rewriteNamespaceHref } from './namespace-links';

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe('normalizeRoute', () => {
  it('normalizes entry IDs and markdown/html paths to trailing-slash routes', () => {
    expect(normalizeRoute('')).toBe('/');
    expect(normalizeRoute('README.md')).toBe('/');
    expect(normalizeRoute('guide/README.md')).toBe('/guide/');
    expect(normalizeRoute('guide/testing.md')).toBe('/guide/testing/');
    expect(normalizeRoute('/guide/testing.html')).toBe('/guide/testing/');
    expect(normalizeRoute('cookbooks/index.md')).toBe('/cookbooks/');
  });
});

describe('rewriteNamespaceHref', () => {
  const routeMaps = createNamespaceRouteMaps(
    [
      { id: 'modules/http', source: 'packages/modules/http/README.md' },
      { id: 'modules/http/docs/testing', source: 'packages/modules/http/docs/testing.md' },
      { id: 'cookbooks/react-app-basic', source: 'cookbooks/app-react-basic/README.md' },
    ],
    [{ route: '/guide/app/' }],
  );

  it('resolves repo-relative links inside included package READMEs', () => {
    expect(
      rewriteNamespaceHref('./docs/testing.md#mocking', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/modules/http/',
        sourceRepoPath: 'packages/modules/http/README.md',
      }),
    ).toBe('/fusion-framework/modules/http/docs/testing/#mocking');
  });

  it('resolves explicit packages/ and cookbooks/ namespace links', () => {
    expect(
      rewriteNamespaceHref(
        '/fusion-framework/packages/modules/http/docs/testing.html#setup',
        routeMaps,
        {
          base: '/fusion-framework/',
          currentRoute: '/guide/app/',
        },
      ),
    ).toBe('/fusion-framework/modules/http/docs/testing/#setup');

    expect(
      rewriteNamespaceHref('../../../cookbooks/app-react-basic/README.md', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/guide/app/',
      }),
    ).toBe('/fusion-framework/cookbooks/react-app-basic/');
  });

  it('resolves relative and absolute site links to known public routes', () => {
    expect(
      rewriteNamespaceHref('../../cookbooks/react-app-basic.md', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/guide/app/',
      }),
    ).toBe('/fusion-framework/cookbooks/react-app-basic/');

    expect(
      rewriteNamespaceHref('/modules/http/', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/guide/app/',
      }),
    ).toBe('/fusion-framework/modules/http/');
  });

  it('preserves external, protocol-relative, fragment, and unmapped links', () => {
    const external =
      'https://github.com/equinor/fusion-framework/blob/main/packages/modules/http/README.md';
    expect(
      rewriteNamespaceHref(external, routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/guide/app/',
      }),
    ).toBe(external);

    expect(
      rewriteNamespaceHref('#overview', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/guide/app/',
      }),
    ).toBe('#overview');

    expect(
      rewriteNamespaceHref('./docs/does-not-exist.md', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/modules/http/',
        sourceRepoPath: 'packages/modules/http/README.md',
      }),
    ).toBe('./docs/does-not-exist.md');
  });

  it('falls back to the current route when linking to an existing aggregate directory without a README', () => {
    const repoRoot = mkdtempSync(path.join(tmpdir(), 'fusion-ns-links-'));
    tempDirs.push(repoRoot);
    mkdirSync(path.join(repoRoot, 'packages/modules/http/docs'), { recursive: true });

    expect(
      rewriteNamespaceHref('docs/', routeMaps, {
        base: '/fusion-framework/',
        currentRoute: '/modules/http/',
        sourceRepoPath: 'packages/modules/http/README.md',
        repoRoot,
      }),
    ).toBe('/fusion-framework/modules/http/');
  });
});
