# @equinor/fusion-framework-cli-plugin-ai-index

## 3.0.24-next.0

### Patch Changes

- 0f4a50a: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910
- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.1.2-next.0
  - @equinor/fusion-framework-module-ai@8.0.1-next.0

## 3.0.21-next.1

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.
- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.19-next.1

## 3.0.21-next.0

### Patch Changes

- Updated dependencies [29a3609]
  - @equinor/fusion-framework-cli@15.9.0-next.0
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.19-next.0

## 3.0.23

### Patch Changes

- 5a41e0c: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 3.0.22

### Patch Changes

- Updated dependencies [cebfbfa]
- Updated dependencies [cebfbfa]
- Updated dependencies [cebfbfa]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.1.0
  - @equinor/fusion-framework-module-ai@8.0.0

## 3.0.21

### Patch Changes

- 11527ee: Internal: bump `globby` from `^16` to `^17.0.0` for improved `.gitignore` handling and search performance; no public API changes.
- 11527ee: Internal: raise `simple-git` minimum version to `^4.3.0` to include remote-helper transport and option-injection hardening.
- @equinor/fusion-framework-module-ai@7.2.3
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.19

## 3.0.20

### Patch Changes

- bcbb145: Internal: require `simple-git` 4.1.0 or newer for safer command handling.

## 3.0.19

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [de95578]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.18
  - @equinor/fusion-framework-module@6.2.1
  - @equinor/fusion-framework-module-ai@7.2.2
  - @equinor/fusion-imports@2.0.9

## 3.0.18

### Patch Changes

- Updated dependencies [191e993]
  - @equinor/fusion-framework-module-ai@7.2.1
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.17

## 3.0.17

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-ai@7.2.0
  - @equinor/fusion-framework-module@6.2.0
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.16
  - @equinor/fusion-imports@2.0.8

## 3.0.17-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework-cli@15.7.3-next.0
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.16-next.1
  - @equinor/fusion-framework-module@6.2.0-next.1
  - @equinor/fusion-framework-module-ai@7.2.0-next.1
  - @equinor/fusion-imports@2.0.8-next.0

## 3.0.17-next.0

### Patch Changes

- Updated dependencies [3a051da]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-ai@7.2.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.16-next.0
  - @equinor/fusion-framework-cli@15.7.2-next.0

## 3.0.16

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.15
  - @equinor/fusion-framework-module-ai@7.1.1
  - @equinor/fusion-framework-module@6.1.6
  - @equinor/fusion-imports@2.0.7

## 3.0.15

### Patch Changes

- df4548d: Send the Fusion Framework CLI identification headers (`X-Fusion-CLI-Name`, `X-Fusion-CLI-Version`, `User-Agent`) when creating and deleting search indexes.
  
  Related: https://github.com/equinor/fusion-core-tasks/issues/2207
- Updated dependencies [df4548d]
- Updated dependencies [df4548d]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.14
  - @equinor/fusion-framework-module-ai@7.1.0

## 3.0.14

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.13
  - @equinor/fusion-framework-module@6.1.5
  - @equinor/fusion-framework-module-ai@7.0.3
  - @equinor/fusion-imports@2.0.6

## 3.0.13

### Patch Changes

- Updated dependencies [d906127]
  - @equinor/fusion-imports@2.0.5
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.12

## 3.0.12

### Patch Changes

- @equinor/fusion-framework-module-ai@7.0.2
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.11

## 3.0.11

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.10
  - @equinor/fusion-framework-module-ai@7.0.1
  - @equinor/fusion-framework-module@6.1.4
  - @equinor/fusion-imports@2.0.4

## 3.0.10

### Patch Changes

- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-imports@2.0.3
  - @equinor/fusion-framework-module@6.1.3
  - @equinor/fusion-framework-module-ai@7.0.0
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.9

## 3.0.9

### Patch Changes

- Updated dependencies [b92698d]
  - @equinor/fusion-framework-module@6.1.2
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.8

## 3.0.8

