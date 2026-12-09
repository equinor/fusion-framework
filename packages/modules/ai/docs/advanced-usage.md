# AI Strategies, Azure Clients, and Diagnostics

The package exports its module API from `@equinor/fusion-framework-module-ai`, core service abstractions from `/lib`, and Azure implementations from `/azure`.

## Built-in strategies

The default Fusion-backed strategies are selected through the constants `FUSION_MODEL_STRATEGY_NAME`, `FUSION_EMBED_STRATEGY_NAME`, and `FUSION_INDEX_STRATEGY_NAME`. They resolve the AI service through Fusion service discovery and MSAL authentication.

Register a custom strategy with `IAIConfigurator.addStrategy`. A strategy may be supplied as an instance or a `ConfigBuilderCallback` factory. `ModelStrategy` has a `name`, `type: STRATEGY_TYPE.MODEL`, and `createModel(model)` returning `IModel`; the corresponding embed and index strategy interfaces provide `createClient(model?)` and `createStore(embed, indexName)`. Multiple strategies of one type may coexist; select one by its exact registered name through the provider's `strategy` option.

The strategy name must match a registered strategy of the requested type. Otherwise the provider throws an `Error` before returning a client.

## Default request headers

`IAIConfigurator.setDefaultHeaders(headers)` attaches headers to model, embedding, and search requests made by the built-in Fusion strategies. Custom strategies are not affected.

> [!CAUTION]
> These headers are sent with model, embedding, and search requests; never place tokens or other secrets in them.

## Azure entry point

`@equinor/fusion-framework-module-ai/azure` exports:

- `AzureOpenAIModel` and `AzureOpenAiEmbed` with their configuration types.
- `AzureVectorStore` and the `AzureDocument` type.
- `FusionSearchClient` and `FusionSearchCredential`.
- `AzureSearchClient` as an alias for Azure SDK `SearchClient`.
- `AzureAISearchConfig` re-exported from LangChain.

The `/lib` entry point exports `BaseService`, `ServiceError`, `convertObjectToAttributes`, and the `IModel`, `IEmbed`, `IVectorStore`, message, response, document, and retriever types.

## Invocation patterns

AI services use LangChain-compatible runnables. Use `invoke(input)` for one promise result, `invoke$(input)` for an observable, and `stream` or `transform` when the caller needs an async stream. Model clients can bind tools and compose with LangChain chains.

`useModel()` defaults to `gpt-5.1-chat`; `useEmbed()` defaults to `text-embedding-3-large`. `useIndex(indexName, opts?)` accepts `embedModel` and `strategy`; its query embedding uses the default Fusion embed strategy.

## Errors

`AIError` represents module-level failures and includes `code`, `statusCode`, and `details`. `ServiceError` wraps service-operation failures and preserves the original provider error as `cause`. Requesting an unregistered strategy throws a standard `Error`.

## Operational telemetry

When host telemetry is available, clients created through `useModel`, `useEmbed`, and `useIndex` report one terminal execution outcome. Client creation itself records nothing. Outcomes are `success`, `failure`, or `cancelled`; original results, errors, and cancellation behavior are unchanged if telemetry is unavailable or delivery fails.

| Execution | Metric |
|---|---|
| Model `invoke` or tool-bound `invoke` | `fusion.ai.model-invoke.duration` |
| Model `invoke$`, `stream`, or `transform` | `fusion.ai.model-stream.duration` |
| Embed `embedQuery`, `embedDocuments`, `invoke`, or `invoke$` | `fusion.ai.embed.duration` |
| Index `invoke`, `invoke$`, or retriever `invoke` | `fusion.ai.search.duration` |

Search includes its query embedding and produces one search record. A stream's duration ends when it completes, fails, or is cancelled. `invoke$` records one execution from the call through its first subscription; resubscribing adds no record. Chains and batches record their underlying measured model executions.

Records do not include prompts, completions, chunks, embeddings, retrieved documents, tool calls or arguments, model/deployment/index/strategy names, or original errors. Directly constructed clients, index document writes, LangChain `streamEvents`, tool execution, and custom `batch` implementations are not instrumented. Executions finishing after provider disposal are not reported.
