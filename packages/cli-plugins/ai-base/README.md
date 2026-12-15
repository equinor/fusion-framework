# @equinor/fusion-framework-cli-plugin-ai-base

`@equinor/fusion-framework-cli-plugin-ai-base` provides shared options,
configuration loading, and Fusion AI framework initialization for Fusion CLI
AI plugins. It is intended for plugin authors; app developers should install
the higher-level `ai-chat` or `ai-index` plugin.

## AI command lifecycle

```mermaid
flowchart LR
  CLI["Fusion CLI"] --> Plugin["AI plugin command"]
  Plugin --> Options["Shared options and validation"]
  Options --> Bootstrap["setupFramework"]
  Bootstrap --> Identity["Azure Identity or explicit token"]
  Bootstrap --> Discovery["Fusion service discovery"]
  Discovery --> AI["Fusion AI module"]
  AI --> Handler["Plugin command action"]
```

## Install

Plugin authors can add the package as a development dependency while building
a CLI extension:

```sh
pnpm add -D @equinor/fusion-framework-cli-plugin-ai-base
```

It has a peer dependency on `@equinor/fusion-framework-cli`.

## Quick start for plugin authors

```ts
import { createCommand } from 'commander';
import {
  registerAiPlugin,
  setupFramework,
} from '@equinor/fusion-framework-cli-plugin-ai-base';
import {
  withOptions,
  type AiOptions,
} from '@equinor/fusion-framework-cli-plugin-ai-base/command-options';

const command = withOptions(createCommand('inspect'), { includeChat: true });

command.action(async (options: AiOptions) => {
  const framework = await setupFramework(options);
  if (!options.chatModel) {
    throw new Error('Chat model is required for this command.');
  }
  const model = framework.ai.useModel(options.chatModel);
  // Use the Fusion AI model in the command's task.
});

export const register = (program: import('commander').Command): void => {
  registerAiPlugin(program, command);
};
```

The shared registration helper places the command under the CLI's `ai`
command group. `withOptions` always adds environment, token, identity, and
debug options. Set `includeChat`, `includeEmbedding`, or `includeSearch` to
add and validate `--chat-model`, `--embed-model`, or `--index-name`.

> [!TIP]
> **For newcomers:** install the AI command plugin you need. This base package
> is a building block, not a standalone CLI command.

## Options and defaults

| Option | Environment variable | Default | When present |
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

With no explicit token, `setupFramework` uses Azure Identity's
`DefaultAzureCredential`. Configure the relevant Azure Identity credential
provider in CI; `--token` and `FUSION_TOKEN` supply an explicit bearer token.

## Public entry points

| Import path | Exports |
| --- | --- |
| `@equinor/fusion-framework-cli-plugin-ai-base` | `setupFramework`, `registerAiPlugin`, `loadFusionAIConfig`, `configureFusionAI`, `FrameworkInstance`, `FusionAIConfig`, `LoadFusionAIConfigOptions` |
| `@equinor/fusion-framework-cli-plugin-ai-base/command-options` | `withOptions`, `options`, `AiOptionsSchema`, `AiOptionsType`, `AiOptions` |

`loadFusionAIConfig` tries `.ts`, `.mjs`, `.js`, and `.json` extensions by
default. It accepts a configuration object or a synchronous/asynchronous
factory. `configureFusionAI` types the factory for a plugin's configuration.

> [!NOTE]
> **For experts:** `withOptions` adds common Commander options and conditional
> model/index options; `setupFramework` initializes the AI module and resolves
> the `ai` service through Fusion service discovery.

## FAQ

### Should an application import this package?

Usually not. Install the relevant AI CLI plugin; that plugin depends on this
package and owns its command workflow.

### Which options does `withOptions` add?

It always adds `--env`, `--token`, `--tenant-id`, `--client-id`, and
`-d, --debug`. Model and index options depend on the feature flags passed to
`withOptions`.

### How does authentication work in CI?

`setupFramework` uses Azure Identity's `DefaultAzureCredential` unless an
explicit token is provided. Configure an ambient credential, such as the
identity provided by the CI job.

### Where does configuration load from?

`loadFusionAIConfig` resolves paths from `baseDir`, defaulting to the current
working directory; `fusion-ai.config` is the usual default path.

## Further reading

- [Shared options and framework bootstrap](./docs/options-and-bootstrap.md)
- [AI chat plugin](../ai-chat/README.md)
- [AI index plugin](../ai-index/README.md)
