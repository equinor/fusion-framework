import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { createDocsLoader } from './lib/docs-loader';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const localDocsDir = path.resolve(__dirname, 'content/docs');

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
