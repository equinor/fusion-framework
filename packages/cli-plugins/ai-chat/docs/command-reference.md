# AI chat command reference

`@equinor/fusion-framework-cli-plugin-ai-chat` adds the interactive
`ffc ai chat` command. It resolves a chat model through the Fusion AI module,
streams the model response to the terminal, and keeps a bounded conversation
history.

## Register the plugin

```ts
// fusion-cli.config.ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-ai-chat'],
}));
```

Install the CLI and plugin as development dependencies:

```sh
pnpm add -D @equinor/fusion-framework-cli \
  @equinor/fusion-framework-cli-plugin-ai-chat
```

Then start a session:

```sh
pnpm exec ffc ai chat
```

The shared `--chat-model` option defaults to `gpt-6-luna`. The model is
resolved by `setupFramework` through Fusion service discovery; this command
does not accept direct Azure OpenAI or Azure AI Search endpoint options.

## Command options

| Option | Environment variable | Default | Purpose |
| --- | --- | --- | --- |
| `--env <env>` | `FUSION_ENV` | `ci` | Fusion service-discovery environment |
| `--token <token>` | `FUSION_TOKEN` | Not set | Explicit bearer token |
| `--tenant-id <id>` | `FUSION_TENANT_ID` | Fusion tenant | Azure Identity tenant |
| `--client-id <id>` | `FUSION_CLIENT_ID` | Fusion CLI client | Azure Identity client |
| `--chat-model <name>` | `FUSION_AI_CHAT_MODEL` | `gpt-6-luna` | Fusion AI chat deployment |
| `--reasoning-effort <effort>` | `FUSION_AI_REASONING_EFFORT` | deployment default | `none`, `minimal`, `low`, `medium`, `high` or `xhigh`; supported values depend on the deployment |
| `--history-limit <number>` | — | `20` | Maximum retained messages after compression |
| `--verbose` | — | `false` | Print initialization and chain diagnostics |
| `-d, --debug` | `RUNNER_DEBUG` | `false` | Shared AI-plugin debug option |

Chat history is compressed when it reaches 10 messages: the oldest 5 are
summarized into one assistant message. The configured history limit is then
enforced. Use `clear` inside the session to reset history; `Ctrl+C` exits.

> [!NOTE]
> **For experts:** The chat command's source also sets `OPENAI_LOG=debug` and enables verbose
> output when its `debug` option is true. The shared AI options add a `--debug`
> option as well, so use `--verbose` for predictable chat diagnostics and check
> `ffc ai chat --help` before scripting debug behavior.

## What this command does not do

The current command invokes the configured Fusion AI chat model with the
conversation history. It does not retrieve documents from an AI Search index.
Use `@equinor/fusion-framework-cli-plugin-ai-index` to index and search
documents separately.

## Troubleshooting

- **The command is unknown:** confirm the plugin is listed in the resolved
  `fusion-cli.config.ts` and installed alongside the CLI.
- **Authentication fails:** configure Azure Identity for the environment, or
  supply `FUSION_TOKEN` / `--token` with a valid Fusion token.
- **The model cannot be resolved:** verify `FUSION_AI_CHAT_MODEL` or
  `--chat-model`, and check that the Fusion AI service is available in the
  selected environment.

## Further reading

- [Shared AI options and bootstrap](../../ai-base/docs/options-and-bootstrap.md)
- [Fusion CLI AI command guide](../../../cli/docs/ai-commands.md)
