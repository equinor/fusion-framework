import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import { describe, expect, it } from 'vitest';

interface PackageManifest {
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
}

interface ResolvedPackageManifest {
  version: string;
}

type SemverTuple = readonly [major: number, minor: number, patch: number];

/**
 * Parses a numeric `major.minor.patch` semantic version string into comparable integer parts.
 * @param version - Semantic version string (optional prerelease/build metadata is ignored).
 * @returns Tuple of `[major, minor, patch]`.
 */
function parseVersion(version: string): SemverTuple {
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version.trim());
  if (!match) {
    throw new Error(`Invalid semantic version: ${version}`);
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/**
 * Compares two parsed semantic versions.
 * @param left - First version tuple.
 * @param right - Second version tuple.
 * @returns Negative if `left < right`, zero if equal, positive if `left > right`.
 */
function compareVersions(left: SemverTuple, right: SemverTuple): number {
  for (let index = 0; index < 3; index += 1) {
    if (left[index] !== right[index]) {
      return left[index] - right[index];
    }
  }
  return 0;
}

/**
 * Evaluates whether a version satisfies a caret-union semver range (such as `^7.3.8 || ^8.3.7`).
 * @param version - Candidate semantic version string.
 * @param range - Caret or `||`-separated caret range expression from `package.json`.
 * @returns True when the candidate version matches at least one caret comparator.
 */
function satisfiesCaretUnion(version: string, range: string): boolean {
  const candidate = parseVersion(version);
  // Each comparator in the union allows the same major version at or above its minimum floor.
  return range.split('||').some((part) => {
    const trimmed = part.trim();
    if (!trimmed.startsWith('^')) {
      throw new Error(`Unsupported range comparator: ${trimmed}`);
    }
    const floor = parseVersion(trimmed.slice(1));
    return candidate[0] === floor[0] && compareVersions(candidate, floor) >= 0;
  });
}

/**
 * Reads the dev-server package manifest from disk so the test verifies published metadata.
 * @returns Parsed `packages/dev-server/package.json` manifest.
 */
function readDevServerManifest(): PackageManifest {
  const manifestUrl = new URL('../package.json', import.meta.url);
  return JSON.parse(readFileSync(manifestUrl, 'utf8')) as PackageManifest;
}

/**
 * Resolves the installed `vite` package version from the dev-server package context.
 * @returns Installed Vite semantic version string.
 */
function readResolvedViteVersion(): string {
  const require = createRequire(import.meta.url);
  const viteManifest = require('vite/package.json') as ResolvedPackageManifest;
  return viteManifest.version;
}

describe('@equinor/fusion-framework-dev-server vite dependency floors (CVE-2026-140097 / GHSA-p4f5-76q4-ffq7)', () => {
  const manifest = readDevServerManifest();
  const peerViteRange = manifest.peerDependencies?.vite ?? '';
  const devViteRange = manifest.devDependencies?.vite ?? '';

  it('declares patched Vite 7 and Vite 8 floors in peerDependencies and devDependencies', () => {
    expect(peerViteRange).toBe('^7.3.8 || ^8.3.7');
    expect(devViteRange).toBe('^8.3.7');
  });

  // CVE-2026-140097 / GHSA-p4f5-76q4-ffq7 affects Vite <7.3.8 and Vite 8.0.0–8.3.6.
  it.each(['6.4.6', '7.0.0', '7.3.7', '8.0.0', '8.1.6', '8.2.4', '8.3.0', '8.3.6', '9.0.0'])(
    'rejects vulnerable or unsupported vite peer version %s',
    (version) => {
      expect(satisfiesCaretUnion(version, peerViteRange)).toBe(false);
    },
  );

  it.each(['7.3.8', '7.4.0', '8.3.7', '8.3.8', '8.4.4'])(
    'accepts patched vite peer version %s',
    (version) => {
      expect(satisfiesCaretUnion(version, peerViteRange)).toBe(true);
    },
  );

  it('resolves a non-vulnerable vite version in the workspace', () => {
    const resolvedVersion = readResolvedViteVersion();
    expect(satisfiesCaretUnion(resolvedVersion, peerViteRange)).toBe(true);
    expect(satisfiesCaretUnion(resolvedVersion, devViteRange)).toBe(true);
    expect(
      compareVersions(parseVersion(resolvedVersion), parseVersion('8.3.7')),
    ).toBeGreaterThanOrEqual(0);
  });
});
