# Index, search, and remove documents

`@equinor/fusion-framework-cli-plugin-ai-index` extends `ffc ai index` with
document ingestion and Azure AI Search index management through the Fusion AI
service. The command can process Markdown, MDX, TypeScript, and TSX files,
generate embeddings, and attach package or Git metadata.

## Configure the index

Create `fusion-ai.config.ts` at the project root. `index.name` and `index.model`
provide defaults for commands that need an index or embedding deployment.

```ts
import {
  configureFusionAI,
  type FusionAIConfigWithIndex,
} from '@equinor/fusion-framework-cli-plugin-ai-index';

export default configureFusionAI((): FusionAIConfigWithIndex => ({
  index: {
    name: 'framework-docs',
    model: 'text-embedding-3-large',
    patterns: ['packages/**/src/**/*.ts', 'packages/**/*.md'],
    rawPatterns: ['packages/**/README.md'],
    ignore: ['**/dist/**', '**/node_modules/**'],
    metadata: { resolvePackage: true, resolveGit: true },
    embedding: { chunkSize: 2000, chunkOverlap: 300 },
  },
}));
```

The built-in add-command patterns are `**/*.ts`, `**/*.md`, and `**/*.mdx`.
`rawPatterns` bypass chunking, while `ignore` excludes matching files when
patterns are supplied. Git metadata resolution defaults to enabled.

## Command overview

| Command | Purpose |
| --- | --- |
| `ffc ai index add [patterns...]` | Chunk, embed, and add matching files |
| `ffc ai index search <query>` | Retrieve matching documents |
| `ffc ai index remove [source-paths...]` | Delete chunks by source path or OData filter |
| `ffc ai index embed <text>` | Check embedding generation and print a vector preview |
| `ffc ai index create` | Create or update an index from `index.schema` |
| `ffc ai index delete` | Permanently delete an index and its documents |

All commands inherit shared AI options such as `--env`, `--token`,
`--tenant-id`, `--client-id`, and `-d, --debug`. `--config <config>` defaults
to `fusion-ai.config` on commands that load index configuration.

## Add documents

```sh
pnpm exec ffc ai index add --dry-run
pnpm exec ffc ai index add --diff --base-ref origin/main
pnpm exec ffc ai index add 'packages/**/*.ts' 'packages/**/*.md'
```

> [!TIP]
> **For newcomers:** Start with `pnpm exec ffc ai index add --dry-run` to preview file processing
> before writing documents to the configured index.

`--dry-run` previews processing without writing. `--diff` selects files changed
since `--base-ref` (default `HEAD~1`). `--clean` deletes all existing
documents before indexing, so use it only when a complete replacement is
intended. The first explicit `--index-name` and `--embed-model` values override
configuration; otherwise `index.name` and `index.model` are used.

## Search and removal

`search` accepts `--limit <number>` (default `10`), `--search-type similarity`
(default) or `mmr`, `--filter <expression>` for an OData filter, `--json`,
`--raw`, and `--verbose`.

```sh
pnpm exec ffc ai index search 'configure service discovery' --limit 5 --json
pnpm exec ffc ai index search 'context hooks' --search-type mmr
pnpm exec ffc ai index remove --dry-run src/old-module.ts
```

`remove` requires at least one source path or `--filter`; it refuses an
unbounded deletion. When both are given, source paths take precedence over the
raw filter. `--dry-run` prints the deletion target without contacting the
service.

> [!CAUTION]
> `delete` permanently removes the entire configured index and its documents. It prompts for the
> exact index name unless `--yes` is passed; use `--yes` only in automation that targets the
> intended index.

## Public exports

The package exports from its root entry point only:

| Export | Purpose |
| --- | --- |
| `registerAiPlugin` (default and named) | Register the `ai index` command |
| `configureFusionAI`, `FusionAIConfig` | Define typed Fusion AI configuration |
| `FusionAIConfigWithIndex`, `IndexConfig` | Add index-specific configuration |
| `defineIndexSchema`, `IndexSchemaConfig` | Define promoted Azure AI Search fields |

Utilities used internally by the plugin are not package subpath exports.

## Further reading

- [Shared AI options and authentication](../../ai-base/docs/options-and-bootstrap.md)
- [Fusion CLI AI command guide](../../../cli/docs/ai-commands.md)
