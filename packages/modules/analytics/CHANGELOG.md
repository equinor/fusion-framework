# @equinor/fusion-framework-module-analytics

## 4.0.2-next.0

### Patch Changes

- 0f4a50a: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910
- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-context@9.1.3-next.0
  - @equinor/fusion-framework-module-http@9.0.1-next.0

## 3.1.16-next.1

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.
- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-module-app@8.4.0-next.1

## 3.1.16-next.0

### Patch Changes

- Updated dependencies [a86a017]
  - @equinor/fusion-framework-module-app@8.4.0-next.0

## 4.0.1

### Patch Changes

- 5a41e0c: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 4.0.0

### Major Changes

- 5f6fc9f: Migrate OpenTelemetry integration to SDK v3 (`@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, `@opentelemetry/exporter-logs-otlp-http@^0.302.0`) and `@opentelemetry/api@^1.10.0`, removing the deprecated `@opentelemetry/api-logs` dependency.
  
  **Breaking changes:**
  - `@equinor/fusion-framework-module-telemetry`: optional OTLP adapter `peerDependencies` now require `@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, and `@opentelemetry/exporter-logs-otlp-http@^0.302.0` (and `@opentelemetry/api-logs` is no longer required).
  - `@equinor/fusion-framework-module-analytics`: exported `FusionAnalyticsAdapter`, `FusionOTLPLogExporter`, and re-exported `OTLPLogExporter` now target OpenTelemetry SDK v3 and `@opentelemetry/api@^1.10.0`.
  
  **Migration:**
  - Upgrade any consumer-supplied OpenTelemetry log packages to SDK v3 (`@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, `@opentelemetry/exporter-logs-otlp-http@^0.302.0`) and `@opentelemetry/api@^1.10.0`.
  - Remove `@opentelemetry/api-logs` if it was installed only for the OTLP telemetry adapter.

### Patch Changes

- Updated dependencies [0e01ec4]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-app@8.3.2
  - @equinor/fusion-framework-module-context@9.1.2

## 3.1.15

### Patch Changes

- Updated dependencies [b344e3f]
- Updated dependencies [f317616]
  - @equinor/fusion-framework-module-http@9.0.0
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-context@9.1.1

## 3.1.14

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [de95578]
  - @equinor/fusion-framework-module@6.2.1
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-context@9.1.1
  - @equinor/fusion-framework-module-event@6.1.5
  - @equinor/fusion-framework-module-http@8.1.6
  - @equinor/fusion-observable@9.2.7

## 3.1.13

### Patch Changes

- e5180fc: Mark OTLP export requests with request-local diagnostic exclusion to prevent
  shared HTTP telemetry from observing its own export traffic. Concurrent business
  requests remain observable; no extra HTTP header or usage event is emitted.
  
  Ref: #5803.
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-app@8.3.0
  - @equinor/fusion-framework-module-context@9.1.0
  - @equinor/fusion-framework-module-event@6.1.4
  - @equinor/fusion-framework-module-http@8.1.5
  - @equinor/fusion-framework-module@6.2.0
  - @equinor/fusion-observable@9.2.6

## 3.1.13-next.0

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
  - @equinor/fusion-framework-module@6.2.0-next.1
  - @equinor/fusion-framework-module-app@8.3.0-next.1
  - @equinor/fusion-framework-module-context@9.1.0-next.1
  - @equinor/fusion-framework-module-event@6.1.4-next.1
  - @equinor/fusion-framework-module-http@8.1.5-next.1
  - @equinor/fusion-observable@9.2.6-next.0

## 3.1.12

### Patch Changes

- b5a3976: Internal: remove the unused `deepmerge` dependency.

## 3.1.12-next.0

### Patch Changes

- 6d7f155: Mark OTLP export requests with request-local diagnostic exclusion to prevent
  shared HTTP telemetry from observing its own export traffic. Concurrent business
  requests remain observable; no extra HTTP header or usage event is emitted.
  
  Ref: #5803.
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-app@8.3.0-next.0
  - @equinor/fusion-framework-module-context@9.1.0-next.0
  - @equinor/fusion-framework-module-event@6.1.4-next.0
  - @equinor/fusion-framework-module-http@8.1.5-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 3.1.11

### Patch Changes

- Updated dependencies [30d15f2]
- Updated dependencies [ea519ce]
  - @equinor/fusion-framework-module-context@9.0.3

## 3.1.10

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.
- Updated dependencies [72f0bdc]
- Updated dependencies [79014cd]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-module-app@8.2.2
  - @equinor/fusion-observable@9.2.5
  - @equinor/fusion-framework-module-event@6.1.3
  - @equinor/fusion-framework-module-http@8.1.4
  - @equinor/fusion-framework-module@6.1.6

## 3.1.9

### Patch Changes

- a23ec8a: Internal: update grouped dependencies: `@opentelemetry/api-logs` (`0.222.0` to `0.223.0`), `@opentelemetry/context-zone` (`2.11.0` to `2.12.0`), `@opentelemetry/core` (`2.11.0` to `2.12.0`), `@opentelemetry/exporter-logs-otlp-http` (`0.222.0` to `0.223.0`), `@opentelemetry/exporter-trace-otlp-http` (`0.222.0` to `0.223.0`), `@opentelemetry/instrumentation-document-load` (`0.67.0` to `0.68.0`), `@opentelemetry/instrumentation-fetch` (`0.222.0` to `0.223.0`), `@opentelemetry/instrumentation-xml-http-request` (`0.222.0` to `0.223.0`), `@opentelemetry/otlp-exporter-base` (`0.222.0` to `0.223.0`), `@opentelemetry/otlp-transformer` (`0.222.0` to `0.223.0`), `@opentelemetry/resources` (`2.11.0` to `2.12.0`), `@opentelemetry/sdk-logs` (`0.222.0` to `0.223.0`), `@opentelemetry/sdk-trace-web` (`2.11.0` to `2.12.0`).

## 3.1.8

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework-module-app@8.2.1
  - @equinor/fusion-framework-module-context@9.0.2
  - @equinor/fusion-framework-module-event@6.1.2
  - @equinor/fusion-framework-module-http@8.1.3
  - @equinor/fusion-framework-module@6.1.5
  - @equinor/fusion-observable@9.2.4

## 3.1.7

### Patch Changes

- efdf820: Link the analytics documentation to the new "Test analytics locally" guide, which explains how to check tracked features end-to-end with `ffc mock-server` and Playwright.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/2184

## 3.1.6

### Patch Changes

- d906127: Internal: bump `@opentelemetry/resources` from 2.10.0 to 2.11.0.

## 3.1.5

### Patch Changes

- @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-module-http@8.1.2

## 3.1.4

### Patch Changes

- Updated dependencies [f0e9cc0]
  - @equinor/fusion-observable@9.2.3

## 3.1.3

### Patch Changes

- Updated dependencies [e54d1ef]
  - @equinor/fusion-framework-module-app@8.2.0

## 3.1.2

### Patch Changes

- Updated dependencies [929b52c]
- Updated dependencies [9a9f107]
  - @equinor/fusion-framework-module-app@8.1.2

## 3.1.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-framework-module-app@8.1.1
  - @equinor/fusion-framework-module-context@9.0.1
  - @equinor/fusion-framework-module-event@6.1.1
  - @equinor/fusion-framework-module-http@8.1.1
  - @equinor/fusion-framework-module@6.1.4
  - @equinor/fusion-observable@9.2.2

## 3.1.0

### Minor Changes

- f663b46: Add `MockAnalyticsAdapter` and `./mock` subpath for asserting on tracked analytics events in tests.
  
  ```ts
  import { enableAnalytics } from '@equinor/fusion-framework-module-analytics';
  import { MockAnalyticsAdapter } from '@equinor/fusion-framework-module-analytics/mock';
  
  const recorder = new MockAnalyticsAdapter();
  
  enableAnalytics(configurator, (builder) => {
    builder.setAdapter('mock', async () => recorder);
  });
  
  // ... exercise the app under test, then assert:
  const event = await recorder.waitForAnalytic('button-click');
  expect(event.attributes?.section).toBe('header');
  ```
  
  ### `getAnalytics(matcher?)`
  
  Returns recorded events synchronously, filtered by an event name, an array of names, or a predicate. Omit the matcher to get every recorded event.
  
  ### `waitForAnalytic(matcher, options?)`
  
  Resolves with the first matching event, resolving immediately if one was already recorded, or waiting for a future one. Supports an optional `timeout` (ms) and `AbortSignal` so a test cannot hang indefinitely, and rejects if the adapter is disposed before a match occurs.

### Patch Changes

- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-observable@9.2.1
  - @equinor/fusion-framework-module-app@8.1.0
  - @equinor/fusion-framework-module-context@9.0.0
  - @equinor/fusion-framework-module-event@6.1.0
  - @equinor/fusion-framework-module-http@8.1.0
  - @equinor/fusion-framework-module@6.1.3

## 3.0.8

### Patch Changes

- Updated dependencies [6b449ae]
  - @equinor/fusion-observable@9.2.0

## 3.0.7

### Patch Changes

- Updated dependencies [4a00a7a]
  - @equinor/fusion-framework-module-app@8.0.5

## 3.0.6

### Patch Changes

- Updated dependencies [73bfe52]
  - @equinor/fusion-framework-module-context@8.0.3

## 3.0.5

### Patch Changes

- Updated dependencies [1b9d026]
- Updated dependencies [b92698d]
  - @equinor/fusion-framework-module-context@8.0.2
  - @equinor/fusion-framework-module@6.1.2

## 3.0.4

### Patch Changes

- de2b4fb: Added missing TSDoc comments on class fields flagged by the new `require-property-tsdoc` fusion-lint rule.
- Updated dependencies [de2b4fb]
  - @equinor/fusion-framework-module-app@8.0.4
  - @equinor/fusion-framework-module-http@8.0.5

## 3.0.3

### Patch Changes

- 6cca3e0: Internal: bump `@opentelemetry/api-logs`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/otlp-exporter-base`, `@opentelemetry/otlp-transformer`, `@opentelemetry/sdk-logs` from `0.220.0` to `0.221.0` and `@opentelemetry/resources` from `2.9.0` to `2.10.0`.

  `createOtlpNetworkExportDelegate` in `@opentelemetry/otlp-exporter-base@0.221.0` now requires an `ExporterMetrics` instance as its third argument. Updated `FusionOTLPLogExporter` to construct and pass one, matching the pattern used internally by the OpenTelemetry SDK's own OTLP log exporters.

## 3.0.2

### Patch Changes

- 80c3e4a: Internal: resolve fusion-lint warnings across the analytics module.
  - Added intent comments above control-flow and RxJS `.pipe()` chains that were missing them.
  - Added missing constructor and method TSDoc (including `@param`/`@returns` tags).
  - Split `extractAppMetadata.ts` and `extractContextMetadata.ts` so each export lives in its own file, satisfying the `single-export-per-file` rule while preserving existing TSDoc.
  - Replaced ad-hoc `@TODO` comments in `AnalyticsProvider` with references to [#5098](https://github.com/equinor/fusion-framework/issues/5098).

  No public API changes.

- 80c3e4a: Internal: renamed 45 source files across these packages to comply with the `filename-convention` lint rule (e.g. `AIConfigurator.ts` → `AiConfigurator.ts`, `BookmarkProvider.actions.ts` → `bookmark-actions.ts`, `errors/app-build-error.ts` → `errors/AppBuildError.ts`, `plugins/api/plugin.ts` → `plugins/api/ApiPlugin.ts`, `errors.ts` → `UnsupportedApiVersion.ts`, etc.). Also added `enable-signalr.ts` to the `filename-convention` exclude list since the suggested rename would incorrectly split the "SignalR" brand name. No public API changes.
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
  - @equinor/fusion-framework-module-app@8.0.3
  - @equinor/fusion-framework-module-context@8.0.1
  - @equinor/fusion-framework-module-event@6.0.1
  - @equinor/fusion-framework-module-http@8.0.4
  - @equinor/fusion-framework-module@6.1.1
  - @equinor/fusion-observable@9.1.1

## 3.0.1

### Patch Changes

- c424e43: Updated OpenTelemetry dependencies (`api-logs`, `exporter-logs-otlp-http`, `otlp-exporter-base`, `otlp-transformer`, `resources`, `sdk-logs`) from `^0.218.0` to `^0.220.0`.

## 3.0.0

### Patch Changes

- Updated dependencies [658af0e]
  - @equinor/fusion-observable@9.1.0
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.3

## 2.0.7

### Patch Changes

- Updated dependencies [418c14d]
  - @equinor/fusion-observable@9.0.3

## 2.0.6

### Patch Changes

- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [8dd9b9a]
  - @equinor/fusion-framework-module@6.1.0
  - @equinor/fusion-observable@9.0.2
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.2

## 2.0.5

### Patch Changes

- 5c1173d: Internal: bump opentelemetry group (@opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-http, @opentelemetry/otlp-exporter-base, @opentelemetry/otlp-transformer, @opentelemetry/sdk-logs) from 0.215.0 to 0.218.0 and @opentelemetry/resources from 2.7.0 to 2.7.1.

## 2.0.4

### Patch Changes

- f045ac0: Internal: upgrade `zod` from 4.3.6 to 4.4.3 to resolve validation issues; no public API changes.
- Updated dependencies [f045ac0]
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.1

## 2.0.3

### Patch Changes

- a6355fe: Internal: bump `uuid` from `13.0.0` to `14.0.0`.
- Updated dependencies [a6355fe]
  - @equinor/fusion-framework-module-app@8.0.1
  - @equinor/fusion-observable@9.0.1

## 2.0.2

### Patch Changes

- faaba9f: Internal: Bump OpenTelemetry dependencies from 0.214.0 to 0.215.0 (`@opentelemetry/api-logs`, `exporter-logs-otlp-http`, `otlp-exporter-base`, `otlp-transformer`, `sdk-logs`) and `@opentelemetry/resources` from 2.6.1 to 2.7.0.

## 2.0.1

### Patch Changes

- 3198879: Internal: update OpenTelemetry dependencies (0.213.x → 0.214.x, resources 2.6.0 → 2.6.1).

  Bumps all bundled OpenTelemetry packages used by the analytics module to the latest stable versions. Includes new features in the experimental packages (sampler and resource detection config, `OTEL_CONFIG_FILE` rename) and minor fixes. No changes to the public API surface of this module.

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

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-app@8.0.0
  - @equinor/fusion-framework-module-context@8.0.0
  - @equinor/fusion-framework-module-event@6.0.0
  - @equinor/fusion-framework-module-http@8.0.0
  - @equinor/fusion-observable@9.0.0

## 1.0.2

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- [#4066](https://github.com/equinor/fusion-framework/pull/4066) [`390b1b3`](https://github.com/equinor/fusion-framework/commit/390b1b3f014a8af9900a6589911f65f068a1e9c0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: update the analytics module OpenTelemetry logging packages to 0.212.x/2.5.1 for upstream exporter and resource handling fixes without changing the module API.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module-app@7.4.1
  - @equinor/fusion-framework-module-context@7.0.3
  - @equinor/fusion-framework-module-event@5.0.1
  - @equinor/fusion-framework-module-http@7.0.8
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-observable@8.5.8

## 1.0.1

### Patch Changes

- [#4149](https://github.com/equinor/fusion-framework/pull/4149) [`c0f86d0`](https://github.com/equinor/fusion-framework/commit/c0f86d00e939e00e08871aa6a7db3b51b7305220) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Fix `extractContextMetadata` to use nullish coalescing (`?? undefined`) for
  optional fields (`externalId`, `title`, `source`), ensuring `null` values from
  `ContextItem` are coerced to `undefined` to comply with the Zod context schema.

## 1.0.0

### Major Changes

- [#4119](https://github.com/equinor/fusion-framework/pull/4119) [`4e2ae5c`](https://github.com/equinor/fusion-framework/commit/4e2ae5cf55c4d7924d40f7cef0f0c563246132e8) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - `ContextSelectedCollector` now accepts an `AppModuleProvider` as a second
  constructor argument and includes the currently active application key
  (`appKey`) in the event attributes.

  This allows analytics consumers to correlate context-change events with the app
  that was active when the context switch occurred.

  **Breaking change for direct users of `ContextSelectedCollector`:** the
  constructor now requires a second argument:

  ```typescript
  // Before
  new ContextSelectedCollector(contextProvider);
  // After
  new ContextSelectedCollector(contextProvider, appProvider);
  ```

  The emitted event attributes schema is extended accordingly:

  ```typescript
  // attributes shape
  {
    previous: ContextMetadata | null | undefined;
    appKey?: string; // newly added — the appKey of the active app at the time of the context change
  }
  ```

## 0.3.0

### Minor Changes

- [#4103](https://github.com/equinor/fusion-framework/pull/4103) [`cb94ac2`](https://github.com/equinor/fusion-framework/commit/cb94ac24744304a5cf61fc6e19d4217c92fa8a5c) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Change the log processor from SimpleLogProcessor to BatchLogProcessor.

  This will accumulate all events happening within 5 seconds and send them as a
  batch. This will improve performance.

## 0.2.3

### Patch Changes

- Updated dependencies [[`1f5a8e4`](https://github.com/equinor/fusion-framework/commit/1f5a8e475ea30fa1e0f32c7dab885a5a42c50bba)]:
  - @equinor/fusion-framework-module-event@5.0.0
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-module-context@7.0.2

## 0.2.2

### Patch Changes

- [#3948](https://github.com/equinor/fusion-framework/pull/3948) [`62be8e9`](https://github.com/equinor/fusion-framework/commit/62be8e95e752e0237a15834facf3c01c7aaabc11) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: update OpenTelemetry dependencies to latest versions (api-logs, exporter-logs-otlp-http, otlp-exporter-base, otlp-transformer, resources, sdk-logs). Includes bug fixes for circular reference handling in logs and improved error retry logic. No public API changes.

- Updated dependencies [[`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620), [`122752b`](https://github.com/equinor/fusion-framework/commit/122752b075113b206583ec2c46240997162329b8)]:
  - @equinor/fusion-framework-module-app@7.3.0
  - @equinor/fusion-framework-module-event@4.4.1

## 0.2.1

### Patch Changes

- [#3866](https://github.com/equinor/fusion-framework/pull/3866) [`f70d66f`](https://github.com/equinor/fusion-framework/commit/f70d66f1bc826e614140adb2c6ee052f98e3b3da) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: Dedupe zod dependency to 4.3.5

  Deduplicated zod dependency to version 4.3.5 across all packages using `pnpm dedupe`. This aligns all packages (AI plugins upgraded from v3.25.76, other packages consolidated from v4.1.8/v4.1.11) to use the same latest stable version, improving consistency and reducing bundle size. All builds, tests, and linting pass successfully.

- Updated dependencies [[`f70d66f`](https://github.com/equinor/fusion-framework/commit/f70d66f1bc826e614140adb2c6ee052f98e3b3da)]:
  - @equinor/fusion-framework-module-app@7.2.2
  - @equinor/fusion-framework-module-http@7.0.6

## 0.2.0

### Minor Changes

- [#3849](https://github.com/equinor/fusion-framework/pull/3849) [`7caca57`](https://github.com/equinor/fusion-framework/commit/7caca573584ae4daedfb17e287d0329c2633771a) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - `trackFeature` now has an extra optional argument for passing additional analytics
  data.

  Example

  ```typescript
  const trackFeature = useTrackFeature();

  // Without extra data
  trackFeature("SomeComponent:loaded");

  // Send additional data
  trackFeature("some:feature:happened", {
    extra: "data",
    foo: "bar",
  });
  ```

## 0.1.1

### Patch Changes

- [#3845](https://github.com/equinor/fusion-framework/pull/3845) [`5114ac4`](https://github.com/equinor/fusion-framework/commit/5114ac4f71a60935d0194b9b2766f95adff0ba1e) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Fix tsconfig references

- Updated dependencies [[`5114ac4`](https://github.com/equinor/fusion-framework/commit/5114ac4f71a60935d0194b9b2766f95adff0ba1e)]:
  - @equinor/fusion-framework-module-app@7.2.1

## 0.1.0

### Minor Changes

- [#3842](https://github.com/equinor/fusion-framework/pull/3842) [`d38cd60`](https://github.com/equinor/fusion-framework/commit/d38cd60472380d60282c2a5672dc6e3bba3e7ca9) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add module fusion-framework-module-analytics

### Patch Changes

- Updated dependencies [[`d38cd60`](https://github.com/equinor/fusion-framework/commit/d38cd60472380d60282c2a5672dc6e3bba3e7ca9)]:
  - @equinor/fusion-framework-module-app@7.2.0
