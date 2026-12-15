# Change Log

## 13.3.5-next.0

### Patch Changes

- 0f4a50a: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910
- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework@9.1.5-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0
  - @equinor/fusion-framework-module-bookmark@4.2.3-next.0
  - @equinor/fusion-framework-module-state@2.1.4-next.0
  - @equinor/fusion-framework-module-msal@12.1.3-next.0
  - @equinor/fusion-framework-module-http@9.0.1-next.0

## 13.3.3-next.1

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.
- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-module-app@8.4.0-next.1

## 13.3.3-next.0

### Patch Changes

- Updated dependencies [a86a017]
  - @equinor/fusion-framework-module-app@8.4.0-next.0

## 13.3.4

### Patch Changes

- 5a41e0c: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 13.3.3

### Patch Changes

- Updated dependencies [a9c9dfa]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-module-msal@12.1.2
  - @equinor/fusion-framework-module-telemetry@9.0.0
  - @equinor/fusion-framework@9.1.3
  - @equinor/fusion-framework-module-app@8.3.2

## 13.3.2

### Patch Changes

- Updated dependencies [b344e3f]
- Updated dependencies [f317616]
  - @equinor/fusion-framework-module-http@9.0.0
  - @equinor/fusion-framework@9.1.2
  - @equinor/fusion-framework-module-app@8.3.1

## 13.3.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [de95578]
  - @equinor/fusion-framework@9.1.1
  - @equinor/fusion-framework-module@6.2.1
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-event@6.1.5
  - @equinor/fusion-framework-module-http@8.1.6
  - @equinor/fusion-framework-module-msal@12.1.1
  - @equinor/fusion-framework-module-telemetry@8.0.1

## 13.3.0

### Minor Changes

- e5180fc: Preserve app identity on built-in operational records through framework relays,
  using the generic telemetry host fields: source kind `app`, with the manifest key and
  build version as `hostName` and `hostVersion`. Report sanitized pre-provider
  configuration failures to an eligible parent without replacing the original
  application error or creating an exporter.
  
  Ref: #5803.

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework@9.1.0
  - @equinor/fusion-framework-module-app@8.3.0
  - @equinor/fusion-framework-module-event@6.1.4
  - @equinor/fusion-framework-module-http@8.1.5
  - @equinor/fusion-framework-module-msal@12.1.0
  - @equinor/fusion-framework-module-telemetry@8.0.0
  - @equinor/fusion-framework-module@6.2.0

## 13.3.0-next.3

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework@9.1.0-next.3
  - @equinor/fusion-framework-module@6.2.0-next.1
  - @equinor/fusion-framework-module-app@8.3.0-next.1
  - @equinor/fusion-framework-module-event@6.1.4-next.1
  - @equinor/fusion-framework-module-http@8.1.5-next.1
  - @equinor/fusion-framework-module-msal@12.1.0-next.1
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.4

## 13.3.0-next.2

### Patch Changes

- Updated dependencies [a27f40f]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.3
  - @equinor/fusion-framework@9.1.0-next.2

## 13.3.0-next.1

### Patch Changes

- Updated dependencies
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.2
  - @equinor/fusion-framework@9.1.0-next.1

## 13.3.0-next.0

### Minor Changes

- 6d7f155: Preserve app identity on built-in operational records through framework relays,
  using the generic telemetry host fields: source kind `app`, with the manifest key and
  build version as `hostName` and `hostVersion`. Report sanitized pre-provider
  configuration failures to an eligible parent without replacing the original
  application error or creating an exporter.
  
  Ref: #5803.

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [d8b1f10]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework@9.1.0-next.0
  - @equinor/fusion-framework-module-app@8.3.0-next.0
  - @equinor/fusion-framework-module-bookmark@4.2.0-next.0
  - @equinor/fusion-framework-module-event@6.1.4-next.0
  - @equinor/fusion-framework-module-http@8.1.5-next.0
  - @equinor/fusion-framework-module-msal@12.1.0-next.0
  - @equinor/fusion-framework-module-state@2.1.0-next.0
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 13.2.2

### Patch Changes

- Updated dependencies [b5a3976]
  - @equinor/fusion-framework-module-telemetry@7.2.3
  - @equinor/fusion-framework@9.0.7

## 13.2.1

### Patch Changes

- @equinor/fusion-framework@9.0.6

## 13.2.0

### Minor Changes

- 0ea9997: Identify the calling app on outgoing HTTP requests.
  
  App HTTP clients now send `x-fusion-app`, `x-fusion-app-version` and `x-fusion-framework-version`, so backend telemetry (`fusion.app`) can attribute traffic and errors to a specific app. By default, the headers only go to the portal origin and to Fusion service-discovery hosts. Requests to other origins are unchanged, so APIs that don't allow the headers see no new CORS preflight. Startup never waits more than two seconds on service discovery for this.
  
  Use `configurator.configureAppIdentification()` to opt in more origins or to turn identification off:
  
  ```ts
  configurator.configureAppIdentification({ allowedOrigins: ['https://my-backend.example.com'] });
  configurator.configureAppIdentification({ enabled: false });
  ```
  
  Resolves equinor/fusion-core-tasks#2385

## 13.1.11

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.
- Updated dependencies [72f0bdc]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-module-app@8.2.2
  - @equinor/fusion-framework@9.0.5
  - @equinor/fusion-framework-module-event@6.1.3
  - @equinor/fusion-framework-module-http@8.1.4
  - @equinor/fusion-framework-module@6.1.6
  - @equinor/fusion-framework-module-telemetry@7.2.2

## 13.1.10

### Patch Changes

- @equinor/fusion-framework@9.0.4

## 13.1.9

### Patch Changes

- 579ad43: Clarify that ordinary portal-hosted apps, including Roles V2 consumers, inherit portal authentication through the app bootstrap's default MSAL registration and version-compatible parent proxy. Add real Roles-client regression coverage for inherited auth, custom-provider precedence, account switching and sign-out; runtime behavior is unchanged.
  
  Refs #5723.
- Updated dependencies [a23ec8a]
  - @equinor/fusion-framework-module-telemetry@7.2.1
  - @equinor/fusion-framework@9.0.3

## 13.1.8

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [78aa819]
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework@9.0.2
  - @equinor/fusion-framework-module-app@8.2.1
  - @equinor/fusion-framework-module-event@6.1.2
  - @equinor/fusion-framework-module-msal@12.0.1
  - @equinor/fusion-framework-module-telemetry@7.2.0
  - @equinor/fusion-framework-module-http@8.1.3
  - @equinor/fusion-framework-module@6.1.5

## 13.1.7

### Patch Changes

- Updated dependencies [43bc1f0]
  - @equinor/fusion-framework@9.0.1

## 13.1.6

### Patch Changes

- Updated dependencies [c1924f9]
- Updated dependencies [c1924f9]
  - @equinor/fusion-framework@9.0.0
  - @equinor/fusion-framework-module-msal@12.0.0
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-module-http@8.1.2

## 13.1.5

### Patch Changes

- @equinor/fusion-framework-module-telemetry@7.1.2
  - @equinor/fusion-framework@8.1.4

## 13.1.4

### Patch Changes

- Updated dependencies [e54d1ef]
- Updated dependencies [68a4439]
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-module-msal@11.0.3
  - @equinor/fusion-framework@8.1.3

## 13.1.3

### Patch Changes

- Updated dependencies [929b52c]
- Updated dependencies [9a9f107]
  - @equinor/fusion-framework-module-app@8.1.2

## 13.1.2

### Patch Changes

- Updated dependencies [86346d6]
  - @equinor/fusion-framework-module-msal@11.0.2
  - @equinor/fusion-framework@8.1.2

## 13.1.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-framework@8.1.1
  - @equinor/fusion-framework-module-app@8.1.1
  - @equinor/fusion-framework-module-event@6.1.1
  - @equinor/fusion-framework-module-http@8.1.1
  - @equinor/fusion-framework-module@6.1.4
  - @equinor/fusion-framework-module-msal@11.0.1
  - @equinor/fusion-framework-module-telemetry@7.1.1

## 13.1.0

### Minor Changes

- f663b46: `enableAppManifestMock` accepts an optional third `assetUri` argument, overriding the base URI a loaded app's script is imported from — useful for tests that dynamically import a real fixture script. `env.config` is now optional; when omitted, a trivial `AppConfig` is used so `App.initialize()` can still resolve.
- f663b46: Add a `./mock` entry point: `mockAppModules` runs an application's real module pipeline — the real `event`/`http`/`msal` modules, the real `AppConfigurator` configuration pipeline and real lifecycle — against a mocked parent Fusion instance, so a test exercises the wiring an application actually depends on instead of a reimplementation of it.
  
  ```ts
  import { mockAppModules } from '@equinor/fusion-framework-app/mock';
  
  const manifest = { appKey: 'my-app', displayName: 'My App', description: 'My app', type: 'standalone' } as const;
  const modules = await mockAppModules(undefined, { manifest });
  ```
  
  `enableAppManifestMock` registers the `app` module on a parent `mockFramework` configurator, serving an app's own manifest and config while delegating every other request to whatever service discovery (or a pre-configured http client) would really resolve. `mockAppModules` uses it to build its zero-configuration default parent; call it directly when a test needs to customize `serviceDiscovery` first.
  
  Restructured `README.md` into an entry point pointing at `docs/http-clients.md`, `docs/bookmarks.md` and `docs/testing.md`, matching the convention already used by `@equinor/fusion-framework-module-http` and `@equinor/fusion-framework-module-msal`.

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
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-framework@8.1.0
  - @equinor/fusion-framework-module-msal@11.0.0
  - @equinor/fusion-framework-module-app@8.1.0
  - @equinor/fusion-framework-module-event@6.1.0
  - @equinor/fusion-framework-module-http@8.1.0
  - @equinor/fusion-framework-module-telemetry@7.1.0
  - @equinor/fusion-framework-module@6.1.3

