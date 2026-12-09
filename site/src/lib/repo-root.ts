import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Walks upward from a starting directory until it finds a directory containing
 * both `pnpm-workspace.yaml` and `packages/`.
 *
 * @param startDir - Directory to begin searching upward from.
 * @returns Absolute path to the repository root, or `undefined` if not found.
 */
const findWorkspaceRootUpward = (startDir: string): string | undefined => {
  let current = path.resolve(startDir);
  // Walk upward until reaching the filesystem root (where dirname(dir) === dir).
  while (true) {
    if (
      existsSync(path.join(current, 'pnpm-workspace.yaml')) &&
      existsSync(path.join(current, 'packages'))
    ) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return undefined;
    }
    current = parent;
  }
};

/**
 * Resolves the Fusion Framework repository root reliably across Astro dev,
 * bundled Astro production builds, and Vitest runs.
 *
 * Astro bundles `.astro` pages and layouts into chunks at a different directory
 * depth than `site/src/`, so fixed relative offsets from `import.meta.url` break
 * during `astro build`. Walking upward to the workspace markers works regardless
 * of bundle depth.
 *
 * @param startDir - Optional directory to search upward from (primarily for tests).
 *   When omitted, searches from `process.cwd()` first and falls back to the module
 *   directory of `import.meta.url`.
 * @returns Absolute path to the repository root directory.
 * @throws {Error} When no ancestor directory contains `pnpm-workspace.yaml` and `packages/`.
 */
export const resolveRepoRoot = (startDir?: string): string => {
  const candidates = startDir
    ? [startDir]
    : [process.cwd(), path.dirname(fileURLToPath(import.meta.url))];

  for (const candidate of candidates) {
    const found = findWorkspaceRootUpward(candidate);
    if (found) {
      return found;
    }
  }

  throw new Error(
    `Could not resolve Fusion Framework repository root (expected pnpm-workspace.yaml and packages/) from: ${candidates.join(', ')}`,
  );
};