### Patch Changes

- Updated dependencies [ceaf26a]
  - @equinor/fusion-imports@2.0.2
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.7

## 3.0.7

### Patch Changes

- 80c3e4a: Internal: added missing intent comments for object-merge logic; no public API changes.
- 80c3e4a: Fix `getChangedFiles` to correctly handle renamed files in `--diff` mode. Previously, renamed files (`git diff --name-status` status `R###`) were silently skipped, so renamed files were never picked up for re-indexing. Renames are now treated as a removal of the old path plus an addition of the new path.
- 80c3e4a: Internal: add clarifying intent comments to control-flow and array-transform logic in the `create`, `delete`, `delete-index`, `embed`, `embeddings`, and `search` CLI commands; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments in `utils/git/metadata.ts` and `utils/git/status.ts`, and split `utils/git/git-client.ts` so `resolveProjectRoot` moves into its own `resolve-project-root.ts` module alongside the single-export `getGit` in `git-client.ts`, re-exported from the existing barrel; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments and split `utils/git/file-changes.ts` into single-export `get-changed-files.ts`, `get-file-status.ts`, and `is-file-changed.ts` modules, re-exported from the existing barrel; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments in `zod-to-azure-fields`, and split `utils/markdown/parser.ts` into single-export `parse-markdown.ts` and `parse-markdown-file.ts` modules re-exported from the existing barrel; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments to control-flow, iterator, and RxJS pipeline logic in `apply-metadata`, `file-stream`, `execute-pipeline`, `embedding-dimensions`, `package-resolver`, and `get-diff`; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments to control-flow logic in `apply-schema` and `delete-removed-files`; no public API or behavior changes.
- 80c3e4a: Internal: add clarifying intent comments and split `utils/ts-doc/extractors.ts` into single-export `create-typescript-document.ts`, `extract-document-from-class-node.ts`, `extract-document-from-node.ts`, and `process-source-file.ts` modules; rename `utils/ts-doc/parser.ts` to `is-typescript-file.ts` to match its single export, re-exported from the existing barrel; no public API or behavior changes.
- 80c3e4a: Internal: split the monolithic `embed()` bin function into focused helper functions (file streaming, parsing, metadata, embedding, and upserting stages) for readability and maintainability; no public API or behavior changes.
- 80c3e4a: Internal: Remove dead `src/bin/create-file-stream.ts` left over from the fusion-lint file-splitting cleanup. Its `createFileStream` export had zero importers and was superseded by the actively-used, diverged local `createFileStream$` in `embed.ts`. No change to CLI behavior.
- 80c3e4a: Internal: renamed 53 source files across `ai-base`, `ai-chat`, `ai-index`, and `copilot` to comply with the `filename-convention` lint rule (e.g. `config.ts` → `load-fusion-ai-config.ts`, `tools/write-file.ts` → `tools/create-write-file-tool.ts`, `prompts/plan.prompt.ts` → `prompts/create-plan-prompt.ts`). No public API changes.
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.6
  - @equinor/fusion-framework-module-ai@6.0.2
  - @equinor/fusion-framework-module@6.1.1
  - @equinor/fusion-imports@2.0.1

## 3.0.6

### Patch Changes

- edb7e4f: Updated LangChain dependencies: `@langchain/core` from `1.1.49` to `1.2.3`, `langchain` from `1.4.5` to `1.5.3`.
- Updated dependencies [edb7e4f]
  - @equinor/fusion-framework-module-ai@6.0.1
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.5

## 3.0.5

### Patch Changes

- @equinor/fusion-framework-module-ai@6.0.0
- @equinor/fusion-framework-cli-plugin-ai-base@4.0.4

## 3.0.4

### Patch Changes

- 68ca7f6: Internal: bump `commander` from `14.0.3` to `15.0.0`.
- Updated dependencies [68ca7f6]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.3
  - @equinor/fusion-framework-module@6.1.0
  - @equinor/fusion-framework-module-ai@5.0.0

## 3.0.3

