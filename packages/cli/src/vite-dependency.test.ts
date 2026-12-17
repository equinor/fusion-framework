import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import semver from 'semver';
import { describe, expect, it } from 'vitest';

interface PackageManifest {
  dependencies?: Record<string, string>;
}

interface ResolvedPackageManifest {
  version: string;
}

/**
 * Reads the CLI package manifest from disk so the test checks the same metadata that npm publishes.
 * @returns Parsed `packages/cli/package.json` manifest.
 */
function readCliManifest(): PackageManifest {
  const manifestUrl = new URL('../package.json', import.meta.url);
  return JSON.parse(readFileSync(manifestUrl, 'utf8')) as PackageManifest;
}

/**
 * Resolves the installed `vite` package version from the CLI package context.
 * @returns Installed Vite semantic version string.
 */
function readResolvedViteVersion(): string {
  const require = createRequire(import.meta.url);
  const viteManifest = require('vite/package.json') as ResolvedPackageManifest;
  return viteManifest.version;
}

describe('@equinor/fusion-framework-cli vite dependency floor (CVE-2026-140097 / GHSA-p4f5-76q4-ffq7)', () => {
  const viteRange = readCliManifest().dependencies?.vite;

  it('declares a valid semver range for vite in dependencies', () => {
    expect(viteRange).toBeTypeOf('string');
    expect(semver.validRange(viteRange)).not.toBeNull();
  });

  // CVE-2026-140097 / GHSA-p4f5-76q4-ffq7 affects Vite 8.0.0–8.1.6, 8.2.0–8.2.4, and 8.3.0–8.3.6.
  it.each(['7.3.8', '8.0.0', '8.1.6', '8.2.4', '8.3.0', '8.3.6', '9.0.0'])(
    'rejects vulnerable or unsupported vite version %s',
    (version) => {
      expect(semver.satisfies(version, viteRange ?? '')).toBe(false);
    },
  );

  it.each(['8.3.7', '8.3.8', '8.4.0', '8.4.4'])('accepts patched Vite 8 version %s', (version) => {
    expect(semver.satisfies(version, viteRange ?? '')).toBe(true);
  });

  it('resolves a non-vulnerable vite version in the workspace', () => {
    const resolvedVersion = readResolvedViteVersion();
    expect(semver.valid(resolvedVersion)).not.toBeNull();
    expect(semver.satisfies(resolvedVersion, viteRange ?? '')).toBe(true);
    expect(semver.gte(resolvedVersion, '8.3.7')).toBe(true);
  });
});
