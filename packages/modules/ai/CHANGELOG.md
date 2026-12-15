# @equinor/fusion-framework-module-ai

## 8.0.1-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.4-next.0
  - @equinor/fusion-framework-module-msal@12.1.3-next.0

## 8.0.0

### Major Changes

- cebfbfa: Change the default chat model of `useModel()` from `gpt-5.1-chat` to `gpt-6-luna`, and add a `reasoningEffort` option to `useModel()`.
  
  `gpt-5.1-chat` is being retired from the Fusion AI service. Calls to `useModel()` without a model name now use `gpt-6-luna`. To keep a specific model, pass it explicitly, for example `useModel('gpt-6.1-sol')`.
  
  GPT-6 deployments reject function tools on Chat Completions unless `reasoning_effort` is `none`, and LangChain drops reasoning call options for these deployment names. If you bind tools to `gpt-6-luna`, create the model with the new option:
  
  ```ts
  const model = ai.useModel('gpt-6-luna', { reasoningEffort: 'none' });
  const withTools = model.bindTools(tools);
  ```
  
  `reasoningEffort` is sent as `reasoning_effort` on every request made by that model client. `ModelStrategy.createModel` accepts the same options as an optional second argument.

## 7.2.3

### Patch Changes

- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 7.2.2

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 7.2.1

### Patch Changes

- 191e993: Internal: preserve the AI proxy's supported Azure Search API version when updating the Search SDK.

## 7.2.0

### Minor Changes

- e5180fc: Report safe operational telemetry for actual AI executions when the host has the telemetry module.
  
  Clients returned by `useModel`, `useEmbed` and `useIndex`, from built-in and custom strategies, now emit one `fusion.ai.<operation>.duration` record per invocation, stream, embedding or search, including tool-bound runnables and retrievers. Each record carries a `success`, `failure` or `cancelled` outcome, and a failure adds one sanitized exception. Records never contain prompts, completions, chunks, embeddings, documents, tool payloads, model names or original errors, and streams produce no per-chunk records. Without telemetry, the strategy's own client is returned unchanged; with telemetry, results, errors and cancellation are unchanged.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency.
  
  Refs #5806, #5837.

## 7.2.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```

## 7.2.0-next.0

### Minor Changes

- 3a051da: Report safe operational telemetry for actual AI executions when the host has the telemetry module.
  
  Clients returned by `useModel`, `useEmbed` and `useIndex`, from built-in and custom strategies, now emit one `fusion.ai.<operation>.duration` record per invocation, stream, embedding or search, including tool-bound runnables and retrievers. Each record carries a `success`, `failure` or `cancelled` outcome, and a failure adds one sanitized exception. Records never contain prompts, completions, chunks, embeddings, documents, tool payloads, model names or original errors, and streams produce no per-chunk records. Without telemetry, the strategy's own client is returned unchanged; with telemetry, results, errors and cancellation are unchanged.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency.
  
  Refs #5806

### Patch Changes

- ef9d5f3: Internal: standardize optional telemetry wiring on `TelemetryConnectable` and replace
  module-specific operational reporters with the shared telemetry handle where applicable.
  Preserve record names, outcomes, summary properties, volume budgets and navigation's
  explicit telemetry precedence. Optional peers remain lazily loaded, and disposed providers
  cannot report late outcomes.
  
  Cold app/widget loads, context resolution and bookmark requests resolve telemetry when
  subscribed, including observables created before the first telemetry connection.
  
  Refs #5837.
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module-msal@12.1.0-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.0-next.0
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 7.1.1

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 7.1.0

### Minor Changes

- df4548d: Add `setDefaultHeaders` to the AI module configurator. The headers are sent with every request made by the default Fusion model, embed and index strategies, which call the AI service directly rather than through the framework HTTP module.
  
  ```typescript
  enableAI(config, (ai) => {
    ai.setDefaultHeaders({ 'X-Fusion-CLI-Name': 'my-tool' });
  });
  ```
  
  `AzureOpenAIModel` and `AzureOpenAiEmbed` accept a matching `defaultHeaders` option.
  
  Related: https://github.com/equinor/fusion-core-tasks/issues/2207

## 7.0.3

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.

## 7.0.2

### Patch Changes

- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-module-msal@12.0.0

## 7.0.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 7.0.0

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 6.0.2

### Patch Changes

- 80c3e4a: Internal: resolve fusion-lint warnings across the AI module.
  - Added intent comments above control-flow (`if`/`for`) blocks, iterator calls (`.map()`, `.some()`, `.every()`, `.find()`), and RxJS `.pipe()` chains that were missing them.
  - Added missing `@returns` TSDoc on `AzureOpenAIModel.llm`, and `@throws` on `AzureVectorStore.addDocumentsWithSchemaFields`/`invoke`.
  - Suppressed `single-export-per-file` for co-located helper consts (`module`, `enableAI`, and the three `createFusionAi*Strategy` factories) that aren't checked by `require-tsdoc`.

  No public API changes.

