# @equinor/fusion-framework-cli-plugin-ai-index

`@equinor/fusion-framework-cli-plugin-ai-index` adds document indexing,
embedding, search, and Azure AI Search index management under `ffc ai index`.
It processes Markdown, MDX, TypeScript, and TSX source using the Fusion AI
service and supports Git-diff workflows for incremental updates.

## Indexing pipeline

```mermaid
flowchart LR
  Files["Markdown and TypeScript files"] --> Collect["Patterns or Git diff"]
  Collect --> Parse["Chunk and attach metadata"]
  Parse --> Embed["Fusion AI embedding model"]
  Embed --> Store["AI Search index"]
  Store --> Query["Search or remove documents"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-cli \
  @equinor/fusion-framework-cli-plugin-ai-index
```

Register the plugin in `fusion-cli.config.ts`:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-ai-index'],
}));
```

## Add and search documents

```sh
pnpm exec ffc ai index add --dry-run
pnpm exec ffc ai index add --diff --base-ref origin/main
pnpm exec ffc ai index search 'configure service discovery' --limit 5 --json
pnpm exec ffc ai index remove --dry-run src/old-module.ts
```

The default add patterns are `**/*.ts`, `**/*.md`, and `**/*.mdx`. A
`fusion-ai.config.ts` file can provide patterns, metadata processing,
embedding chunk sizes, and the index name/model. Use `rawPatterns` for files
that should bypass chunking.

> [!TIP]
> **For newcomers:** begin with `ffc ai index add --dry-run` to inspect which
> files the current config will process.

## Commands

| Command | Purpose |
| --- | --- |
| `ffc ai index add [patterns...]` | Add documents, with `--diff`, `--dry-run`, and `--clean` options |
| `ffc ai index search <query>` | Search with `--limit`, `--search-type`, `--filter`, `--json`, and `--raw` |
| `ffc ai index remove [source-paths...]` | Remove by source paths or `--filter`; `--dry-run` previews |
| `ffc ai index embed <text>` | Generate and preview one embedding vector |
| `ffc ai index create` | Create or update an index from configured schema |
| `ffc ai index delete` | Permanently delete an index; prompts unless `--yes` is passed |

`--clean` removes all existing documents before reindexing. Use it only when
you intend to replace the index contents. `remove` refuses an unbounded
deletion; provide source paths or an OData filter.

## Configuration and exports

```ts
import {
  configureFusionAI,
  type FusionAIConfigWithIndex,
} from '@equinor/fusion-framework-cli-plugin-ai-index';

export default configureFusionAI((): FusionAIConfigWithIndex => ({
  index: {
    name: 'framework-docs',
    model: 'text-embedding-3-large',
    patterns: ['packages/**/*.ts', 'packages/**/*.md'],
    rawPatterns: ['packages/**/README.md'],
    ignore: ['**/dist/**', '**/node_modules/**'],
    embedding: { chunkSize: 2000, chunkOverlap: 300 },
  },
}));
```

The root entry point exports `registerAiPlugin`, `configureFusionAI`,
`FusionAIConfig`, `FusionAIConfigWithIndex`, `IndexConfig`,
`defineIndexSchema`, and `IndexSchemaConfig`. Internal utilities are not
exported as package subpaths.

> [!NOTE]
> **For experts:** `index.schema` can promote frequently filtered metadata to
> top-level search fields. Use `defineIndexSchema` when direct OData filtering
> is preferable to the generic metadata attributes collection.

## FAQ

### Which files are indexed by default?

TypeScript, Markdown, and MDX files matched by the default patterns. Use
`fusion-ai.config.ts` to change patterns or mark raw files.

### Does `--diff` require explicit file patterns?

No. It selects changed files against `--base-ref`; the default base is
`HEAD~1`.

### Can I filter search results?

Yes. Pass an OData expression to `--filter`; `--search-type` selects
`similarity` (default) or `mmr`.

### How do I prevent accidental index deletion?

`ffc ai index delete` prompts for the exact index name. Avoid `--yes` except
in a controlled automation workflow.

## Further reading

- [Indexing and search reference](./docs/indexing-and-search.md)
- [Shared AI options and authentication](../ai-base/docs/options-and-bootstrap.md)
- [CLI AI command guide](../../cli/docs/ai-commands.md)
