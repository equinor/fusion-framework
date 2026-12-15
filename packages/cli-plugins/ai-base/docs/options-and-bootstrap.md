# Shared AI options and framework bootstrap

`@equinor/fusion-framework-cli-plugin-ai-base` supplies the common option set and
Fusion Framework initialization used by the AI CLI plugins. Use this guide when
authoring a CLI extension that needs the Fusion AI service; application developers
should install the higher-level `ai-chat` or `ai-index` plugin instead.

## Attach options to a Commander command

The `./command-options` export provides `withOptions`, `AiOptions`,
`AiOptionsSchema`, `AiOptionsType`, and the `options` record. The helper adds
authentication and environment options to every command. Feature options are
opt-in, and enabling one also validates it before the action runs.

```ts
import { createCommand } from 'commander';
import { registerAiPlugin, setupFramework } from
  '@equinor/fusion-framework-cli-plugin-ai-base';
import {
  withOptions,
  type AiOptions,
} from '@equinor/fusion-framework-cli-plugin-ai-base/command-options';

const command = withOptions(createCommand('inspect'), { includeChat: true });

command.action(async (options: AiOptions) => {
  const framework = await setupFramework(options);
  const model = framework.ai.useModel(options.chatModel);
  // Use the resolved model in the command's task.
});

export const register = (program: import('commander').Command): void => {
  registerAiPlugin(program, command);
};
```

`includeChat`, `includeEmbedding`, and `includeSearch` add `--chat-model`,
`--embed-model`, and `--index-name` respectively. The corresponding values are
checked by a Commander `preAction` hook; a missing required value is reported
before the command action runs.

## Options, environment variables, and defaults

| Option | Environment variable | Default | Added by |
| --- | --- | --- | --- |
| `--env <env>` | `FUSION_ENV` | `ci` | Always |
| `--token <token>` | `FUSION_TOKEN` | Not set | Always |
| `--tenant-id <id>` | `FUSION_TENANT_ID` | Fusion tenant | Always |
| `--client-id <id>` | `FUSION_CLIENT_ID` | Fusion CLI client | Always |
| `-d, --debug` | `RUNNER_DEBUG` | `false` | Always |
| `--chat-model <name>` | `FUSION_AI_CHAT_MODEL` | `gpt-6-luna` | `includeChat` |
| `--reasoning-effort <effort>` | `FUSION_AI_REASONING_EFFORT` | deployment default | `includeChat` (optional) |
| `--embed-model <name>` | `FUSION_AI_EMBED_MODEL` | `text-embedding-3-large` | `includeEmbedding` |
| `--index-name <name>` | `FUSION_AI_INDEX_NAME` | Not set | `includeSearch` |

With no explicit `--token`, `setupFramework` uses Azure Identity's
`DefaultAzureCredential`, resolves the `ai` service through Fusion service
discovery, and initializes the AI module. In CI, configure the credential
provider in the job environment; use `FUSION_TOKEN` only when supplying a
pre-acquired bearer token is appropriate.

> [!IMPORTANT]
> Configure an ambient credential provider or an appropriate `FUSION_TOKEN` before running these
> commands in CI; the shared bootstrap does not start an interactive login flow.

## Load an AI configuration file

`loadFusionAIConfig` looks for `fusion-ai.config` in the current directory by
default. It tries `.ts`, `.mjs`, `.js`, then `.json`; a function export may
return a value synchronously or asynchronously. `configureFusionAI` adds a
typed helper for configuration factories.

```ts
import { configureFusionAI } from
  '@equinor/fusion-framework-cli-plugin-ai-base';

export default configureFusionAI(() => ({
  index: { name: 'framework-docs' },
}));
```

## Public entry points

| Import path | Public exports |
| --- | --- |
| `@equinor/fusion-framework-cli-plugin-ai-base` | `setupFramework`, `registerAiPlugin`, `loadFusionAIConfig`, `configureFusionAI`, `FrameworkInstance`, `FusionAIConfig`, `LoadFusionAIConfigOptions` |
| `@equinor/fusion-framework-cli-plugin-ai-base/command-options` | `withOptions`, `options`, `AiOptionsSchema`, `AiOptionsType`, `AiOptions` |

The package is a building block, not a standalone CLI command. Its peer
dependency is `@equinor/fusion-framework-cli`; plugins register their own
subcommands through the Fusion CLI plugin loader.

## Further reading

- [AI chat command](../../ai-chat/README.md)
- [AI index command](../../ai-index/README.md)
