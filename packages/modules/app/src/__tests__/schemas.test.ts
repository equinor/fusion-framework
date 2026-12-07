import { describe, expect, it } from 'vitest';
import { ApiApplicationBuildSchema } from '../schemas.js';

const build = { version: '1.0.0', entryPoint: 'index.js' };
const routesUrl = '/apps/example/builds/1.0.0/routes';

describe('Apps API build route metadata', () => {
  it('preserves the URL without requiring the expanded payload', () => {
    const parsed = ApiApplicationBuildSchema.parse({ ...build, routesUrl });
    expect(parsed.routesUrl).toBe(routesUrl);
    expect(parsed).not.toHaveProperty('routes');
  });

  it('preserves the expanded route payload and valid extensions', () => {
    const routes = {
      schemaVersion: 1,
      routes: [
        ['/', 'Home'],
        ['/:id', 'Item', { params: { id: 'Item ID' }, future: true }, 'extension'],
      ],
      future: 42,
    };

    expect(ApiApplicationBuildSchema.parse({ ...build, routesUrl, routes })).toMatchObject({
      routesUrl,
      routes,
    });
  });

  it('accepts legacy builds and null route fields, but not an upload pointer', () => {
    expect(ApiApplicationBuildSchema.parse(build)).not.toHaveProperty('routesUrl');
    expect(
      ApiApplicationBuildSchema.parse({ ...build, routes: null, routesUrl: null }),
    ).toMatchObject({ routes: null, routesUrl: null });
    expect(ApiApplicationBuildSchema.safeParse({ ...build, routes: 'routes.json' }).success).toBe(
      false,
    );
  });
});