- 80c3e4a: Internal: renamed 45 source files across these packages to comply with the `filename-convention` lint rule (e.g. `AIConfigurator.ts` → `AiConfigurator.ts`, `BookmarkProvider.actions.ts` → `bookmark-actions.ts`, `errors/app-build-error.ts` → `errors/AppBuildError.ts`, `plugins/api/plugin.ts` → `plugins/api/ApiPlugin.ts`, `errors.ts` → `UnsupportedApiVersion.ts`, etc.). Also added `enable-signalr.ts` to the `filename-convention` exclude list since the suggested rename would incorrectly split the "SignalR" brand name. No public API changes.
- 80c3e4a: Internal: added missing intent comments ahead of non-obvious control flow, RxJS `.pipe()` chains, iterator calls, and multi-source object merges to comply with the `require-intent-comment` and `require-tsdoc` lint rules. Also removed dead duplicate files left over from an earlier refactor in `navigation` (`events.ts`, `navigated-event.ts`, `history.flows.ts` — all fully superseded by their split replacements) and renamed `bookmarks/schemas.ts` to `bookmarks/bookmark.schemas.ts` in `services` to match the `*.schemas.ts` filename convention. No public API changes.

## 6.0.1

### Patch Changes

- edb7e4f: Updated LangChain dependencies: `@langchain/core` from `1.1.49` to `1.2.3`, `langchain` from `1.4.5` to `1.5.3`.

## 6.0.0

### Patch Changes

- @equinor/fusion-framework-module-msal@10.0.0

## 5.0.0

### Patch Changes

- @equinor/fusion-framework-module-msal@9.0.0

## 4.0.1

### Patch Changes

- 436ae67: Internal: bump @azure/search-documents from 12 to 13

## 4.0.0

### Major Changes

- ece8f42: **BREAKING:** Replace direct Azure API key configuration with Fusion service discovery and MSAL authentication.

  The AI module now uses a strategy pattern (`ModelStrategy`, `EmbedStrategy`, `IndexStrategy`) configured via `addStrategy()` on the `AiConfigurator`. The provider exposes `useModel()`, `useEmbed()`, and `useIndex()` methods that resolve strategies by deployment name.

  A new `FusionSearchClient` handles OData path rewriting for the Fusion AI proxy, and factory functions `createFusionAiModelStrategy`, `createFusionAiEmbedStrategy`, and `createFusionAiIndexStrategy` simplify strategy creation with automatic token acquisition and service endpoint resolution.

  ```typescript
  // Before
  configurator.setModel("chat", new AzureOpenAIModel({ apiKey, endpoint }));
  const model = provider.getService("chat", "my-model");

  // After — default Fusion strategies are registered automatically
  const model = provider.useModel("gpt-5.1-chat");
  ```

  Closes: https://github.com/equinor/fusion-framework/issues/1008

### Minor Changes

- ece8f42: Add `schemaFields` to `VectorStoreDocumentMetadata` and direct-write path in `AzureVectorStore`.

  When documents carry `metadata.schemaFields`, the Azure vector store bypasses LangChain's hardcoded document shape and writes promoted fields as top-level Azure Search properties via the search client. Reserved field names (`id`, `content`, `content_vector`, `metadata`) are automatically stripped to prevent collisions. Mixed embedding batches (partially pre-computed) are handled efficiently by only computing embeddings for documents that lack them.

  ref: equinor/fusion-core-tasks#1011

## 3.0.1

### Patch Changes

- 4f71408: Internal: Bump LangChain ecosystem dependencies (`langchain`, `@langchain/core`, `@langchain/community`, `@langchain/textsplitters`).
- ee9c669: Patched transitive security vulnerabilities in LangChain dependency tree:
  - `handlebars` → 4.7.9 (JS injection via AST type confusion — critical)
  - `langsmith` → 0.5.21 (prototype pollution, streaming bypass)
  - `lodash` → 4.18.1 (code injection via `_.template`)
  - `yaml` → 2.8.3 (stack overflow via deeply nested collections)

## 3.0.0

### Major Changes

- abffa53: Major version bump for Fusion Framework React 19 release.

  All packages are bumped to the next major version as part of the React 19 upgrade. This release drops support for React versions below 18 and includes breaking changes across the framework.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React Router upgraded from v6 to v7
  - Navigation module refactored with new history API
  - `renderComponent` and `renderApp` now use `createRoot` API

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading
  - Replace `NavigationProvider.createRouter()` with `@equinor/fusion-framework-react-router`
  - See individual package changelogs for package-specific migration steps

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-http@8.0.0

