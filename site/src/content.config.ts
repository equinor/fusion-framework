import path from 'node:path';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { createDocsLoader } from './lib/docs-loader';
import { resolveRepoRoot } from './lib/repo-root';

const repoRoot = resolveRepoRoot();
const localDocsDir = path.join(repoRoot, 'site/src/content/docs');

const docs = defineCollection({
  loader: createDocsLoader({ repoRoot, localDocsDir }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    route: z.string(),
    sourceRepoPath: z.string(),
    searchText: z.string().default(''),
  }),
});

export const collections = { docs };