### Patch Changes

- 436ae67: Internal: bump @azure/search-documents from 12 to 13
- Updated dependencies [436ae67]
  - @equinor/fusion-framework-module-ai@4.0.1
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.2

## 3.0.2

### Patch Changes

- f045ac0: Internal: upgrade `zod` from 4.3.6 to 4.4.3 to resolve validation issues; no public API changes.
- Updated dependencies [f045ac0]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.1

## 3.0.1

### Patch Changes

- 1c13dc8: Internal: improve embedding throughput by increasing the buffer flush interval from 500ms to 10s and raising batch concurrency from 2 to 3.

  The short 500ms flush window caused many small HTTP calls when upstream metadata enrichment was slow, resulting in excessive round-trips to the Azure OpenAI embedding API. With the longer window, documents accumulate into larger batches (up to the 500-doc cap) before dispatch, reducing total API calls significantly.

- 51e6e50: Internal: bump `simple-git` from `3.35.2` to `3.36.0`.

## 3.0.0

### Patch Changes

- 4711dbc: Add verbose debug logging to the `ai index add` pipeline when `--debug` is active.

  Debug output includes config/pattern details, skipped files, per-file chunk counts, embedding batch sizes, upsert document IDs, and git diff file listings.

- Updated dependencies [4711dbc]
- Updated dependencies [8d7b8a1]
- Updated dependencies [4711dbc]
  - @equinor/fusion-framework-cli-plugin-ai-base@4.0.0
  - @equinor/fusion-framework-cli@15.0.0

## 2.1.0

### Minor Changes

- ece8f42: Add Zod-based schema promotion for Azure AI Search indexes.

  New `defineIndexSchema()` factory lets config authors declare which metadata fields should be promoted to top-level Azure AI Search fields, enabling direct OData filtering without `any()` operators.

  Features:
  - `defineIndexSchema({ shape, prepareAttributes, resolve })` — type-safe schema config with Zod object shape, typed attribute processor, and field resolver
  - `zodToAzureFields()` — converts Zod schemas to Azure EDM field definitions with appropriate capabilities
  - `applySchema` pipeline step — validates resolved values via Zod and moves promoted fields to `metadata.schemaFields`
  - `ffc ai index create --dry-run` — previews the full index schema including promoted fields
  - `resolveEmbeddingDimensions()` — maps known embedding models to vector dimensions, with fallback to `embedding.dimensions` config

  ```typescript
  import { z } from "zod";
  import { defineIndexSchema } from "@equinor/fusion-framework-cli-plugin-ai-index";

  // Note: `zod` must be a direct dependency of your project.
  // The CLI plugin uses zod internally but does not re-export it.
  const schema = defineIndexSchema({
    shape: z.object({
      type: z.string(),
      tags: z.array(z.string()).default([]),
    }),
    prepareAttributes: (attrs, doc) => {
      attrs.tags ??= [];
      if (doc.metadata.source.includes("packages/")) attrs.tags.push("package");
      return attrs;
    },
    resolve: (doc) => ({
      type: (doc.metadata.attributes?.type as string) ?? "unknown",
      tags: (doc.metadata.attributes?.tags as string[]) ?? [],
    }),
  });
  ```

  ref: equinor/fusion-core-tasks#1011

- ece8f42: Internal: update index plugin to use Fusion service discovery and strategy-based AI module. Add `ai index embed` sub-command for standalone embedding operations.

  Ref: https://github.com/equinor/fusion-framework/issues/1008

### Patch Changes

- Updated dependencies [ece8f42]
- Updated dependencies [ece8f42]
- Updated dependencies [ece8f42]
  - @equinor/fusion-framework-cli-plugin-ai-base@3.0.0
  - @equinor/fusion-framework-module-ai@4.0.0

## 2.0.1

### Patch Changes

