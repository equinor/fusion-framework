# @equinor/fusion-framework-cli-plugin-ai-chat

`@equinor/fusion-framework-cli-plugin-ai-chat` adds an interactive,
readline-based `ffc ai chat` command. It resolves a model through the Fusion AI
module, streams responses to the terminal, and keeps a bounded conversation
history.

## Chat request flow

```mermaid
flowchart LR
  User["Terminal user"] --> CLI["ffc ai chat"]
  CLI --> Options["Shared AI options"]
  Options --> Framework["Fusion AI framework"]
  Framework --> Model["Configured chat model"]
  Model -->|"streamed response"| CLI
  CLI --> History["Bounded conversation history"]
  History --> CLI
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-cli \
  @equinor/fusion-framework-cli-plugin-ai-chat
```

Register the package:

```ts
// fusion-cli.config.ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-ai-chat'],
}));
```

## Quick start

```sh
pnpm exec ffc ai chat
pnpm exec ffc ai chat --chat-model gpt-6-luna --history-limit 30
```

`--chat-model` defaults to `gpt-6-luna` and can be set with
`FUSION_AI_CHAT_MODEL`. The command uses Fusion service discovery and the
Fusion AI module; it does not accept direct Azure OpenAI or Azure AI Search
endpoint flags.

> [!TIP]
> **For newcomers:** install the plugin and register it in
> `fusion-cli.config.ts`; then run `pnpm exec ffc ai chat`.

## Options and exports

| Option | Environment variable | Default | Purpose |
| --- | --- | --- | --- |
| `--env <env>` | `FUSION_ENV` | `ci` | Fusion service-discovery environment |
| `--token <token>` | `FUSION_TOKEN` | Not set | Explicit bearer token |
| `--tenant-id <id>` | `FUSION_TENANT_ID` | Fusion tenant | Azure Identity tenant |
| `--client-id <id>` | `FUSION_CLIENT_ID` | Fusion CLI client | Azure Identity client |
| `--chat-model <name>` | `FUSION_AI_CHAT_MODEL` | `gpt-6-luna` | Chat deployment name |
| `--reasoning-effort <effort>` | `FUSION_AI_REASONING_EFFORT` | deployment default | `none`, `minimal`, `low`, `medium`, `high` or `xhigh` |
| `--history-limit <number>` | — | `20` | Maximum retained history size |
| `--verbose` | — | `false` | Print initialization and chat diagnostics |
| `-d, --debug` | `RUNNER_DEBUG` | `false` | Shared AI-plugin debug option |

When history reaches 10 messages, the command summarizes the oldest 5 and
replaces them with one assistant summary. It then enforces the history limit.
Type `clear` to clear the conversation; press `Ctrl+C` to exit.

The package root exports `registerChatPlugin` as its named and default export.
It registers the `ai chat` command; internal command and prompt modules are
not additional package subpath exports.

## Common tasks

- **Use an ambient CI identity:** configure Azure Identity for the job and set
  `FUSION_ENV` if the command should target a non-default environment.
- **Supply an explicit token:** use `FUSION_TOKEN` or `--token`.
- **Print diagnostics:** use `--verbose`.
- **Index and search documents:** install
  `@equinor/fusion-framework-cli-plugin-ai-index`; chat does not perform RAG.

For CI, set `FUSION_ENV` and configure Azure Identity or `FUSION_TOKEN`; the
AI framework bootstrap does not open an interactive browser login.

**Debug caveat:** the source defines both the shared AI `--debug` option and a
chat-specific `--debug` behavior that sets `OPENAI_LOG=debug`. Use `--verbose`
for predictable chat diagnostics and check `ffc ai chat --help` before
automating debug behavior.

> [!NOTE]
> **For experts:** this command sends conversation history to the configured
> Fusion AI chat model. It does not retrieve context from an AI Search index.

## FAQ

### Does this chat search indexed documentation?

No. The current command invokes the configured chat model with conversation
history. Use the separate AI index plugin for indexing and search.

### How do I change the model?

Pass `--chat-model <name>` or set `FUSION_AI_CHAT_MODEL`. The default is
`gpt-6-luna`.

To control how much the model reasons, add `--reasoning-effort <effort>` or set
`FUSION_AI_REASONING_EFFORT`. For example, use a deeper reasoning model:

```sh
pnpm exec ffc ai chat --chat-model gpt-6.1-sol --reasoning-effort high
```

Supported values depend on the deployment: `gpt-6.1-sol` rejects `none`.

### Why is the command missing?

Check that the plugin is installed and listed in the active
`fusion-cli.config.ts`.

### Does `clear` reset the model or authentication?

No. It clears the in-memory conversation history for the current process.

## Further reading

- [Chat command reference](./docs/command-reference.md)
- [Shared AI options and authentication](../ai-base/docs/options-and-bootstrap.md)
- [AI index plugin](../ai-index/README.md)
