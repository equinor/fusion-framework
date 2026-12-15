# Fusion CLI AI commands

The optional Fusion CLI AI plugins add commands for interactive model chat and
document indexing. They resolve the Fusion `ai` service through service
discovery and use the shared options and framework bootstrap from
`@equinor/fusion-framework-cli-plugin-ai-base`.

> [!IMPORTANT]
> These commands require access to the Fusion AI service. The `ai-chat`
> package is marked as work in progress; confirm service access and expected
> behavior before relying on it in production automation.

## Install and register plugins

Install the CLI and the plugin packages needed by the workspace:

```sh
pnpm add -D @equinor/fusion-framework-cli \
  @equinor/fusion-framework-cli-plugin-ai-chat \
  @equinor/fusion-framework-cli-plugin-ai-index
```

Register the plugins in `fusion-cli.config.ts`:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: [
    '@equinor/fusion-framework-cli-plugin-ai-chat',
    '@equinor/fusion-framework-cli-plugin-ai-index',
  ],
}));
```

The commands use Azure Identity's `DefaultAzureCredential` unless an explicit
bearer token is supplied through `--token` or `FUSION_TOKEN`. They do not
automatically start the CLI's interactive MSAL login flow.

## Shared options

| Option | Environment variable | Default | Description |
| --- | --- | --- | --- |
| `--env <env>` | `FUSION_ENV` | `ci` | Fusion environment for service discovery |
| `--token <token>` | `FUSION_TOKEN` | Not set | Explicit bearer token |
| `--tenant-id <id>` | `FUSION_TENANT_ID` | Fusion tenant | Shared AI option |
| `--client-id <id>` | `FUSION_CLIENT_ID` | Fusion CLI client | Shared AI option |
| `-d, --debug` | `RUNNER_DEBUG` | `false` | Shared AI-plugin debug option |
| `--chat-model <name>` | `FUSION_AI_CHAT_MODEL` | `gpt-6-luna` | Added by `ai chat` |
| `--reasoning-effort <effort>` | `FUSION_AI_REASONING_EFFORT` | deployment default | Added by `ai chat`; `none`, `minimal`, `low`, `medium`, `high` or `xhigh` |
| `--embed-model <name>` | `FUSION_AI_EMBED_MODEL` | `text-embedding-3-large` | Added by embedding commands |
| `--index-name <name>` | `FUSION_AI_INDEX_NAME` | Not set | Added by index search/add/remove |

`--tenant-id` and `--client-id` are present in the shared Commander options.
The current AI framework bootstrap selects `DefaultAzureCredential` or a
static token and does not pass those two values into its authentication
configuration.

## `ffc ai chat`

The chat command sends user messages and retained conversation history to the
configured Fusion AI chat model and streams the answer to the terminal. It
does not query an AI Search index or perform Retrieval-Augmented Generation.

```sh
pnpm exec ffc ai chat
pnpm exec ffc ai chat --chat-model gpt-6-luna --history-limit 30
pnpm exec ffc ai chat --verbose
```

| Chat option | Default | Description |
| --- | --- | --- |
| `--history-limit <number>` | `20` | Maximum retained messages after compression |
| `--verbose` | `false` | Print initialization and chat diagnostics |

When history reaches 10 messages, the oldest 5 are summarized into one
assistant message. Type `clear` to clear the in-memory history; `Ctrl+C` exits.
The source also declares a chat `--debug` behavior that sets
`OPENAI_LOG=debug`, alongside the shared AI `--debug` option. Use `--verbose`
for predictable diagnostics and check `ffc ai chat --help` before scripting
debug behavior.

## `ffc ai index add`

The add command collects files, chunks Markdown/MDX or extracts TSDoc from
TypeScript/TSX, enriches metadata, generates embeddings, and writes documents
to the configured index.

```sh
pnpm exec ffc ai index add --dry-run
pnpm exec ffc ai index add --diff --base-ref origin/main
pnpm exec ffc ai index add 'packages/**/*.ts' 'packages/**/*.md'
```

> [!TIP]
> **For newcomers:** Start with `pnpm exec ffc ai index add --dry-run` to preview file processing
> before writing documents to the configured index.

| Add option | Default | Description |
| --- | --- | --- |
| `[glob-patterns...]` | Config patterns or `**/*.ts`, `**/*.md`, `**/*.mdx` | Files to process |
| `--config <config>` | `fusion-ai.config` | Configuration path |
| `--dry-run` | `false` | Preview without writing to the search index |
| `--diff` | `false` | Process changed files only |
| `--base-ref <ref>` | `HEAD~1` | Git reference for diff mode |
| `--clean` | `false` | Delete all existing documents before processing |
| `--embed-model <name>` | `text-embedding-3-large` | Embedding deployment, overridable by config |
| `--index-name <name>` | Required unless configured | Target index, overridable by config |

`--clean` is destructive to the existing document set; use it only when a
complete reindex is intended. `index.patterns`, `rawPatterns`, `ignore`,
`gitignore`, `metadata`, `embedding`, and `schema` are configured under
`index` in `fusion-ai.config.ts`.
The built-in patterns do not include `.tsx`; add that extension to
`index.patterns` or a positional glob when TSX files should be indexed.

## `ffc ai index search`

Search queries the configured index and prints matching document content and
metadata.

```sh
pnpm exec ffc ai index search 'configure service discovery' --limit 5
pnpm exec ffc ai index search 'authentication' --search-type mmr --json
```

| Search option | Default | Description |
| --- | --- | --- |
| `<query>` | Required | Search query string |
| `--config <config>` | `fusion-ai.config` | Configuration path |
| `--limit <number>` | `10` | Maximum result count |
| `--search-type <type>` | `similarity` | `similarity` or `mmr` |
| `--filter <expression>` | Not set | OData metadata filter |
| `--json` | `false` | Print each result as a structured object via `console.log`; not one JSON array |
| `--raw` | `false` | Preserve raw Azure Search metadata |
| `--verbose` | `false` | Print search diagnostics and extra metadata |

The `--filter` value uses Azure AI Search OData syntax. Source paths are stored
in `metadata/source`; custom attributes are stored as key/value entries under
`metadata/attributes`.

## `ffc ai index remove`

Remove accepts source paths, an OData filter, or both. It refuses to delete
without a target. If paths and `--filter` are both given, the paths take
precedence.

```sh
pnpm exec ffc ai index remove --dry-run src/old-module.ts
pnpm exec ffc ai index remove --filter "metadata/source eq 'src/old-module.ts'"
```

Options are `--config <config>` (default `fusion-ai.config`), `--dry-run`,
and `--filter <expression>`, plus the shared `--embed-model` and
`--index-name` values. `--dry-run` prints the target without deleting.

## Other index commands

| Command | Options and behavior |
| --- | --- |
| `ffc ai index embed <text>` | Uses `--embed-model` and prints vector dimensions and an initial value preview |
| `ffc ai index create` | Uses `--config` and `--dry-run`; requires `index.name` and `index.schema` in config |
| `ffc ai index delete` | Uses `--name`, `--config`, and `--yes`; prompts for the exact index name unless `--yes` is passed |

> [!CAUTION]
> `delete` permanently removes the index and its documents. It reads the name from `index.name`
> unless `--name` is supplied; confirm the target before using `--yes` in automation.

## CI/CD example

Use the add command with a full Git history for `--diff`. Configure Azure
Identity or provide the explicit token accepted by the AI service:

> [!NOTE]
> **For experts:** `--diff --base-ref origin/main` needs a checkout with the relevant Git history
> and the `origin/main` ref available; otherwise the changed-file comparison cannot use that base.

```yaml
- name: Install dependencies
  run: pnpm install --frozen-lockfile

- name: Update the AI index
  run: pnpm exec ffc ai index add --diff --base-ref origin/main
  env:
    FUSION_ENV: ci
    FUSION_AI_EMBED_MODEL: ${{ vars.FUSION_AI_EMBED_MODEL }}
    FUSION_AI_INDEX_NAME: ${{ vars.FUSION_AI_INDEX_NAME }}
    FUSION_TOKEN: ${{ secrets.FUSION_TOKEN }}
```

## FAQ

### Does `ai chat` search the index?

No. The current chat implementation uses the Fusion AI chat model and
conversation history only. Use `ai index search` for document retrieval.

### Does add require explicit file patterns?

No. It uses `index.patterns` from `fusion-ai.config.ts`, or the built-in
TypeScript, Markdown, and MDX patterns.

### How do I avoid a broad remove?

Supply source paths or an OData `--filter`; the command refuses an unbounded
delete. Use `--dry-run` to preview the target.

### How do I create a custom index schema?

Define `index.schema` with `defineIndexSchema` and a Zod object shape, then
run `ffc ai index create --dry-run` to preview the generated fields.

## Further reading

- [AI chat plugin README](../../cli-plugins/ai-chat/README.md)
- [AI index plugin README](../../cli-plugins/ai-index/README.md)
- [Shared AI options and bootstrap](../../cli-plugins/ai-base/docs/options-and-bootstrap.md)