- cb8bfe2: Internal: Bump `ts-morph` from 27.0.2 to 28.0.0 (adds TypeScript 6 support).
- 4f71408: Internal: Bump `simple-git` from 3.35.2 to 3.36.0.
- 4f71408: Internal: Bump LangChain ecosystem dependencies (`langchain`, `@langchain/core`, `@langchain/community`, `@langchain/textsplitters`).
- Updated dependencies [4f71408]
- Updated dependencies [ee9c669]
  - @equinor/fusion-framework-module-ai@3.0.1
  - @equinor/fusion-framework-cli-plugin-ai-base@2.0.1

## 2.0.0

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

- ae92f13: Require `simple-git` 3.32.3 or newer in published package manifests to align installs with the upstream fix for CVE-2026-28292.

  This does not change the CLI API. It tightens the minimum allowed dependency version so fresh installs and manifest-based scanners resolve the first safe `simple-git` release.

- aaa3f74: fix(security): address undici multiple vulnerabilities (CVE-2026-1524, 1527, 1528, 2581)

  Upgrade undici from 7.22.0 to 7.24.3 to fix multiple security vulnerabilities affecting WebSocket parsing, HTTP header validation, and request deduplication:
  - **CVE-2026-1528** (HIGH): WebSocket 64-bit length integer overflow causing process crash
  - **CVE-2026-1524** (MODERATE): HTTP/1.1 response field header injection
  - **CVE-2026-1527** (MODERATE): CRLF injection via upgrade option enabling protocol smuggling
  - **CVE-2026-2581** (MODERATE): Unbounded memory consumption in deduplication handler

  These are non-breaking security patches that harden undici against untrusted upstream endpoints and malicious WebSocket frames.

  **Advisories**: GHSA-f269-vfmq-vjvj, GHSA-v9p9-hfj2-hcw8, GHSA-4992-7rv2-5pvq, GHSA-phc3-fgpg-7m6h
  **Fixed in**: undici 7.24.0+ (deployed 7.24.3)

- c123c39: chore: bump simple-git from 3.32.3 to 3.33.0

  Includes security improvements:
  - Pathspec input sanitization for git.clone() and git.mirror()
  - Enhanced git -c safety checks

- 3de232c: fix(cli): break turbo workspace cycle for AI plugins

  Upgrade turbo from 2.8.10 to 2.8.14. This version introduces stricter workspace cycle detection, requiring the AI plugin dependencies to be moved from the CLI package's devDependencies to the root package.json.

  The CLI plugins are now configured at the repository root (fusion-cli.config.ts) instead of in the packages/cli package, ensuring a clean workspace dependency graph for turbo's build scheduler.

  This change has no impact on the published CLI package's public API. Plugins continue to be wired identically; only the source of the wire definition has changed.

  Additional improvements from turbo 2.8.14:
  - Fix: Ensures turbo watch mode respects task dependencies on first run
  - Perf: Skip irrelevant packages for faster monorepo builds
  - Feature: AI agent telemetry support in turbo traces

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [ae92f13]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [c123c39]
- Updated dependencies [3de232c]
- Updated dependencies [32bcf83]
  - @equinor/fusion-framework-cli@14.0.0
  - @equinor/fusion-framework-cli-plugin-ai-base@2.0.0
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-ai@3.0.0
  - @equinor/fusion-imports@2.0.0

## 1.0.6

### Patch Changes