## 2.0.2

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module-http@7.0.8
  - @equinor/fusion-framework-module@5.0.6

## 2.0.1

### Patch Changes

- [#3960](https://github.com/equinor/fusion-framework/pull/3960) [`2eb7f69`](https://github.com/equinor/fusion-framework/commit/2eb7f6932f6becf965f7773ef065a0ee9f0b80bc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: Updated LangChain dependencies to v1.x (@langchain/community 0.3.59→1.1.8, @langchain/core 1.1.16→1.1.17, langchain 1.2.11→1.2.14) - compatibility update with security fixes

## 2.0.0

### Major Changes

- [`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633) Thanks [@odinr](https://github.com/odinr)! - Introduce new AI module for Fusion Framework providing LLM integration capabilities.

  This module provides a framework-agnostic way to integrate AI/LLM services including Azure OpenAI models, embeddings, and vector stores, enabling semantic search and AI-powered features in Fusion Framework applications.

  **Features:**
  - Language model integration (OpenAI, Azure OpenAI)
  - Text embedding services for semantic search
  - Vector store integration (Azure Cognitive Search)
  - Flexible configuration with eager and lazy initialization
  - Type-safe TypeScript interfaces and exports
  - Fluent configuration API

  **Quick Usage:**
  1. Install the module:

  ```sh
  pnpm add @equinor/fusion-framework-module-ai
  ```

  2. Configure in your Framework:

  ```typescript
  import { Framework } from "@equinor/fusion-framework";
  import { enableAI } from "@equinor/fusion-framework-module-ai";
  import { AzureOpenAIModel } from "@equinor/fusion-framework-module-ai/lib/azure/AzureOpenAIModel";
  import { AzureOpenAiEmbed } from "@equinor/fusion-framework-module-ai/lib/azure/AzureOpenAiEmbed";
  import { AzureVectorStore } from "@equinor/fusion-framework-module-ai/lib/azure/AzureVectorStore";

  const framework = new Framework({
    name: "My AI App",
    modules: [
      enableAI((config) =>
        config
          .setModel(
            "gpt-4",
            new AzureOpenAIModel({
              apiKey: process.env.AZURE_OPENAI_API_KEY!,
              modelName: "gpt-4",
            }),
          )
          .setEmbedding(
            "embeddings",
            new AzureOpenAiEmbed({
              apiKey: process.env.AZURE_OPENAI_API_KEY!,
              modelName: "text-embedding-ada-002",
            }),
          )
          .setVectorStore(
            "vector-db",
            new AzureVectorStore({
              endpoint: process.env.AZURE_SEARCH_ENDPOINT!,
              apiKey: process.env.AZURE_SEARCH_API_KEY!,
              indexName: "documents",
            }),
          ),
      ),
    ],
  });
  ```

  3. Use AI services:

  ```typescript
  const frameworkInstance = await framework.initialize();
  const aiProvider = frameworkInstance.modules.ai;

  // Get services
  const chatService = aiProvider.getService("chat", "gpt-4");
  const embeddingService = aiProvider.getService("embeddings", "embeddings");
  const searchService = aiProvider.getService("search", "vector-db");

  // Use services
  const response = await chatService.execute([
    { role: "user", content: "Hello!" },
  ]);
  const embeddings = await embeddingService.execute("text to embed");
  const results = await searchService.execute("search query");
  ```

  The module supports both eager initialization and lazy loading via factory functions for flexible service configuration.

## 1.1.0-cli-search-index.0

### Minor Changes

- [#3757](https://github.com/equinor/fusion-framework/pull/3757) [`db880d1`](https://github.com/equinor/fusion-framework/commit/db880d1fbdb62ba4667f11229d1e6c3a4cea06fc) Thanks [@odinr](https://github.com/odinr)! - Introduce new AI module for Fusion Framework providing LLM integration capabilities.

  This module provides a framework-agnostic way to integrate AI/LLM services including Azure OpenAI models, embeddings, and vector stores.

  **Features:**
  - AI module configuration and initialization
  - Azure OpenAI integration for models and embeddings
  - Vector store support for document search
  - Service abstraction for extensible AI provider support
  - Type-safe interfaces for AI operations

### Patch Changes

- [#3757](https://github.com/equinor/fusion-framework/pull/3757) [`db880d1`](https://github.com/equinor/fusion-framework/commit/db880d1fbdb62ba4667f11229d1e6c3a4cea06fc) Thanks [@odinr](https://github.com/odinr)! - preview release

- Updated dependencies [[`db880d1`](https://github.com/equinor/fusion-framework/commit/db880d1fbdb62ba4667f11229d1e6c3a4cea06fc)]:
  - @equinor/fusion-framework-module-http@7.0.6-cli-search-index.0
  - @equinor/fusion-framework-module@5.0.6-cli-search-index.0
