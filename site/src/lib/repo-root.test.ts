import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { resolveRepoRoot } from './repo-root';

const tempDirs: string[] = [];

const createTempDir = (): string => {
  const dir = mkdtempSync(path.join(tmpdir(), 'fusion-repo-root-'));
  tempDirs.push(dir);
  return dir;
};

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe('resolveRepoRoot', () => {
  it('resolves the workspace root from a deeply nested bundled chunk directory', () => {
    const fakeRepo = createTempDir();
    writeFileSync(path.join(fakeRepo, 'pnpm-workspace.yaml'), 'packages:\n  - packages/*\n');
    mkdirSync(path.join(fakeRepo, 'packages'), { recursive: true });
    const nestedChunkDir = path.join(fakeRepo, 'site/dist/prerender/chunks/pages');
    mkdirSync(nestedChunkDir, { recursive: true });

    expect(resolveRepoRoot(nestedChunkDir)).toBe(fakeRepo);
  });

  it('resolves the actual Fusion Framework repository root by default', () => {
    const root = resolveRepoRoot();
    expect(path.basename(root)).toBeTruthy();
    expect(resolveRepoRoot(path.join(root, 'site/src/pages'))).toBe(root);
  });

  it('throws a contextual error when no workspace root exists above startDir', () => {
    const emptyDir = createTempDir();
    expect(() => resolveRepoRoot(emptyDir)).toThrow(
      /Could not resolve Fusion Framework repository root/,
    );
  });
});
