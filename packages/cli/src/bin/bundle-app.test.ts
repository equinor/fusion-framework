import { mkdir, mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AppManifest } from '@equinor/fusion-framework-module-app';
import AdmZip from 'adm-zip';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildApplication } from './build-application.js';
import { bundleApp } from './bundle-app.js';

vi.mock('./build-application.js', () => ({ buildApplication: vi.fn() }));

let root: string;
let archivePath: string;

function stubBuild(routes: unknown, files?: string[]): AppManifest {
  const build = { version: '1.0.0', entryPoint: 'dist/index.js', routesUrl: '/api/routes' };
  // Simulate untyped manifest input carrying an old upload pointer.
  Object.assign(build, { routes: 'stale.json' });
  const manifest: AppManifest = {
    appKey: 'app',
    displayName: 'Example',
    description: '',
    type: 'standalone',
    build,
    ...(routes === undefined ? {} : { routes: routes as AppManifest['routes'] }),
  };
  vi.mocked(buildApplication).mockResolvedValue({
    pkg: {
      path: join(root, 'package.json'),
      packageJson: { name: 'app', ...(files && { files }) },
    },
    manifest,
    outDir: 'dist',
  });
  return manifest;
}

describe('bundleApp route metadata', () => {
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'fusion-cli-bundle-'));
    archivePath = join(root, 'bundle.zip');
    await mkdir(join(root, 'dist'));
    await writeFile(join(root, 'dist', 'index.js'), 'export {};');
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('writes the exact sidecar and manifest pointer without changing the resolved manifest', async () => {
    const routes = [
      ['', 'a < b; < script>; Data: per project'],
      [
        '/:project-id/members/*',
        'Team 🚀',
        { params: { 'project-id': 'Project ID' }, search: { $contextId: 'Context' }, future: 1 },
        ['extra metadata'],
      ],
    ];
    const manifest = stubBuild(routes);

    const result = await bundleApp({ archive: archivePath });
    const archive = new AdmZip(archivePath);

    // Reading by name alone could miss duplicate ZIP entries.
    const sidecars = archive.getEntries().filter(({ entryName }) => entryName === 'routes.json');
    expect(sidecars).toHaveLength(1);
    expect(archive.readAsText('routes.json')).toBe(JSON.stringify({ schemaVersion: 1, routes }));
    expect(JSON.parse(archive.readAsText('app-manifest.json'))).toEqual({
      version: '1.0.0',
      entryPoint: 'dist/index.js',
      routes: 'routes.json',
    });
    expect(archive.readAsText('dist/index.js')).toBe('export {};');
    expect(result.manifest).toBe(manifest);
    expect(manifest.build).toHaveProperty('routes', 'stale.json');
  });

  it.each([{ routes: undefined }, { routes: null }, { routes: [] }])(
    'omits the sidecar and pointer for $routes',
    async ({ routes }) => {
      stubBuild(routes);
      const { archive } = await bundleApp({});

      expect(archive.getEntry('routes.json')).toBeNull();
      expect(JSON.parse(archive.readAsText('app-manifest.json'))).toEqual({
        version: '1.0.0',
        entryPoint: 'dist/index.js',
      });
    },
  );

  it.each([
    ['routes.json', [['/', 'Home']]],
    ['./dist/../routes.json', null],
    ['app-manifest.json', [['/', 'Home']]],
  ])('rejects a packaged file at the reserved path %s', async (file, routes) => {
    await writeFile(join(root, file), '{}');
    stubBuild(routes, [file]);

    await expect(bundleApp({ archive: archivePath })).rejects.toThrow('reserved for generated');
    await expect(stat(archivePath)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it.each([
    { entry: ['//external', 'Home'], location: 'routes[1].path' },
    { entry: ['demo:foo', 'Home'], location: 'routes[1].path' },
    { entry: ['bad/../path', 'Home'], location: 'routes[1].path' },
    { entry: ['/path\n', 'Home'], location: 'routes[1].path' },
    { entry: ['/', '<b>Home</b>'], location: 'routes[1].description' },
    { entry: ['/', 'Home\t'], location: 'routes[1].description' },
    { entry: ['/', 'Home\u202E'], location: 'routes[1].description' },
    { entry: ['/', '\uD800'], location: 'routes[1].description' },
    { entry: ['/', 'Home', null], location: 'routes[1][2]' },
    {
      entry: ['/', 'Home', { params: { 'bad.key': 'ID' } }],
      location: 'routes[1].params["bad.key"]',
    },
    {
      entry: ['/', 'Home', { search: { $contextId: 'Data: text/plain' } }],
      location: 'routes[1].search.$contextId',
    },
    {
      entry: ['/', 'Home', { future: { link: 'java\u00A0script:' } }],
      location: 'routes[1].future.link',
    },
    {
      entry: { toJSON: () => ['/', 42] },
      location: 'routes[1].description',
    },
  ])('rejects invalid $location before writing an archive', async ({ entry, location }) => {
    stubBuild([['/', 'Home'], entry]);
    await expect(bundleApp({ archive: archivePath })).rejects.toThrow(location);
    await expect(stat(archivePath)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('counts UTF-8 bytes and accepts exactly 1 MiB', async () => {
    const overhead = Buffer.byteLength(JSON.stringify({ schemaVersion: 1, routes: [['/', '']] }));
    const text = 'é'.repeat((1_048_576 - overhead) >> 1) + 'a'.repeat((1_048_576 - overhead) % 2);

    stubBuild([['/', text]]);
    const { archive } = await bundleApp({});
    expect(archive.readFile('routes.json')).toHaveLength(1_048_576);

    stubBuild([['/', `${text}a`]]);
    await expect(bundleApp({ archive: archivePath })).rejects.toThrow('1048577 bytes exceeds');
    await expect(stat(archivePath)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('enforces the JSON depth limit even inside future route fields', async () => {
    const nest = (depth: number): unknown => (depth > 0 ? [nest(depth - 1)] : 'text');
    stubBuild([['/', 'Home', { future: nest(28) }]]);
    await expect(bundleApp({})).resolves.toHaveProperty('archive');

    stubBuild([['/', 'Home', { future: nest(29) }]]);
    await expect(bundleApp({ archive: archivePath })).rejects.toThrow('exceeds 32 levels');
    await expect(stat(archivePath)).rejects.toMatchObject({ code: 'ENOENT' });
  });
});