- [#4092](https://github.com/equinor/fusion-framework/pull/4092) [`935e061`](https://github.com/equinor/fusion-framework/commit/935e06170153cf6bd8aaa1f4d595d618a06d9a70) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update the AI index CLI plugin's file-pattern matching dependency to `multimatch` v8. The plugin API is unchanged and the package remains within the repository's supported Node.js versions.

- [#4122](https://github.com/equinor/fusion-framework/pull/4122) [`0a3a23c`](https://github.com/equinor/fusion-framework/commit/0a3a23c230778d64c23fa3008d59d80908d44f45) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: update simple-git to 3.32.3 to include upstream hardening for unsafe clone and protocol handling.

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`0a3a23c`](https://github.com/equinor/fusion-framework/commit/0a3a23c230778d64c23fa3008d59d80908d44f45), [`5cc81f5`](https://github.com/equinor/fusion-framework/commit/5cc81f58ad159f9308b1fe028f04629c407dac37), [`9d4d520`](https://github.com/equinor/fusion-framework/commit/9d4d520e9d3c3a3c4ef68a96952fbbc6f6d34720), [`40328c3`](https://github.com/equinor/fusion-framework/commit/40328c3a1489ad29c7bbc03fa283e1daa9a9ee2e), [`0dc5e05`](https://github.com/equinor/fusion-framework/commit/0dc5e058d4adb28ee72a1aac6dbdbc4da84741e9), [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-cli@13.3.16
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.5
  - @equinor/fusion-framework-module-ai@2.0.2
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-imports@1.1.11

## 1.0.5

### Patch Changes

- [`296fb30`](https://github.com/equinor/fusion-framework/commit/296fb3046d17314e9a59896daf5860ecf1117a41) Thanks [@odinr](https://github.com/odinr)! - Export `FusionAIConfigWithIndex` and `IndexConfig` types from main entry point for easier consumption.

  ```typescript
  // Now available
  import {
    FusionAIConfigWithIndex,
    IndexConfig,
  } from "@equinor/fusion-framework-cli-plugin-ai-index";
  ```

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.3

## 1.0.4

### Patch Changes

- Updated dependencies [[`5121c48`](https://github.com/equinor/fusion-framework/commit/5121c48020accfa0b91415ddafb61ea82b3b24b6), [`2eb7f69`](https://github.com/equinor/fusion-framework/commit/2eb7f6932f6becf965f7773ef065a0ee9f0b80bc), [`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620)]:
  - @equinor/fusion-framework-cli@13.2.0
  - @equinor/fusion-framework-module-ai@2.0.1
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.4

## 1.0.3

### Patch Changes

- [#3939](https://github.com/equinor/fusion-framework/pull/3939) [`d98b8f7`](https://github.com/equinor/fusion-framework/commit/d98b8f75e8e35e39f2263878f9aff7a534327b2e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: update `read-package-up` dependency from 11.0.0 to 12.0.0; no functional changes.

- [#3866](https://github.com/equinor/fusion-framework/pull/3866) [`f70d66f`](https://github.com/equinor/fusion-framework/commit/f70d66f1bc826e614140adb2c6ee052f98e3b3da) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: Dedupe zod dependency to 4.3.5

  Deduplicated zod dependency to version 4.3.5 across all packages using `pnpm dedupe`. This aligns all packages (AI plugins upgraded from v3.25.76, other packages consolidated from v4.1.8/v4.1.11) to use the same latest stable version, improving consistency and reducing bundle size. All builds, tests, and linting pass successfully.

- Updated dependencies [[`d34ebd8`](https://github.com/equinor/fusion-framework/commit/d34ebd82c93acabc88f88e44a725f084af3af5ec), [`37f63d5`](https://github.com/equinor/fusion-framework/commit/37f63d5b9646d0b19c98041e0897d6e1abf69dcf), [`5a25a5e`](https://github.com/equinor/fusion-framework/commit/5a25a5e6fefc660131b77f58e667b1a05dca0d6b), [`f70d66f`](https://github.com/equinor/fusion-framework/commit/f70d66f1bc826e614140adb2c6ee052f98e3b3da)]:
  - @equinor/fusion-framework-cli@13.1.1
  - @equinor/fusion-imports@1.1.10
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.3

## 1.0.2

### Patch Changes

- [#3856](https://github.com/equinor/fusion-framework/pull/3856) [`29ea9fb`](https://github.com/equinor/fusion-framework/commit/29ea9fb4a9c13d0e92e21c6556d565594e231ae5) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: bump globby from 15.0.0 to 16.1.0 to benefit from improved .gitignore handling and fixes to negation patterns.

- Updated dependencies [[`4eae807`](https://github.com/equinor/fusion-framework/commit/4eae8070c1ad48eaa7d83a9aecfe5588c6aec41c), [`19ee28f`](https://github.com/equinor/fusion-framework/commit/19ee28fc0f6108fc59f0098b449a511221d2d860), [`8796e99`](https://github.com/equinor/fusion-framework/commit/8796e994173ff1757b557d096a7a95915785dcc1), [`b8ab0b7`](https://github.com/equinor/fusion-framework/commit/b8ab0b72d422996d38fae3e6d82cecfa77686487), [`9fff06a`](https://github.com/equinor/fusion-framework/commit/9fff06a2327fe569a62418eb2b65a0ec9e2e69f5), [`b8ab0b7`](https://github.com/equinor/fusion-framework/commit/b8ab0b72d422996d38fae3e6d82cecfa77686487), [`f382399`](https://github.com/equinor/fusion-framework/commit/f38239914070dce4f5701c09f6c28336ad5ed73a), [`15aaa87`](https://github.com/equinor/fusion-framework/commit/15aaa87e6a8b391c0672db0dcdca4c1cac3b50a7)]:
  - @equinor/fusion-framework-cli@13.1.0
  - @equinor/fusion-imports@1.1.9
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.2

## 1.0.1

### Patch Changes

- [#3898](https://github.com/equinor/fusion-framework/pull/3898) [`037e2e2`](https://github.com/equinor/fusion-framework/commit/037e2e29b6696e8925f054f5a1656ece24e55878) Thanks [@odinr](https://github.com/odinr)! - Add `@azure/search-documents` as a dependency to ensure it's automatically installed when users install the plugin. Previously, users had to manually install this peer dependency required by the AI module.

- Updated dependencies [[`037e2e2`](https://github.com/equinor/fusion-framework/commit/037e2e29b6696e8925f054f5a1656ece24e55878), [`528c7d7`](https://github.com/equinor/fusion-framework/commit/528c7d7f4fd93a72878e38843a2efb011a976ae6)]:
  - @equinor/fusion-framework-cli@13.0.1
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.1

## 1.0.0

### Major Changes

- [`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633) Thanks [@odinr](https://github.com/odinr)! - Add new AI indexing plugin package for document embedding and chunking utilities.

  This plugin extends the Fusion Framework CLI with comprehensive document embedding and indexing capabilities for building searchable vector stores from code and documentation.

  **Features:**
  - Document chunking and embedding generation
  - Git metadata extraction for context-aware embeddings
  - Markdown/MDX and TypeScript/TSX documentation parsing
  - File change tracking (new, modified, removed) via git diff
  - Batch operations for efficient vector store updates
  - Package metadata resolution
  - TSDoc extraction utilities
  - Dry-run mode for testing

  **Quick Usage:**
  1. Install the plugin:

  ```sh
  pnpm add -D @equinor/fusion-framework-cli-plugin-ai-index
  ```

  2. Configure in `fusion-cli.config.ts`:

  ```typescript
  import { defineFusionCli } from "@equinor/fusion-framework-cli";

  export default defineFusionCli(() => ({
    plugins: ["@equinor/fusion-framework-cli-plugin-ai-index"],
  }));
  ```

  3. Use the embeddings command:

  ```sh
  # Process all TypeScript and Markdown files
  ffc ai embeddings "*.ts" "*.md" "*.mdx"

  # Dry-run to preview what would be processed
  ffc ai embeddings --dry-run ./src

  # Process only changed files (git diff mode)
  ffc ai embeddings --diff

  # Clean and re-index all documents
  ffc ai embeddings --clean "*.ts"
  ```

  The plugin supports Azure OpenAI and Azure Cognitive Search configuration via command-line options or environment variables. Configure file patterns and chunking options via `fusion-ai.config.ts`.

### Patch Changes

- Updated dependencies [[`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633), [`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633), [`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633)]:
  - @equinor/fusion-framework-cli-plugin-ai-base@1.0.0
  - @equinor/fusion-framework-cli@13.0.0
  - @equinor/fusion-framework-module-ai@2.0.0