## 13.0.3

### Patch Changes

- @equinor/fusion-framework-module-telemetry@7.0.3
  - @equinor/fusion-framework@8.0.16

## 13.0.2

### Patch Changes

- Updated dependencies [4a00a7a]
  - @equinor/fusion-framework-module-app@8.0.5

## 13.0.1

### Patch Changes

- @equinor/fusion-framework@8.0.15

## 13.0.0

### Patch Changes

- Updated dependencies [55c95fa]
- Updated dependencies [46f53ca]
  - @equinor/fusion-framework-module-state@2.0.0
  - @equinor/fusion-framework@8.0.14

## 12.0.0

### Minor Changes

- b92698d: Add state management module support to @equinor/fusion-framework-app

  This change introduces comprehensive state management capabilities to the app package, allowing developers to easily enable persistent state storage in their Fusion applications.

  **Features**

  - **State Module Enabler**: Added `enableState` function that configures the state module with PouchDB storage
  - **Package Exports**: Added new export path `./enable-state` for the state enabler function
  - **Type Definitions**: Added typesVersions support for the new state enabler
  - **Peer Dependencies**: Added `@equinor/fusion-framework-module-state` as an optional peer dependency
  - **Storage Configuration**: Automatic app-scoped storage with key prefixing to prevent state collisions

  **Usage**

  Applications can now enable state management by:

  ```typescript
  import { enableState } from "@equinor/fusion-framework-app/enable-state";

  export const configure = (configurator) => {
    enableState(configurator);
  };
  ```

  The state module provides persistent storage with automatic app-key scoping and uses PouchDB for reliable data persistence across browser sessions.

  **Note**: Applications must install `@equinor/fusion-framework-module-state` to use this functionality.

### Patch Changes

- Updated dependencies [0d6ef3a]
- Updated dependencies [020d9e5]
- Updated dependencies [0d9d876]
- Updated dependencies [05586e7]
- Updated dependencies [b92698d]
- Updated dependencies [b92698d]
  - @equinor/fusion-framework-module-state@1.0.0
  - @equinor/fusion-framework-module@6.1.2
  - @equinor/fusion-framework@8.0.13
  - @equinor/fusion-framework-module-telemetry@7.0.2

## 11.0.12

### Patch Changes

- Updated dependencies [de2b4fb]
  - @equinor/fusion-framework-module-app@8.0.4
  - @equinor/fusion-framework-module-http@8.0.5
  - @equinor/fusion-framework@8.0.12

## 11.0.11

### Patch Changes

