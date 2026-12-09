# @equinor/fusion-framework-module-ai

Fusion Framework module for integrating language models, text embeddings, and vector stores into Fusion applications. Built on [LangChain](https://js.langchain.com/) with first-class Azure OpenAI support.

Use it when an application needs the Fusion AI service or a configured strategy. For a different provider, register a custom strategy or use that provider's SDK directly; this module does not make an arbitrary model endpoint compatible by itself.

```mermaid
flowchart LR
  app["Fusion application"] --> enable["enableAI(configurator)"]
  enable --> config["AI strategies"]
  config --> provider["modules.ai"]
  provider --> model["useModel"]
  provider --> embed["useEmbed"]
  provider --> index["useIndex"]
  model --> service["Fusion AI service"]
  embed --> service
  index --> service
```

## When to use this module

Use `@equinor/fusion-framework-module-ai` when your Fusion application needs to:

- Call Azure OpenAI (or other LangChain-compatible) chat / completion models
- Generate text embeddings for semantic search or similarity matching
- Index and search documents in Azure AI Search (or another vector store)
- Compose LangChain chains and RAG pipelines with Fusion-managed services

## Installation

```bash
pnpm add @equinor/fusion-framework-module-ai
```

Peer dependencies you may need depending on your use-case:

| Peer | Required when |
|---|---|
| `@langchain/openai` | Using Azure OpenAI models or embeddings |
| `@azure/search-documents` | Using Azure AI Search vector store |
| `rxjs` | Always (shared with the framework) |
| `@equinor/fusion-framework-module` | Always (module system) |
| `@equinor/fusion-framework-module-msal` | Always (MSAL auth for Fusion services) |
| `@equinor/fusion-framework-module-service-discovery` | Always (resolves AI service endpoint) |

## Key concepts

| Concept | Description |
|---|---|
| **`AIConfigurator`** | Fluent builder that registers `Strategy` implementations. Defaults to three Fusion-backed strategies (model, embed, index). |
| **`AIProvider`** | Runtime provider created during module initialisation. Exposes `useModel`, `useEmbed`, and `useIndex` factory methods. |
| **`Strategy`** | A named, typed factory for one of the three capability types (`model`, `embed`, `index`). |
| **`IModel`**, **`IEmbed`**, **`IVectorStore`** | Service interfaces from the `/lib` subpath for model, embedding, and vector-store clients. |
| **`enableAI`** | Helper that registers the AI module on a Fusion modules configurator. |

## Quick start

### 1. Enable the module

```typescript
import { enableAI } from '@equinor/fusion-framework-module-ai';

export const configure = (config) => {
  // The module resolves the AI service endpoint and credentials automatically
  // from Fusion service discovery and the MSAL auth module.
  enableAI(config);
};
```

### 2. Consume the provider

```typescript
// Inside an initialised Fusion application — all three factories create a
// fresh client bound to the Fusion AI service endpoint.
const model = modules.ai.useModel('gpt-4.1');
const reply = await model.invoke('Summarise the quarterly report');

const embedder = modules.ai.useEmbed('text-embedding-3-large');
const vector = await embedder.embedQuery('Fusion Framework documentation');

const index = modules.ai.useIndex('my-index');
const hits = await index.invoke('module initialisation patterns');
```

> [!TIP]
> **For newcomers:** Enable the module during configuration, then create a model with `modules.ai.useModel()` and call `invoke()` for a single response.

## Provider API

| Method | Returns | Default |
|---|---|---|
| `useModel(model?)` | `/lib` `IModel` | `'gpt-5.1-chat'` |
| `useEmbed(model?)` | `/lib` `IEmbed` | `'text-embedding-3-large'` |
| `useIndex(indexName, opts?)` | `/lib` `IVectorStore` | Uses the default embed strategy |

Each factory creates a new client instance bound to the same Fusion AI service endpoint. Cherry-pick a different strategy by passing `{ strategy: strategyName }` as options.

## Advanced usage

The default Fusion strategies use service discovery and MSAL. `IAIConfigurator.addStrategy`
registers custom model, embedding, or index strategies; select them by name through each
provider factory's `strategy` option. The `setDefaultHeaders` method applies identification
headers only to the built-in Fusion strategies.

Concrete Azure implementations are available from `/azure`, core service interfaces and
`ServiceError` from `/lib`. See [Strategies, Azure clients, and diagnostics](./docs/advanced-usage.md)
for exact exports, streaming patterns, defaults, errors, and telemetry boundaries.

## Entry points

| Import path | Contents |
|---|---|
| `@equinor/fusion-framework-module-ai` | Module definition, `enableAI`, `AIConfigurator`, `AIProvider`, `IAIConfigurator`, `IAIProvider`, and core strategy types |
| `@equinor/fusion-framework-module-ai/lib` | `BaseService`, `ServiceError`, service interfaces, utility functions |
| `@equinor/fusion-framework-module-ai/azure` | `AzureOpenAIModel`, `AzureOpenAiEmbed`, `AzureVectorStore`, `FusionSearchClient`, config types |

> [!NOTE]
> **For experts:** `useModel`, `useEmbed`, and `useIndex` create fresh strategy-backed clients. Strategy selection and optional execution telemetry are separate concerns.

## FAQ

### What are the default model names?

`useModel()` defaults to `'gpt-5.1-chat'`, `useEmbed()` to `'text-embedding-3-large'`, and `useIndex()` uses the default embedding strategy unless options override it.

### Does creating a client send a request?

No. The provider creates a strategy-backed client; execution methods such as `invoke`, `embedQuery`, or vector-store search perform the work.

### How do I stream model output?

Use the model's `invoke$`, `stream`, or `transform` methods. They expose observable or iterable streaming behavior from the underlying LangChain runnable.

### How do I add a custom strategy?

Pass a strategy or strategy factory to `IAIConfigurator.addStrategy`, then select its registered name with the provider's `strategy` option.

### Does the module record prompts in telemetry?

No. Optional diagnostics record bounded execution outcomes and duration, not prompts, completions, embeddings, retrieved documents, or strategy names.

## Further reading

- [Strategies, Azure clients, and diagnostics](./docs/advanced-usage.md)