- 80c3e4a: Internal: reference tracking issues (#5060, #5061) in existing TODO comments to satisfy fusion-lint's `no-todo-without-issue` rule; no behavior changes.
- 80c3e4a: Internal: resolve `noExplicitAny`/`noConfusingVoidType` Biome warnings in `AppConfigurator.useFrameworkServiceClient`'s options widening and the `AppRenderFn` callback return-type union, using explanatory `biome-ignore` comments. No public API or behavior change.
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
  - @equinor/fusion-framework@8.0.11
  - @equinor/fusion-framework-module-app@8.0.3
  - @equinor/fusion-framework-module-event@6.0.1
  - @equinor/fusion-framework-module-http@8.0.4
  - @equinor/fusion-framework-module-msal@10.0.2
  - @equinor/fusion-framework-module@6.1.1
  - @equinor/fusion-framework-module-telemetry@7.0.1

## 11.0.10

### Patch Changes

- Updated dependencies [7508555]
  - @equinor/fusion-framework-module-msal@10.0.1
  - @equinor/fusion-framework@8.0.10

## 11.0.9

### Patch Changes

- @equinor/fusion-framework-module-telemetry@7.0.0
- @equinor/fusion-framework@8.0.9
- @equinor/fusion-framework-module-msal@10.0.0
- @equinor/fusion-framework-module-app@8.0.2
- @equinor/fusion-framework-module-http@8.0.3

## 11.0.8

### Patch Changes

- @equinor/fusion-framework-module-telemetry@6.0.1
- @equinor/fusion-framework@8.0.8

## 11.0.7

### Patch Changes

- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
  - @equinor/fusion-framework-module@6.1.0
  - @equinor/fusion-framework@8.0.7
  - @equinor/fusion-framework-module-telemetry@6.0.0
  - @equinor/fusion-framework-module-msal@9.0.0
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.2

## 11.0.6

### Patch Changes

- Updated dependencies [730d51a]
  - @equinor/fusion-framework-module-msal@8.0.5
  - @equinor/fusion-framework@8.0.6

## 11.0.5

### Patch Changes

- Updated dependencies [f045ac0]
- Updated dependencies [f045ac0]
  - @equinor/fusion-framework-module-msal@8.0.4
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.1
  - @equinor/fusion-framework-module-telemetry@5.0.2
  - @equinor/fusion-framework@8.0.5

## 11.0.4

### Patch Changes

- Updated dependencies [51e6e50]
  - @equinor/fusion-framework-module-msal@8.0.3
  - @equinor/fusion-framework@8.0.4

## 11.0.3

### Patch Changes

- Updated dependencies [a6355fe]
  - @equinor/fusion-framework-module-app@8.0.1
  - @equinor/fusion-framework-module-telemetry@5.0.1
  - @equinor/fusion-framework@8.0.3

## 11.0.2

### Patch Changes

- Updated dependencies [02a5859]
  - @equinor/fusion-framework-module-msal@8.0.2
  - @equinor/fusion-framework@8.0.2

## 11.0.1

### Patch Changes

- Updated dependencies [244b995]
  - @equinor/fusion-framework-module-msal@8.0.1
  - @equinor/fusion-framework@8.0.1

## 11.0.0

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

- aaa3f74: fix(security): address undici multiple vulnerabilities (CVE-2026-1524, 1527, 1528, 2581)

  Upgrade undici from 7.22.0 to 7.24.3 to fix multiple security vulnerabilities affecting WebSocket parsing, HTTP header validation, and request deduplication:
  - **CVE-2026-1528** (HIGH): WebSocket 64-bit length integer overflow causing process crash
  - **CVE-2026-1524** (MODERATE): HTTP/1.1 response field header injection
  - **CVE-2026-1527** (MODERATE): CRLF injection via upgrade option enabling protocol smuggling
  - **CVE-2026-2581** (MODERATE): Unbounded memory consumption in deduplication handler

  These are non-breaking security patches that harden undici against untrusted upstream endpoints and malicious WebSocket frames.

  **Advisories**: GHSA-f269-vfmq-vjvj, GHSA-v9p9-hfj2-hcw8, GHSA-4992-7rv2-5pvq, GHSA-phc3-fgpg-7m6h
  **Fixed in**: undici 7.24.0+ (deployed 7.24.3)

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [aaa3f74]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework@8.0.0
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-app@8.0.0
  - @equinor/fusion-framework-module-bookmark@4.0.0
  - @equinor/fusion-framework-module-event@6.0.0
  - @equinor/fusion-framework-module-http@8.0.0
  - @equinor/fusion-framework-module-msal@8.0.0
  - @equinor/fusion-framework-module-telemetry@5.0.0

## 10.4.9

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581), [`db8fa81`](https://github.com/equinor/fusion-framework/commit/db8fa8134b77a628b15e06f7f72b50f04ef97458)]:
  - @equinor/fusion-framework@7.4.13
  - @equinor/fusion-framework-module-app@7.4.1
  - @equinor/fusion-framework-module-bookmark@3.0.6
  - @equinor/fusion-framework-module-event@5.0.1
  - @equinor/fusion-framework-module-http@7.0.8
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-framework-module-msal@7.3.1
  - @equinor/fusion-framework-module-telemetry@4.6.4

## 10.4.8

### Patch Changes

- Updated dependencies [[`ec7d2ce`](https://github.com/equinor/fusion-framework/commit/ec7d2ce0ed3f1d447b8cf410d2ef94fb1b557bbb)]:
  - @equinor/fusion-framework-module-msal@7.3.0
  - @equinor/fusion-framework@7.4.12

## 10.4.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.4.11

## 10.4.6

### Patch Changes

- Updated dependencies [[`c8e27eb`](https://github.com/equinor/fusion-framework/commit/c8e27eb3a119b4077effe20a10dfb2dfd3dc865e)]:
  - @equinor/fusion-framework-module-msal@7.2.2
  - @equinor/fusion-framework@7.4.10

## 10.4.5

### Patch Changes

- Updated dependencies [[`1594ed8`](https://github.com/equinor/fusion-framework/commit/1594ed879579d0db6e42c5052a33174f7bf9346c), [`1594ed8`](https://github.com/equinor/fusion-framework/commit/1594ed879579d0db6e42c5052a33174f7bf9346c)]:
  - @equinor/fusion-framework-module-msal@7.2.1
  - @equinor/fusion-framework@7.4.9

## 10.4.4

### Patch Changes

- Updated dependencies [[`dcf51aa`](https://github.com/equinor/fusion-framework/commit/dcf51aa87ac79200893ec4909632554464e75055)]:
  - @equinor/fusion-framework-module-msal@7.2.0
  - @equinor/fusion-framework@7.4.8

## 10.4.3

### Patch Changes

- Updated dependencies [[`0b34d5d`](https://github.com/equinor/fusion-framework/commit/0b34d5d895c740a77fc995abeca910fdca1cf633)]:
  - @equinor/fusion-framework-module-msal@7.1.0
  - @equinor/fusion-framework@7.4.7

## 10.4.2

### Patch Changes

- [#4022](https://github.com/equinor/fusion-framework/pull/4022) [`1b62bd9`](https://github.com/equinor/fusion-framework/commit/1b62bd99410265aff08a3f77996d456d49bfc23d) Thanks [@odinr](https://github.com/odinr)! - Internal: simplify endpoint configuration in AppConfigurator to use direct property access via destructuring.

  ```typescript
  // Simplified from complex conditional to simple destructuring
  const { endpoints = {} } = this.env.config ?? {};
  ```

  Resolves: equinor/fusion#792

## 10.4.1

### Patch Changes

- Updated dependencies [[`21458e5`](https://github.com/equinor/fusion-framework/commit/21458e5e7585f0bf266c66d6f4135396fd7c1529)]:
  - @equinor/fusion-framework-module-telemetry@4.6.3
  - @equinor/fusion-framework@7.4.6

## 10.4.0

### Minor Changes

- [#3995](https://github.com/equinor/fusion-framework/pull/3995) [`434ce70`](https://github.com/equinor/fusion-framework/commit/434ce707d237b399f8438eebe742641b2a81b11f) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add support for session overridden service discovery endpoints

  Checks `overriddenServiceDiscoveryUrls` in session storage.

  The serviceName is looked up in ServiceDiscovery.
  User can override url and scopes with session values.
  App can override url and scopes with app config.

  Priority:
  1. Session overrides
  2. AppConfig
  3. ServiceDiscovery

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.4.5

## 10.3.2

### Patch Changes

- Updated dependencies [[`1f5a8e4`](https://github.com/equinor/fusion-framework/commit/1f5a8e475ea30fa1e0f32c7dab885a5a42c50bba)]:
  - @equinor/fusion-framework-module-event@5.0.0
  - @equinor/fusion-framework@7.4.4
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-module-bookmark@3.0.5
  - @equinor/fusion-framework-module-telemetry@4.6.2

## 10.3.1

### Patch Changes

- Updated dependencies [[`cb37cae`](https://github.com/equinor/fusion-framework/commit/cb37cae45e06778e8d1ea20faed31b582e49fcae)]:
  - @equinor/fusion-framework-module-msal@7.0.0
  - @equinor/fusion-framework@7.4.3
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-module-http@7.0.7

## 10.3.0

### Minor Changes

- [#3961](https://github.com/equinor/fusion-framework/pull/3961) [`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add possibility to configure and override service-discovery in AppConfig.

  Allows developers to define overrides in `app.config.[ENV].ts`:

  ```typescript
  export default defineAppConfig(() => ({
    endpoints: {
      admin: {
        url: "MY_OVERRIDDEN_URL", // e.g. an url to a PR-environment
        scopes: [],
      },
    },
  }));
  ```

### Patch Changes

- Updated dependencies [[`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620), [`122752b`](https://github.com/equinor/fusion-framework/commit/122752b075113b206583ec2c46240997162329b8)]:
  - @equinor/fusion-framework-module-app@7.3.0
  - @equinor/fusion-framework-module-event@4.4.1

## 10.2.1

### Patch Changes

- [#3845](https://github.com/equinor/fusion-framework/pull/3845) [`5114ac4`](https://github.com/equinor/fusion-framework/commit/5114ac4f71a60935d0194b9b2766f95adff0ba1e) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Fix tsconfig references

- Updated dependencies [[`5114ac4`](https://github.com/equinor/fusion-framework/commit/5114ac4f71a60935d0194b9b2766f95adff0ba1e)]:
  - @equinor/fusion-framework-module-app@7.2.1

## 10.2.0

### Minor Changes

- [#3842](https://github.com/equinor/fusion-framework/pull/3842) [`d38cd60`](https://github.com/equinor/fusion-framework/commit/d38cd60472380d60282c2a5672dc6e3bba3e7ca9) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add module fusion-framework-module-analytics

### Patch Changes

- Updated dependencies [[`d38cd60`](https://github.com/equinor/fusion-framework/commit/d38cd60472380d60282c2a5672dc6e3bba3e7ca9)]:
  - @equinor/fusion-framework-module-app@7.2.0

## 10.1.2

### Patch Changes

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-module-http@7.0.5
  - @equinor/fusion-framework@7.4.2
  - @equinor/fusion-framework-module-telemetry@4.4.0
  - @equinor/fusion-framework-module-msal@6.0.0
  - @equinor/fusion-framework-module-app@7.1.0

## 10.1.1

### Patch Changes

- [#3590](https://github.com/equinor/fusion-framework/pull/3590) [`0bc6b38`](https://github.com/equinor/fusion-framework/commit/0bc6b38e61c98a2f9dea7b55fa9983f268f860be) Thanks [@odinr](https://github.com/odinr)! - Internal: Add static className properties to configurator classes (ModulesConfigurator, FrameworkConfigurator, AppConfigurator) to prevent constructor name mangling during compilation and ensure proper event naming.

- Updated dependencies [[`dcdec9f`](https://github.com/equinor/fusion-framework/commit/dcdec9f87d591781d11db34c24e6bf85de3a3f48), [`6900d98`](https://github.com/equinor/fusion-framework/commit/6900d98142c84f4703095f8d03b09af57a1d7d2e), [`e1a94c5`](https://github.com/equinor/fusion-framework/commit/e1a94c5a1df4ac2ec92ed25b75648397a3dbfa7b), [`e1a94c5`](https://github.com/equinor/fusion-framework/commit/e1a94c5a1df4ac2ec92ed25b75648397a3dbfa7b), [`31e2581`](https://github.com/equinor/fusion-framework/commit/31e2581fca2765dc7caf54f74db3db51020b53b7), [`0bc6b38`](https://github.com/equinor/fusion-framework/commit/0bc6b38e61c98a2f9dea7b55fa9983f268f860be)]:
  - @equinor/fusion-framework-module-event@4.4.0
  - @equinor/fusion-framework-module-http@7.0.3
  - @equinor/fusion-framework-module@5.0.4
  - @equinor/fusion-framework-module-msal@5.1.1
  - @equinor/fusion-framework-module-telemetry@4.3.0
  - @equinor/fusion-framework@7.4.1

## 10.1.0

### Minor Changes

- [#3493](https://github.com/equinor/fusion-framework/pull/3493) [`9f5de98`](https://github.com/equinor/fusion-framework/commit/9f5de9844181b8bc2d770032ff3b1709e87c7c21) Thanks [@odinr](https://github.com/odinr)! - Add telemetry integration to app configurator.
  - Add telemetry module dependency to enable telemetry collection
  - Configure telemetry in app module configurator with metadata extraction from app manifest
  - Add event mapping to prefix configurator events with `AppConfigurator::` namespace
  - Set default telemetry scope to `['app']` for app-specific telemetry
  - Remove unused ModuleConsoleLogger import in favor of telemetry logging

  This enables applications to collect telemetry data from module configuration events and app lifecycle.

  resolves: [#3486](https://github.com/equinor/fusion-framework/issues/3486)

### Patch Changes

- [#3490](https://github.com/equinor/fusion-framework/pull/3490) [`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1) Thanks [@odinr](https://github.com/odinr)! - Remove explicit logger initialization from configurator constructors in favor of telemetry.
  - Removed `this.logger = new ModuleConsoleLogger(...)` from FrameworkConfigurator, AppConfigurator, and WidgetConfigurator constructors
  - Logger functionality will be handled through telemetry module with console logging adapter

  This prepares the configurators to use telemetry for logging instead of direct console logger initialization.

- Updated dependencies [[`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1), [`a66d70a`](https://github.com/equinor/fusion-framework/commit/a66d70a9fa40ab14f2534be4f22b6d1f602097a0), [`7ba4713`](https://github.com/equinor/fusion-framework/commit/7ba47139a8d7cfbb757bd4626425c611e22c2126), [`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1), [`4e78565`](https://github.com/equinor/fusion-framework/commit/4e7856590f73fee840b065a0e4d89962e167ed9e), [`0bad642`](https://github.com/equinor/fusion-framework/commit/0bad642205a7f780dcb6685243102b65b3755fa2), [`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1)]:
  - @equinor/fusion-framework@7.4.0
  - @equinor/fusion-framework-module-http@7.0.2
  - @equinor/fusion-framework-module@5.0.3
  - @equinor/fusion-framework-module-telemetry@4.2.0
  - @equinor/fusion-framework-module-app@7.0.2
  - @equinor/fusion-framework-module-bookmark@3.0.2

## 10.0.0

### Patch Changes

- Updated dependencies [[`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295)]:
  - @equinor/fusion-framework-module-app@7.0.0
  - @equinor/fusion-framework-module-bookmark@3.0.0
  - @equinor/fusion-framework-module-http@7.0.0
  - @equinor/fusion-framework-module-msal@5.0.0
  - @equinor/fusion-framework@7.3.19

## 9.3.22

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module-bookmark@2.2.0
  - @equinor/fusion-framework-module-http@6.3.4
  - @equinor/fusion-framework-module@5.0.0
  - @equinor/fusion-framework-module-app@6.1.17
  - @equinor/fusion-framework-module-msal@4.0.8
  - @equinor/fusion-framework@7.3.17
  - @equinor/fusion-framework-module-event@4.3.7

## 9.3.21

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.3.16
  - @equinor/fusion-framework-module-bookmark@2.1.15

## 9.3.20

### Patch Changes

- Updated dependencies [[`0bdd7f4`](https://github.com/equinor/fusion-framework/commit/0bdd7f4c3f166421b7703c374821b52a578a24e6)]:
  - @equinor/fusion-framework-module-bookmark@2.1.15

## 9.3.19

### Patch Changes

- Updated dependencies [[`9982c09`](https://github.com/equinor/fusion-framework/commit/9982c096f57e7928dbb65b3ca1d647646852963f)]:
  - @equinor/fusion-framework-module-bookmark@2.1.14

## 9.3.18

### Patch Changes

- Updated dependencies [[`9cc3adc`](https://github.com/equinor/fusion-framework/commit/9cc3adcf502a3488a80c7a9b2a71eae0910a7b9f)]:
  - @equinor/fusion-framework-module-bookmark@2.1.13

## 9.3.17

### Patch Changes

- [#3088](https://github.com/equinor/fusion-framework/pull/3088) [`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d) Thanks [@eikeland](https://github.com/eikeland)! - chore: update package typesVersions
  - Updated package.json typesVersions.
  - Ensures backward compatibility with older node versions.
  - Ensured consistency with workspace and repository configuration.

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-module-bookmark@2.1.12
  - @equinor/fusion-framework-module-http@6.3.3
  - @equinor/fusion-framework-module-msal@4.0.7
  - @equinor/fusion-framework-module-app@6.1.16
  - @equinor/fusion-framework@7.3.15

## 9.3.16

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@6.1.15
  - @equinor/fusion-framework-module-bookmark@2.1.11
  - @equinor/fusion-framework@7.3.14

## 9.3.15

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@6.1.14
  - @equinor/fusion-framework-module-bookmark@2.1.10
  - @equinor/fusion-framework@7.3.13

## 9.3.14

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.3.12
  - @equinor/fusion-framework-module-bookmark@2.1.9

## 9.3.13

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module@4.4.2
  - @equinor/fusion-framework-module-event@4.3.6
  - @equinor/fusion-framework-module-app@6.1.13
  - @equinor/fusion-framework-module-bookmark@2.1.9
  - @equinor/fusion-framework@7.3.11
  - @equinor/fusion-framework-module-http@6.3.2
  - @equinor/fusion-framework-module-msal@4.0.6

## 9.3.12

### Patch Changes

- [#3054](https://github.com/equinor/fusion-framework/pull/3054) [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add typesVersions from package.json files

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1
  - @equinor/fusion-framework-module-bookmark@2.1.8
  - @equinor/fusion-framework-module-event@4.3.5
  - @equinor/fusion-framework-module-http@6.3.1
  - @equinor/fusion-framework-module-msal@4.0.5
  - @equinor/fusion-framework-module-app@6.1.12
  - @equinor/fusion-framework@7.3.10

## 9.3.11

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42), [`7a0a510`](https://github.com/equinor/fusion-framework/commit/7a0a510e0af1f0769c596e1b9aaa391250efd95d)]:
  - @equinor/fusion-framework-module@4.4.0
  - @equinor/fusion-framework-module-http@6.3.0
  - @equinor/fusion-framework@7.3.9
  - @equinor/fusion-framework-module-app@6.1.11
  - @equinor/fusion-framework-module-bookmark@2.1.7
  - @equinor/fusion-framework-module-event@4.3.4
  - @equinor/fusion-framework-module-msal@4.0.4

## 9.3.10

### Patch Changes

- [#3012](https://github.com/equinor/fusion-framework/pull/3012) [`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43) Thanks [@odinr](https://github.com/odinr)! - removed `typesVersions` from packages, since we no longer support TS < 4.7, also corrected `types` path in package.json

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module-bookmark@2.1.6
  - @equinor/fusion-framework-module@4.3.8
  - @equinor/fusion-framework-module-event@4.3.3
  - @equinor/fusion-framework-module-http@6.2.5
  - @equinor/fusion-framework-module-msal@4.0.3
  - @equinor/fusion-framework-module-app@6.1.10
  - @equinor/fusion-framework@7.3.8

## 9.3.9

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.3.7
  - @equinor/fusion-framework-module-bookmark@2.1.5

## 9.3.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.5
  - @equinor/fusion-framework@7.3.6
  - @equinor/fusion-framework-module-app@6.1.9

## 9.3.7

### Patch Changes

- Updated dependencies [[`88aab5c`](https://github.com/equinor/fusion-framework/commit/88aab5c50c3ae77d80ce420902db0ba843a8d85f), [`e164abc`](https://github.com/equinor/fusion-framework/commit/e164abcf52ff84d181ed5406d2a28441d54da9a8)]:
  - @equinor/fusion-framework-module-bookmark@2.1.4
  - @equinor/fusion-framework-module-http@6.2.4
  - @equinor/fusion-framework@7.3.5
  - @equinor/fusion-framework-module-app@6.1.8

## 9.3.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.3.4
  - @equinor/fusion-framework-module-bookmark@2.1.3

## 9.3.5

### Patch Changes

- Updated dependencies [[`e3de5fa`](https://github.com/equinor/fusion-framework/commit/e3de5fa01528705f8032f673bb03fe48ac97a152)]:
  - @equinor/fusion-framework-module-app@6.1.8
  - @equinor/fusion-framework-module-bookmark@2.1.3

## 9.3.4

### Patch Changes

- Updated dependencies [[`378f897`](https://github.com/equinor/fusion-framework/commit/378f89707a357d165b84ea82b74147b7f0d87f52)]:
  - @equinor/fusion-framework-module-app@6.1.7
  - @equinor/fusion-framework-module-bookmark@2.1.3

## 9.3.3

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`8c6c598`](https://github.com/equinor/fusion-framework/commit/8c6c598fce973f9c24426d5e108cc3301d2da139), [`fdd057e`](https://github.com/equinor/fusion-framework/commit/fdd057e0920ffb93e07b6338e3ff592a65dabbc6)]:
  - @equinor/fusion-framework-module-bookmark@2.1.3
  - @equinor/fusion-framework-module@4.3.7
  - @equinor/fusion-framework-module-event@4.3.2
  - @equinor/fusion-framework-module-http@6.2.3
  - @equinor/fusion-framework-module-msal@4.0.2
  - @equinor/fusion-framework-module-app@6.1.6
  - @equinor/fusion-framework@7.3.3

## 9.3.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.3.2
  - @equinor/fusion-framework-module-bookmark@2.1.2

## 9.3.1

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`6efabb7`](https://github.com/equinor/fusion-framework/commit/6efabb7837a97319e976e122db855d8b88b031a6), [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-module@4.3.6
  - @equinor/fusion-framework-module-http@6.2.2
  - @equinor/fusion-framework-module-app@6.1.5
  - @equinor/fusion-framework-module-msal@4.0.1
  - @equinor/fusion-framework-module-bookmark@2.1.2
  - @equinor/fusion-framework-module-event@4.3.1
  - @equinor/fusion-framework@7.3.1

## 9.3.0

### Minor Changes

- [#2814](https://github.com/equinor/fusion-framework/pull/2814) [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa) Thanks [@odinr](https://github.com/odinr)! - Removed the functionality for configuring MSAL in an application, since the ancestor should provide an instance for the application to use.

  This is not a breaking change, but a warning will be logged if the application tries to configure MSAL.

### Patch Changes

- [#2827](https://github.com/equinor/fusion-framework/pull/2827) [`4578b18`](https://github.com/equinor/fusion-framework/commit/4578b1835b70bd0869441c8fcf6d188f6440f192) Thanks [@odinr](https://github.com/odinr)! - fixed peer dependencies

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-module-msal@4.0.0
  - @equinor/fusion-framework@7.3.0
  - @equinor/fusion-framework-module-app@6.1.4
  - @equinor/fusion-framework-module-http@6.2.1
  - @equinor/fusion-framework-module-bookmark@2.1.1

## 9.2.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@6.1.4
  - @equinor/fusion-framework-module-feature-flag@1.1.12
  - @equinor/fusion-framework@7.2.16

## 9.2.2

### Patch Changes

- [`50a8966`](https://github.com/equinor/fusion-framework/commit/50a8966d64544a34b386307b690e0ecbf8baaead) Thanks [@odinr](https://github.com/odinr)! - hotfix: add missing reference in tsconfig

## 9.2.1

### Patch Changes

- Updated dependencies [[`a551b01`](https://github.com/equinor/fusion-framework/commit/a551b01d552b9b9770d1f5132803f92cc91d4bc6)]:
  - @equinor/fusion-framework-module-event@4.3.0
  - @equinor/fusion-framework@7.2.15
  - @equinor/fusion-framework-module-app@6.1.3
  - @equinor/fusion-framework-module-feature-flag@1.1.11

## 9.2.0

### Minor Changes

- [#2691](https://github.com/equinor/fusion-framework/pull/2691) [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb) Thanks [@odinr](https://github.com/odinr)! - Added a enabler function for application to use bookmark module

### Patch Changes

- Updated dependencies [[`83a7ee9`](https://github.com/equinor/fusion-framework/commit/83a7ee971785343bccedc2d72cc02486193615af)]:
  - @equinor/fusion-framework-module-app@6.1.3
  - @equinor/fusion-framework@7.2.14

## 9.1.17

### Patch Changes

- Updated dependencies [[`add2e98`](https://github.com/equinor/fusion-framework/commit/add2e98d23e683a801729e9af543cfa15c574e27)]:
  - @equinor/fusion-framework-module-app@6.1.2
  - @equinor/fusion-framework@7.2.13

## 9.1.16

### Patch Changes

- Updated dependencies [[`59ab642`](https://github.com/equinor/fusion-framework/commit/59ab6424f3ce80649f42ddb6804b46f6789607ba)]:
  - @equinor/fusion-framework-module-app@6.1.1
  - @equinor/fusion-framework@7.2.12

## 9.1.15

### Patch Changes

- Updated dependencies [[`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982), [`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982)]:
  - @equinor/fusion-framework-module-app@6.1.0

## 9.1.14

### Patch Changes

- Updated dependencies [[`30767a2`](https://github.com/equinor/fusion-framework/commit/30767a2f72b54c2a3ea98ce08186017e34ae16bd)]:
  - @equinor/fusion-framework-module-feature-flag@1.1.11
  - @equinor/fusion-framework-module-app@6.0.3
  - @equinor/fusion-framework@7.2.11

## 9.1.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.2.10

## 9.1.12

### Patch Changes

- Updated dependencies [[`21db01b`](https://github.com/equinor/fusion-framework/commit/21db01bbe5113b07aaa715d554378561e1a5223d)]:
  - @equinor/fusion-framework-module-feature-flag@1.1.10
  - @equinor/fusion-framework-module-app@6.0.2
  - @equinor/fusion-framework@7.2.9

## 9.1.11

### Patch Changes

- Updated dependencies [[`248ee1f`](https://github.com/equinor/fusion-framework/commit/248ee1f83978a158dfb88dd47d8e8bcaac0e3574)]:
  - @equinor/fusion-framework-module-app@6.0.1

## 9.1.10

### Patch Changes

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-module-app@6.0.0

## 9.1.9

### Patch Changes

- Updated dependencies [[`73af73e`](https://github.com/equinor/fusion-framework/commit/73af73e5582ca27b132210af8ba308b80e036d51), [`73af73e`](https://github.com/equinor/fusion-framework/commit/73af73e5582ca27b132210af8ba308b80e036d51), [`73af73e`](https://github.com/equinor/fusion-framework/commit/73af73e5582ca27b132210af8ba308b80e036d51), [`73af73e`](https://github.com/equinor/fusion-framework/commit/73af73e5582ca27b132210af8ba308b80e036d51)]:
  - @equinor/fusion-framework-module-http@6.2.0
  - @equinor/fusion-framework@7.2.8
  - @equinor/fusion-framework-module-app@5.3.11
  - @equinor/fusion-framework-module-feature-flag@1.1.9

## 9.1.8

### Patch Changes

- Updated dependencies [[`c776845`](https://github.com/equinor/fusion-framework/commit/c776845e753acf4a0bceda1c59d31e5939c44c31), [`2644b3d`](https://github.com/equinor/fusion-framework/commit/2644b3d63939aede736a3b1950db32dbd487877d)]:
  - @equinor/fusion-framework-module-http@6.1.0
  - @equinor/fusion-framework-module@4.3.5
  - @equinor/fusion-framework@7.2.7
  - @equinor/fusion-framework-module-app@5.3.11
  - @equinor/fusion-framework-module-feature-flag@1.1.9
  - @equinor/fusion-framework-module-event@4.2.4
  - @equinor/fusion-framework-module-msal@3.1.5

## 9.1.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-feature-flag@1.1.8
  - @equinor/fusion-framework-module-app@5.3.11
  - @equinor/fusion-framework@7.2.6

## 9.1.6

### Patch Changes

- Updated dependencies [[`75d676d`](https://github.com/equinor/fusion-framework/commit/75d676d2c7919f30e036b5ae97c4d814c569aa87), [`00d5e9c`](https://github.com/equinor/fusion-framework/commit/00d5e9c632876742c3d2a74efea2f126a0a169d9)]:
  - @equinor/fusion-framework-module@4.3.4
  - @equinor/fusion-framework@7.2.5
  - @equinor/fusion-framework-module-app@5.3.10
  - @equinor/fusion-framework-module-event@4.2.3
  - @equinor/fusion-framework-module-feature-flag@1.1.7
  - @equinor/fusion-framework-module-http@6.0.3
  - @equinor/fusion-framework-module-msal@3.1.4

## 9.1.5

### Patch Changes

- Updated dependencies [[`decb9e9`](https://github.com/equinor/fusion-framework/commit/decb9e9e3d1bb1b0577b729a1e7ae812afdd83cb), [`a1524e9`](https://github.com/equinor/fusion-framework/commit/a1524e9c4d83778da3db42dbcf99908b776a0592)]:
  - @equinor/fusion-framework-module-http@6.0.2
  - @equinor/fusion-framework-module@4.3.3
  - @equinor/fusion-framework-module-app@5.3.9
  - @equinor/fusion-framework-module-feature-flag@1.1.6
  - @equinor/fusion-framework@7.2.4
  - @equinor/fusion-framework-module-event@4.2.2
  - @equinor/fusion-framework-module-msal@3.1.3

## 9.1.4

### Patch Changes

- Updated dependencies [[`736ef31`](https://github.com/equinor/fusion-framework/commit/736ef310ee101738f9022d581a2b3189b30a2646)]:
  - @equinor/fusion-framework-module-event@4.2.1
  - @equinor/fusion-framework@7.2.3
  - @equinor/fusion-framework-module-app@5.3.8
  - @equinor/fusion-framework-module-feature-flag@1.1.5

## 9.1.3

### Patch Changes

- [#2333](https://github.com/equinor/fusion-framework/pull/2333) [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1) Thanks [@odinr](https://github.com/odinr)! - Updated `TypeScript` to 5.5.3

- [#2320](https://github.com/equinor/fusion-framework/pull/2320) [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee) Thanks [@odinr](https://github.com/odinr)! - Removed the `removeComments` option from the `tsconfig.base.json` file.

  Removing the `removeComments` option allows TypeScript to preserve comments in the compiled JavaScript output. This can be beneficial for several reasons:
  1. Improved debugging: Preserved comments can help developers understand the code better during debugging sessions.
  2. Documentation: JSDoc comments and other important code documentation will be retained in the compiled output.
  3. Source map accuracy: Keeping comments can lead to more accurate source maps, which is crucial for debugging and error tracking.

  No action is required from consumers of the library. This change affects the build process and doesn't introduce any breaking changes or new features.

  Before:

  ```json
  {
    "compilerOptions": {
      "module": "ES2022",
      "target": "ES6",
      "incremental": true,
      "removeComments": true,
      "preserveConstEnums": true,
      "sourceMap": true,
      "moduleResolution": "node"
    }
  }
  ```

  After:

  ```json
  {
    "compilerOptions": {
      "module": "ES2022",
      "target": "ES6",
      "incremental": true,
      "preserveConstEnums": true,
      "sourceMap": true,
      "moduleResolution": "node"
    }
  }
  ```

  This change ensures that comments are preserved in the compiled output, potentially improving the development and debugging experience for users of the Fusion Framework.

- Updated dependencies [[`2f74edc`](https://github.com/equinor/fusion-framework/commit/2f74edcd4a3ea2b87d69f0fd63492145c3c01663), [`788d0b9`](https://github.com/equinor/fusion-framework/commit/788d0b93edc25e5b682d88c58614560c204c1af9), [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1), [`788d0b9`](https://github.com/equinor/fusion-framework/commit/788d0b93edc25e5b682d88c58614560c204c1af9), [`788d0b9`](https://github.com/equinor/fusion-framework/commit/788d0b93edc25e5b682d88c58614560c204c1af9), [`b628e90`](https://github.com/equinor/fusion-framework/commit/b628e90500b62e0185c09eb665ce31025bc9b541), [`29ff796`](https://github.com/equinor/fusion-framework/commit/29ff796ebb3a643c604e4153b6798bde5992363c), [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee)]:
  - @equinor/fusion-framework-module@4.3.2
  - @equinor/fusion-framework-module-http@6.0.1
  - @equinor/fusion-framework-module-feature-flag@1.1.5
  - @equinor/fusion-framework-module-event@4.2.0
  - @equinor/fusion-framework-module-msal@3.1.2
  - @equinor/fusion-framework-module-app@5.3.8
  - @equinor/fusion-framework@7.2.2

## 9.1.2

### Patch Changes

- Updated dependencies [[`97e41a5`](https://github.com/equinor/fusion-framework/commit/97e41a55d05644b6684c6cb165b65b115bd416eb), [`da9dd83`](https://github.com/equinor/fusion-framework/commit/da9dd83c9352def5365b6c962dc8443589ac9526)]:
  - @equinor/fusion-framework-module-app@5.3.7
  - @equinor/fusion-framework-module-feature-flag@1.1.4
  - @equinor/fusion-framework@7.2.1

## 9.1.1

### Patch Changes

- [#2208](https://github.com/equinor/fusion-framework/pull/2208) [`b8d52ad`](https://github.com/equinor/fusion-framework/commit/b8d52adb2ca1f9857c672a3deb774409ff2bdb37) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add optional option to `useFrameworkServiceClient`

## 9.1.0

### Minor Changes

- [#2181](https://github.com/equinor/fusion-framework/pull/2181) [`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8) Thanks [@odinr](https://github.com/odinr)! - If you were previously using the `blob` or `blob# Change Log methods from the `IHttpClient`and expecting a`Blob`result, you must now use the new`BlobResult` type, which includes the filename (if available) and the blob data.

  **Migration Guide:**

  ```typescript
  // Before
  const blob = await httpClient.blob("/path/to/blob");
  console.log(blob); // Blob instance

  // After
  const blobResult = await httpClient.blob<Blob>("/path/to/blob");
  console.log(blobResult.filename); // 'example.pdf'
  console.log(blobResult.blob); // Blob instance
  ```

### Patch Changes

- Updated dependencies [[`1e60919`](https://github.com/equinor/fusion-framework/commit/1e60919e83fb65528c88f604d7bd43299ec412e1), [`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8), [`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8)]:
  - @equinor/fusion-framework-module-http@6.0.0
  - @equinor/fusion-framework@7.2.0
  - @equinor/fusion-framework-module-app@5.3.6
  - @equinor/fusion-framework-module-feature-flag@1.1.3

## 9.0.9

### Patch Changes

- Updated dependencies [[`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`9a91bb7`](https://github.com/equinor/fusion-framework/commit/9a91bb737d3452e697c047c0f5c7caa2adfd535d), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2)]:
  - @equinor/fusion-framework-module@4.3.1
  - @equinor/fusion-framework-module-event@4.1.2
  - @equinor/fusion-framework@7.1.8
  - @equinor/fusion-framework-module-app@5.3.5
  - @equinor/fusion-framework-module-feature-flag@1.1.2
  - @equinor/fusion-framework-module-http@5.2.3
  - @equinor/fusion-framework-module-msal@3.1.1

## 9.0.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.3.4
  - @equinor/fusion-framework@7.1.7

## 9.0.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.3.3
  - @equinor/fusion-framework@7.1.6

## 9.0.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.3.2
  - @equinor/fusion-framework-module-feature-flag@1.1.1
  - @equinor/fusion-framework@7.1.5

## 9.0.5

### Patch Changes

- Updated dependencies [[`fab2d22`](https://github.com/equinor/fusion-framework/commit/fab2d22f56772c02b1c1e5688cea1dd376edfcb3)]:
  - @equinor/fusion-framework-module-http@5.2.2
  - @equinor/fusion-framework@7.1.4
  - @equinor/fusion-framework-module-app@5.3.1
  - @equinor/fusion-framework-module-feature-flag@1.1.1

## 9.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.3.1
  - @equinor/fusion-framework-module-feature-flag@1.1.1
  - @equinor/fusion-framework@7.1.3

## 9.0.3

### Patch Changes

- Updated dependencies [[`4af517f`](https://github.com/equinor/fusion-framework/commit/4af517f107f960aa1dc7459451d99e2e83d350ee), [`4af517f`](https://github.com/equinor/fusion-framework/commit/4af517f107f960aa1dc7459451d99e2e83d350ee)]:
  - @equinor/fusion-framework-module-http@5.2.1
  - @equinor/fusion-framework@7.1.2
  - @equinor/fusion-framework-module-app@5.3.0
  - @equinor/fusion-framework-module-feature-flag@1.1.0

## 9.0.2

### Patch Changes

- [#2033](https://github.com/equinor/fusion-framework/pull/2033) [`036ec15`](https://github.com/equinor/fusion-framework/commit/036ec151ace9c051ded41798ab94b8ee5e3d4461) Thanks [@odinr](https://github.com/odinr)! - Added interface for application render callback

## 9.0.1

### Patch Changes

- [#1981](https://github.com/equinor/fusion-framework/pull/1981) [`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc) Thanks [@eikeland](https://github.com/eikeland)! - Align package exports with node10+ documentation.

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-module-event@4.1.1
  - @equinor/fusion-framework@7.1.1
  - @equinor/fusion-framework-module-app@5.3.0
  - @equinor/fusion-framework-module-feature-flag@1.1.0

## 9.0.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-module@4.3.0
  - @equinor/fusion-framework-module-feature-flag@1.1.0
  - @equinor/fusion-framework-module-event@4.1.0
  - @equinor/fusion-framework-module-http@5.2.0
  - @equinor/fusion-framework-module-msal@3.1.0
  - @equinor/fusion-framework-module-app@5.3.0
  - @equinor/fusion-framework@7.1.0

## 8.1.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.0.33

## 8.1.3

### Patch Changes

- Updated dependencies [[`2acd475`](https://github.com/equinor/fusion-framework/commit/2acd47532fe680f498fdf7229309cddb2594e391)]:
  - @equinor/fusion-framework-module-app@5.2.14
  - @equinor/fusion-framework@7.0.32

## 8.1.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.0.31

## 8.1.1

### Patch Changes

- Updated dependencies [[`152cf73`](https://github.com/equinor/fusion-framework/commit/152cf73d39eb32ccbaddaa6941e315c437c4972d)]:
  - @equinor/fusion-framework-module@4.2.7
  - @equinor/fusion-framework@7.0.30
  - @equinor/fusion-framework-module-app@5.2.13
  - @equinor/fusion-framework-module-event@4.0.8
  - @equinor/fusion-framework-module-feature-flag@1.0.2
  - @equinor/fusion-framework-module-http@5.1.6
  - @equinor/fusion-framework-module-msal@3.0.10

## 8.1.0

### Minor Changes

- [#1781](https://github.com/equinor/fusion-framework/pull/1781) [`0f3affa`](https://github.com/equinor/fusion-framework/commit/0f3affa45b7b7dc0a0f01682682293e4b899a5d9) Thanks [@odinr](https://github.com/odinr)! - removed `useFeatureFlags` from `AppConfigurator` since caused issued for users without installing feature-flag module

## 8.0.1

### Patch Changes

- Updated dependencies [[`1ca8264`](https://github.com/equinor/fusion-framework/commit/1ca826489a0d1dd755324344a12bbf6659a3be12)]:
  - @equinor/fusion-framework-module-app@5.2.13
  - @equinor/fusion-framework-module-feature-flag@1.0.1
  - @equinor/fusion-framework@7.0.29

## 8.0.0

### Minor Changes

- [#1747](https://github.com/equinor/fusion-framework/pull/1747) [`8b031c3`](https://github.com/equinor/fusion-framework/commit/8b031c31f314deeffdf395fc847e4279b61aab7e) Thanks [@odinr](https://github.com/odinr)! - Added method to `AppConfigurator` to enabled `Feature Flag Module`

  ```ts
  export const configure: ModuleInitiator = (appConfigurator, args) => {
    /** provide a list of features that should be available in the application */
    appConfigurator.useFeatureFlags([
      {
        key: MyFeatures.MyFlag,
        title: "this is a flag",
      },
      {
        key: MyFeatures.MyUrlFlag,
        title: "this feature can be toggled by ?my-url-flag=true",
        allowUrl: true,
      },
    ]);
  };
  ```

### Patch Changes

- Updated dependencies [[`8b031c3`](https://github.com/equinor/fusion-framework/commit/8b031c31f314deeffdf395fc847e4279b61aab7e)]:
  - @equinor/fusion-framework-module-feature-flag@1.0.0

## 7.1.15

### Patch Changes

- Updated dependencies [[`5eab8af`](https://github.com/equinor/fusion-framework/commit/5eab8afe3c3106cc67ad14ce4cbee6c7e4e8dfb1)]:
  - @equinor/fusion-framework-module-msal@3.0.9
  - @equinor/fusion-framework@7.0.28
  - @equinor/fusion-framework-module-app@5.2.12
  - @equinor/fusion-framework-module-http@5.1.5

## 7.1.14

### Patch Changes

- Updated dependencies [[`1e4ba77`](https://github.com/equinor/fusion-framework/commit/1e4ba7707d3ce5cfd9c8d6673f760523aa47a45e)]:
  - @equinor/fusion-framework-module-http@5.1.4
  - @equinor/fusion-framework@7.0.27
  - @equinor/fusion-framework-module-app@5.2.12

## 7.1.13

### Patch Changes

- Updated dependencies [[`0af3540`](https://github.com/equinor/fusion-framework/commit/0af3540340bac85a19ca3a8ec4e0ccd42b3090ee)]:
  - @equinor/fusion-framework-module-http@5.1.3
  - @equinor/fusion-framework@7.0.26
  - @equinor/fusion-framework-module-app@5.2.12

## 7.1.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.2.12
  - @equinor/fusion-framework@7.0.25

## 7.1.11

### Patch Changes

- Updated dependencies [[`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-module@4.2.6
  - @equinor/fusion-framework-module-http@5.1.2
  - @equinor/fusion-framework-module-msal@3.0.8
  - @equinor/fusion-framework-module-app@5.2.11
  - @equinor/fusion-framework@7.0.24
  - @equinor/fusion-framework-module-event@4.0.7

## 7.1.10

### Patch Changes

- Updated dependencies [[`6d303787`](https://github.com/equinor/fusion-framework/commit/6d303787f647bb2fc3c90456eccac751abb264c4)]:
  - @equinor/fusion-framework-module-app@5.2.10

## 7.1.9

### Patch Changes

- Updated dependencies [[`8274dca1`](https://github.com/equinor/fusion-framework/commit/8274dca10a773e1d29ffbce82a6f6f2bae818316)]:
  - @equinor/fusion-framework-module-app@5.2.9

## 7.1.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.2.8
  - @equinor/fusion-framework@7.0.23

## 7.1.7

### Patch Changes

- Updated dependencies [[`7ad31761`](https://github.com/equinor/fusion-framework/commit/7ad3176102f92da108b67ede6fdf29b76149bed9)]:
  - @equinor/fusion-framework-module-app@5.2.7
  - @equinor/fusion-framework@7.0.22

## 7.1.6

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework@7.0.21
  - @equinor/fusion-framework-module-app@5.2.6
  - @equinor/fusion-framework-module-event@4.0.6
  - @equinor/fusion-framework-module-http@5.1.1
  - @equinor/fusion-framework-module@4.2.5
  - @equinor/fusion-framework-module-msal@3.0.7

## 7.1.5

### Patch Changes

- Updated dependencies [[`8e9e34a0`](https://github.com/equinor/fusion-framework/commit/8e9e34a06a6905d092ad8ca3f9330a3699da20fa)]:
  - @equinor/fusion-framework-module-http@5.1.0
  - @equinor/fusion-framework@7.0.20
  - @equinor/fusion-framework-module-app@5.2.5

## 7.1.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.0.19
  - @equinor/fusion-framework-module-app@5.2.4

## 7.1.3

### Patch Changes

- Updated dependencies [[`9076a498`](https://github.com/equinor/fusion-framework/commit/9076a49876e7a414a27557b7fb9095a67fe3a57f)]:
  - @equinor/fusion-framework-module@4.2.4
  - @equinor/fusion-framework-module-app@5.2.4
  - @equinor/fusion-framework@7.0.18
  - @equinor/fusion-framework-module-event@4.0.5
  - @equinor/fusion-framework-module-http@5.0.6
  - @equinor/fusion-framework-module-msal@3.0.6

## 7.1.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-app@5.2.3
  - @equinor/fusion-framework@7.0.17

## 7.1.1

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272), [`52d98701`](https://github.com/equinor/fusion-framework/commit/52d98701627e93c7284c0b9a5bfd8dab1da43bd3)]:
  - @equinor/fusion-framework-module@4.2.3
  - @equinor/fusion-framework-module-event@4.0.4
  - @equinor/fusion-framework-module-http@5.0.5
  - @equinor/fusion-framework-module-msal@3.0.5
  - @equinor/fusion-framework-module-app@5.2.2
  - @equinor/fusion-framework@7.0.16

## 7.1.0

### Minor Changes

- [#1093](https://github.com/equinor/fusion-framework/pull/1093) [`0a785d5c`](https://github.com/equinor/fusion-framework/commit/0a785d5c339ceec7cbbe2a6ff9e16053c86ce511) Thanks [@odinr](https://github.com/odinr)! - Allow options for `config.useFrameworkServiceClient`

  Add optional configuration when using a predefined client from service discovery

  **Changed interface**

  ```ts
  type useFrameworkServiceClient = (
    service_name: string,
    /** new, allows customize registration of http client from service discovery */
    options?: Omit<HttpClientOptions<any>, 'baseUri' | 'defaultScopes'>,
  )
  ```

  **example**

  ```ts
  config.useFrameworkServiceClient("some_fusion_service", {
    onCreate(client: IHttpClient) {
      /** make creation of http client add default request header */
      client.requestHandler.setHeader("api-version", "2.0");
    },
  });
  ```

### Patch Changes

- Updated dependencies [[`7aee3cf0`](https://github.com/equinor/fusion-framework/commit/7aee3cf01764a272e7b0a09045ff674575b15035), [`1a2880d2`](https://github.com/equinor/fusion-framework/commit/1a2880d2e4c80ac5ce08f63ca3699fe77e4b565c)]:
  - @equinor/fusion-framework-module-event@4.0.3
  - @equinor/fusion-framework-module@4.2.2

## 7.0.16

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

- Updated dependencies [[`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352)]:
  - @equinor/fusion-framework@7.0.15
  - @equinor/fusion-framework-module-app@5.2.1
  - @equinor/fusion-framework-module-event@4.0.2
  - @equinor/fusion-framework-module-http@5.0.4
  - @equinor/fusion-framework-module@4.2.1
  - @equinor/fusion-framework-module-msal@3.0.4

## 7.0.15

### Patch Changes

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

- Updated dependencies [[`3efbf0bb`](https://github.com/equinor/fusion-framework/commit/3efbf0bb93fc11aa158872cd6ab98a22bcfb59e5), [`7500ec2c`](https://github.com/equinor/fusion-framework/commit/7500ec2c9ca9b926a19539fc97c61c67f76fc8d9), [`76b30c1e`](https://github.com/equinor/fusion-framework/commit/76b30c1e86db3db18adbe759bb1e39885de1c898), [`83ee5abf`](https://github.com/equinor/fusion-framework/commit/83ee5abf7bcab193c85980e5ae44895cd7f6f08d), [`7500ec2c`](https://github.com/equinor/fusion-framework/commit/7500ec2c9ca9b926a19539fc97c61c67f76fc8d9), [`060818eb`](https://github.com/equinor/fusion-framework/commit/060818eb04ebb9ed6deaed1f0b4530201b1181cf), [`3efbf0bb`](https://github.com/equinor/fusion-framework/commit/3efbf0bb93fc11aa158872cd6ab98a22bcfb59e5), [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c)]:
  - @equinor/fusion-framework-module@4.2.0
  - @equinor/fusion-framework@7.0.14
  - @equinor/fusion-framework-module-app@5.1.3
  - @equinor/fusion-framework-module-http@5.0.3
  - @equinor/fusion-framework-module-msal@3.0.3

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.14](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.13...@equinor/fusion-framework-app@7.0.14) (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.13 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.12 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.10...@equinor/fusion-framework-app@7.0.11) (2023-05-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.9...@equinor/fusion-framework-app@7.0.10) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.8...@equinor/fusion-framework-app@7.0.9) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.8 (2023-05-10)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.6...@equinor/fusion-framework-app@7.0.7) (2023-05-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.5...@equinor/fusion-framework-app@7.0.6) (2023-05-05)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.5 (2023-04-24)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.4 (2023-04-18)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.2...@equinor/fusion-framework-app@7.0.3) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.1...@equinor/fusion-framework-app@7.0.2) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [7.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@7.0.0...@equinor/fusion-framework-app@7.0.1) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 7.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.15 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.14 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.13 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.12 (2023-04-13)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.10...@equinor/fusion-framework-app@6.0.11) (2023-03-28)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.10 (2023-03-27)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.9 (2023-03-22)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.7...@equinor/fusion-framework-app@6.0.8) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.7 (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.5...@equinor/fusion-framework-app@6.0.6) (2023-02-22)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.4...@equinor/fusion-framework-app@6.0.5) (2023-02-20)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.3...@equinor/fusion-framework-app@6.0.4) (2023-02-13)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@6.0.2...@equinor/fusion-framework-app@6.0.3) (2023-02-09)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.2 (2023-02-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 6.0.1 (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@5.0.8...@equinor/fusion-framework-app@6.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [6.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@5.0.8...@equinor/fusion-framework-app@6.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [5.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@5.0.7...@equinor/fusion-framework-app@5.0.8) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 5.0.7 (2023-01-19)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [5.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@5.0.5...@equinor/fusion-framework-app@5.0.6) (2023-01-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [5.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@5.0.4...@equinor/fusion-framework-app@5.0.5) (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 5.0.4 (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 5.0.3 (2023-01-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 5.0.2 (2023-01-10)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 5.0.1 (2023-01-04)

### Bug Fixes

- **module-app:** update deps ([3e956c4](https://github.com/equinor/fusion-framework/commit/3e956c4b66b012988e68c2f4633ccdb692dc9bc9))

## 5.0.0 (2023-01-04)

### ⚠ BREAKING CHANGES

- **module-app:** manifest prop rename

### Bug Fixes

- **module-app:** rename `appKey` to `key` ([9ee97b1](https://github.com/equinor/fusion-framework/commit/9ee97b149b9167a3747da371de76490e287d9514))

## 4.0.20 (2022-12-21)

### Bug Fixes

- import export of app types ([6adeabe](https://github.com/equinor/fusion-framework/commit/6adeabecd1d261f3fda18a1cf93e5be4e374cbb5))

## 4.0.19 (2022-12-19)

### Bug Fixes

- **react-app:** check if manifest is provided in env ([e41b6d1](https://github.com/equinor/fusion-framework/commit/e41b6d1c9006f7d55933a6375861d96126498015))

## 4.0.18 (2022-12-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.17](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.16...@equinor/fusion-framework-app@4.0.17) (2022-12-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.15...@equinor/fusion-framework-app@4.0.16) (2022-12-13)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.14...@equinor/fusion-framework-app@4.0.15) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 4.0.14 (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.12...@equinor/fusion-framework-app@4.0.13) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.11...@equinor/fusion-framework-app@4.0.12) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.10...@equinor/fusion-framework-app@4.0.11) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.9...@equinor/fusion-framework-app@4.0.10) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.8...@equinor/fusion-framework-app@4.0.9) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.7...@equinor/fusion-framework-app@4.0.8) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.6...@equinor/fusion-framework-app@4.0.7) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.3...@equinor/fusion-framework-app@4.0.6) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.4...@equinor/fusion-framework-app@4.0.5) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.3...@equinor/fusion-framework-app@4.0.4) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.1...@equinor/fusion-framework-app@4.0.3) (2022-12-05)

### Bug Fixes

- **app:** adding type contextModule in event details for app package ([abea386](https://github.com/equinor/fusion-framework/commit/abea386c76c6297934a236d1bba9c71a12425065))

## [4.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.1...@equinor/fusion-framework-app@4.0.2) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@4.0.0...@equinor/fusion-framework-app@4.0.1) (2022-12-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.31...@equinor/fusion-framework-app@4.0.0) (2022-12-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [4.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.31...@equinor/fusion-framework-app@4.0.0-alpha.0) (2022-12-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.31](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.30...@equinor/fusion-framework-app@3.1.31) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.30](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.29...@equinor/fusion-framework-app@3.1.30) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.29](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.28...@equinor/fusion-framework-app@3.1.29) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.28](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.27...@equinor/fusion-framework-app@3.1.28) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.27](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.26...@equinor/fusion-framework-app@3.1.27) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.26](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.25...@equinor/fusion-framework-app@3.1.26) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.25](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.24...@equinor/fusion-framework-app@3.1.25) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.24](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.23...@equinor/fusion-framework-app@3.1.24) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.23](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.22...@equinor/fusion-framework-app@3.1.23) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.22](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.21...@equinor/fusion-framework-app@3.1.22) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.21](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.20...@equinor/fusion-framework-app@3.1.21) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.20](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.19...@equinor/fusion-framework-app@3.1.20) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.19 (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.18](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.17...@equinor/fusion-framework-app@3.1.18) (2022-11-20)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.17 (2022-11-18)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.15...@equinor/fusion-framework-app@3.1.16) (2022-11-18)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.14...@equinor/fusion-framework-app@3.1.15) (2022-11-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.14 (2022-11-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.12...@equinor/fusion-framework-app@3.1.13) (2022-11-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.11...@equinor/fusion-framework-app@3.1.12) (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.11 (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.9...@equinor/fusion-framework-app@3.1.10) (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.8...@equinor/fusion-framework-app@3.1.9) (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.7...@equinor/fusion-framework-app@3.1.8) (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.7 (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.6 (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.4...@equinor/fusion-framework-app@3.1.5) (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.3...@equinor/fusion-framework-app@3.1.4) (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.2...@equinor/fusion-framework-app@3.1.3) (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.1.2 (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.1.0...@equinor/fusion-framework-app@3.1.1) (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.1.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.10...@equinor/fusion-framework-app@3.1.0) (2022-11-01)

### Features

- **framework:** implement module-app ([dc917f0](https://github.com/equinor/fusion-framework/commit/dc917f019da852fbd93eaf6ed7bc4a3a7e6f0d68))

## 3.0.10 (2022-11-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.8...@equinor/fusion-framework-app@3.0.9) (2022-10-27)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.0.8 (2022-10-26)

### Bug Fixes

- **react-app:** :fire: update render env args with typing ([06bd3c7](https://github.com/equinor/fusion-framework/commit/06bd3c75218981f54216f76d3b7a667110dac3ae))

## [3.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.6...@equinor/fusion-framework-app@3.0.7) (2022-10-21)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.0.6 (2022-10-21)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.4...@equinor/fusion-framework-app@3.0.5) (2022-10-17)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.0.4 (2022-10-03)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 3.0.3 (2022-10-03)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.1...@equinor/fusion-framework-app@3.0.2) (2022-09-29)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [3.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@3.0.0...@equinor/fusion-framework-app@3.0.1) (2022-09-29)

### Bug Fixes

- **app:** update interfaces ([9b833bf](https://github.com/equinor/fusion-framework/commit/9b833bf53ea0cdcb8d4dfec7da1c42440c6ebe2d))

## [3.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@2.0.0...@equinor/fusion-framework-app@3.0.0) (2022-09-27)

### ⚠ BREAKING CHANGES

- **module-service-discovery:** order of arguments for configuring client in service discovery

### Bug Fixes

- **module-service-discovery:** change order of arguments ([a1240c6](https://github.com/equinor/fusion-framework/commit/a1240c6360da5e919623bc31a51ced4c5ce1c2e3))
- update registering of configuration ([20942ce](https://github.com/equinor/fusion-framework/commit/20942ce1c7a853ea3b55c031a242646e378db8c9))

## 2.0.0 (2022-09-26)

### ⚠ BREAKING CHANGES

- **module-service-discovery:** order of arguments for configuring client in service discovery

### Bug Fixes

- **module-service-discovery:** change order of arguments ([a1240c6](https://github.com/equinor/fusion-framework/commit/a1240c6360da5e919623bc31a51ced4c5ce1c2e3))

## 1.0.7 (2022-09-20)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [1.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.5...@equinor/fusion-framework-app@1.0.6) (2022-09-16)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [1.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.4...@equinor/fusion-framework-app@1.0.5) (2022-09-14)

### Bug Fixes

- update typings and linting ([7d2056b](https://github.com/equinor/fusion-framework/commit/7d2056b7866850b7efdfd4567385b5dbbcdf8761))

## [1.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.3...@equinor/fusion-framework-app@1.0.4) (2022-09-13)

### Bug Fixes

- update typings and linting ([7d2056b](https://github.com/equinor/fusion-framework/commit/7d2056b7866850b7efdfd4567385b5dbbcdf8761))

## [1.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.2...@equinor/fusion-framework-app@1.0.3) (2022-09-13)

### Bug Fixes

- update typings and linting ([7d2056b](https://github.com/equinor/fusion-framework/commit/7d2056b7866850b7efdfd4567385b5dbbcdf8761))

## [1.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.1...@equinor/fusion-framework-app@1.0.2) (2022-09-13)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [1.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.1-next.1...@equinor/fusion-framework-app@1.0.1) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [1.0.1-next.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.1-next.0...@equinor/fusion-framework-app@1.0.1-next.1) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [1.0.1-next.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@1.0.0...@equinor/fusion-framework-app@1.0.1-next.0) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 1.0.0 (2022-09-12)

### ⚠ BREAKING CHANGES

- **app:** config is now object

### Features

- **app:** update init ([528d77f](https://github.com/equinor/fusion-framework/commit/528d77f30430242d05bf9a7fbed3ea68171df39d))

### Bug Fixes

- **app:** expect fusion modules ([301fcab](https://github.com/equinor/fusion-framework/commit/301fcab23e857bf87440b4212513a7eea2641aea))

## [1.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@0.2.3...@equinor/fusion-framework-app@1.0.0-alpha.0) (2022-09-12)

### ⚠ BREAKING CHANGES

- **app:** config is now object

### Features

- **app:** update init ([528d77f](https://github.com/equinor/fusion-framework/commit/528d77f30430242d05bf9a7fbed3ea68171df39d))

### Bug Fixes

- **app:** expect fusion modules ([301fcab](https://github.com/equinor/fusion-framework/commit/301fcab23e857bf87440b4212513a7eea2641aea))

## 0.2.3 (2022-09-05)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 0.2.2 (2022-09-05)

**Note:** Version bump only for package @equinor/fusion-framework-app

## 0.2.1 (2022-09-01)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [0.2.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@0.1.2...@equinor/fusion-framework-app@0.2.0) (2022-08-29)

### ⚠ BREAKING CHANGES

- rename fetch

- fix(module-service-discovery): update http client consumer

- build: update allowed branches

- build: add conventional commit

- build: use conventionalcommits

- build(module-http): push major

- build: update deps

### Features

- rename fetch method ([#226](https://github.com/equinor/fusion-framework/issues/226)) ([f02df7c](https://github.com/equinor/fusion-framework/commit/f02df7cdd2b9098b0da49c5ea56ac3b6a17e9e32))

## [0.1.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@0.1.1...@equinor/fusion-framework-app@0.1.2) (2022-08-23)

**Note:** Version bump only for package @equinor/fusion-framework-app

## [0.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-app@0.1.0...@equinor/fusion-framework-app@0.1.1) (2022-08-22)

### Bug Fixes

- **app:** fix typing of configurator ([5b71bea](https://github.com/equinor/fusion-framework/commit/5b71beadb34d3dc26bde23d93409008f2292e42b))

# 0.1.0 (2022-08-22)

### Features

- **app:** create base module for fusion apps ([9bd3f2f](https://github.com/equinor/fusion-framework/commit/9bd3f2f1ff51d18f2a8989f2d2a1f5045720b7e0))
