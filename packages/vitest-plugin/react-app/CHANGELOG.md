# @equinor/fusion-framework-vitest-plugin-react-app

## 2.0.13-next.0

### Patch Changes

- 0f4a50a: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910
- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework@9.1.5-next.0
  - @equinor/fusion-framework-app@13.3.5-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0
  - @equinor/fusion-framework-module-feature-flag@2.2.3-next.0
  - @equinor/fusion-framework-module-navigation@8.0.2-next.0
  - @equinor/fusion-framework-react@9.0.7-next.0

## 2.0.10-next.0

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.
- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-app@13.3.3-next.1
  - @equinor/fusion-framework-cli@15.9.0-next.1
  - @equinor/fusion-framework-module-app@8.4.0-next.1

## 2.0.12

### Patch Changes

- 5a41e0c: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 2.0.11

### Patch Changes

- @equinor/fusion-framework-cli@15.8.5

## 2.0.10

### Patch Changes

- Updated dependencies [11527ee]
- Updated dependencies [11527ee]
- Updated dependencies [5f6fc9f]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-cli@15.8.4
  - @equinor/fusion-framework-module-telemetry@9.0.0
  - @equinor/fusion-framework-app@13.3.3
  - @equinor/fusion-framework@9.1.3
  - @equinor/fusion-framework-module-app@8.3.2
  - @equinor/fusion-framework-module-feature-flag@2.2.2
  - @equinor/fusion-framework-module-navigation@8.0.1

## 2.0.9-next.0

### Patch Changes

- 29a3609: Resolve explicit route-registry pointers returned by inline manifest functions
  when preparing the application test environment, matching file-based manifests.
- Updated dependencies [29a3609]
- Updated dependencies [a86a017]
  - @equinor/fusion-framework-cli@15.9.0-next.0
  - @equinor/fusion-framework-module-app@8.4.0-next.0
  - @equinor/fusion-framework-app@13.3.3-next.0
  - @equinor/fusion-framework-react@9.0.6

## 2.0.9

### Patch Changes

- @equinor/fusion-framework-cli@15.8.3

## 2.0.8

### Patch Changes

- Updated dependencies [bcbb145]
- Updated dependencies [0bacd0f]
  - @equinor/fusion-framework-cli@15.8.2
  - @equinor/fusion-framework-app@13.3.2
  - @equinor/fusion-framework@9.1.2
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-feature-flag@2.2.1

## 2.0.7

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [4b55aa3]
- Updated dependencies [de95578]
  - @equinor/fusion-framework-cli@15.8.1
  - @equinor/fusion-framework@9.1.1
  - @equinor/fusion-framework-app@13.3.1
  - @equinor/fusion-framework-module@6.2.1
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-feature-flag@2.2.1
  - @equinor/fusion-framework-module-navigation@8.0.1
  - @equinor/fusion-framework-module-telemetry@8.0.1
  - @equinor/fusion-framework-react@9.0.6
  - @equinor/fusion-framework-react-module@4.0.8
  - @equinor/fusion-imports@2.0.9

## 2.0.6

### Patch Changes

- Updated dependencies [4573615]
  - @equinor/fusion-framework-cli@15.8.0

## 2.0.5

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-app@13.3.0
  - @equinor/fusion-framework@9.1.0
  - @equinor/fusion-framework-module-app@8.3.0
  - @equinor/fusion-framework-module-feature-flag@2.2.0
  - @equinor/fusion-framework-module-navigation@8.0.0
  - @equinor/fusion-framework-module-telemetry@8.0.0
  - @equinor/fusion-framework-module@6.2.0
  - @equinor/fusion-framework-cli@15.7.3
  - @equinor/fusion-framework-react@9.0.5
  - @equinor/fusion-framework-react-module@4.0.7
  - @equinor/fusion-imports@2.0.8

## 2.0.5-next.0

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
  - @equinor/fusion-framework-app@13.3.0-next.3
  - @equinor/fusion-framework-cli@15.7.3-next.0
  - @equinor/fusion-framework-module@6.2.0-next.1
  - @equinor/fusion-framework-module-app@8.3.0-next.1
  - @equinor/fusion-framework-module-feature-flag@2.2.0-next.1
  - @equinor/fusion-framework-module-navigation@8.0.0-next.1
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.4
  - @equinor/fusion-framework-react@9.0.5-next.1
  - @equinor/fusion-framework-react-module@4.0.7-next.1
  - @equinor/fusion-imports@2.0.8-next.0

## 2.0.4

### Patch Changes

- Updated dependencies [26bce27]
- Updated dependencies [b5a3976]
- Updated dependencies [dd82e2f]
- Updated dependencies [b5a3976]
  - @equinor/fusion-framework-cli@15.7.2
  - @equinor/fusion-framework-module-telemetry@7.2.3
  - @equinor/fusion-framework-app@13.2.2
  - @equinor/fusion-framework@9.0.7

## 2.0.4-next.2

### Patch Changes

- Updated dependencies [a27f40f]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.3
  - @equinor/fusion-framework-cli@15.7.2-next.2
  - @equinor/fusion-framework@9.1.0-next.2
  - @equinor/fusion-framework-app@13.3.0-next.2

## 2.0.4-next.1

### Patch Changes

- Updated dependencies
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.2
  - @equinor/fusion-framework-app@13.3.0-next.1
  - @equinor/fusion-framework@9.1.0-next.1
  - @equinor/fusion-framework-cli@15.7.2-next.1

## 2.0.4-next.0

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-app@13.3.0-next.0
  - @equinor/fusion-framework@9.1.0-next.0
  - @equinor/fusion-framework-module-app@8.3.0-next.0
  - @equinor/fusion-framework-module-feature-flag@2.2.0-next.0
  - @equinor/fusion-framework-module-navigation@8.0.0-next.0
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0
  - @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-cli@15.7.2-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 2.0.3

### Patch Changes

- @equinor/fusion-framework@9.0.6
  - @equinor/fusion-framework-cli@15.7.1
  - @equinor/fusion-framework-app@13.2.1

## 2.0.2

### Patch Changes

- Updated dependencies [df90ccb]
  - @equinor/fusion-framework-cli@15.7.0

## 2.0.1

### Patch Changes

- Updated dependencies [0ea9997]
  - @equinor/fusion-framework-app@13.2.0
  - @equinor/fusion-framework-cli@15.6.3

## 2.0.0

### Major Changes

- 1aeab73: Require Vitest 5 and the matching Vitest browser integrations.
  
  The plugin now declares `vitest@^5.0.0` and `@vitest/browser-playwright@^5.0.0` as peers, and requires `vitest-browser-react@^2.3.0` for Vitest 5 support.
  
  Migration: upgrade your test dependencies together before updating this plugin.
  
  ```sh
  pnpm add -D vitest@^5 @vitest/browser-playwright@^5 vitest-browser-react@^2.3.0
  ```
  
  Projects that must remain on Vitest 4 should stay on the previous major version of this plugin.

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- Updated dependencies [72f0bdc]
- Updated dependencies [79014cd]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-module-app@8.2.2
  - @equinor/fusion-framework-react@9.0.4
  - @equinor/fusion-framework-react-module@4.0.6
  - @equinor/fusion-framework-app@13.1.11
  - @equinor/fusion-framework-cli@15.6.2
  - @equinor/fusion-framework@9.0.5
  - @equinor/fusion-framework-module-feature-flag@2.1.3
  - @equinor/fusion-framework-module@6.1.6
  - @equinor/fusion-framework-module-navigation@7.0.12
  - @equinor/fusion-framework-module-telemetry@7.2.2
  - @equinor/fusion-imports@2.0.7

## 1.0.16

### Patch Changes

- @equinor/fusion-framework-cli@15.6.1

## 1.0.15

### Patch Changes

- Updated dependencies [df4548d]
  - @equinor/fusion-framework-cli@15.6.0

## 1.0.14

### Patch Changes

- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
  - @equinor/fusion-framework-cli@15.5.4
  - @equinor/fusion-framework@9.0.4
  - @equinor/fusion-framework-app@13.1.10

## 1.0.13

### Patch Changes

- Updated dependencies [579ad43]
- Updated dependencies [a23ec8a]
- Updated dependencies [a23ec8a]
  - @equinor/fusion-framework-app@13.1.9
  - @equinor/fusion-framework-module-telemetry@7.2.1
  - @equinor/fusion-framework-cli@15.5.3
  - @equinor/fusion-framework@9.0.3

## 1.0.12

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [78aa819]
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework@9.0.2
  - @equinor/fusion-framework-app@13.1.8
  - @equinor/fusion-framework-module-app@8.2.1
  - @equinor/fusion-framework-module-feature-flag@2.1.2
  - @equinor/fusion-framework-module-navigation@7.0.11
  - @equinor/fusion-framework-module-telemetry@7.2.0
  - @equinor/fusion-framework-react@9.0.3
  - @equinor/fusion-framework-cli@15.5.2
  - @equinor/fusion-framework-module@6.1.5
  - @equinor/fusion-framework-react-module@4.0.5
  - @equinor/fusion-imports@2.0.6

## 1.0.11

### Patch Changes

- @equinor/fusion-framework-cli@15.5.1

## 1.0.10

### Patch Changes

- Updated dependencies [9258fb1]
- Updated dependencies [efdf820]
  - @equinor/fusion-framework-cli@15.5.0

## 1.0.9

### Patch Changes

- Updated dependencies [d906127]
  - @equinor/fusion-imports@2.0.5
  - @equinor/fusion-framework-cli@15.4.2

## 1.0.8

### Patch Changes

- 43bc1f0: Add an end-to-end Roles V2 adoption guide covering production configuration, active-only and claim-capable React flows, component tests, persona-aware HTTP mocks, Playwright identity, recovery failures, and trusted backend authorization boundaries.
  
  Refs https://github.com/equinor/fusion-core-tasks/issues/2102
- Updated dependencies [43bc1f0]
  - @equinor/fusion-framework@9.0.1
  - @equinor/fusion-framework-app@13.1.7
  - @equinor/fusion-framework-cli@15.4.1

## 1.0.7

### Patch Changes

- c1924f9: Configure deterministic mock token acquisition from the active Vitest account and requested scopes.
- Updated dependencies [c1924f9]
- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-cli@15.4.0
  - @equinor/fusion-framework@9.0.0
  - @equinor/fusion-framework-app@13.1.6
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-react@9.0.2

## 1.0.6

### Patch Changes

- f0e9cc0: Internal: use the workspace Playwright catalog so all packages resolve a single compatible version.
- @equinor/fusion-framework-cli@15.3.6
  - @equinor/fusion-framework-module-telemetry@7.1.2
  - @equinor/fusion-framework-app@13.1.5
  - @equinor/fusion-framework@8.1.4

## 1.0.5

### Patch Changes

- Updated dependencies [e54d1ef]
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-cli@15.3.5
  - @equinor/fusion-framework-app@13.1.4
  - @equinor/fusion-framework@8.1.3

## 1.0.4

### Patch Changes

- Updated dependencies [f7fceec]
- Updated dependencies [929b52c]
- Updated dependencies [9a9f107]
  - @equinor/fusion-framework-cli@15.3.4
  - @equinor/fusion-framework-module-app@8.1.2
  - @equinor/fusion-framework-app@13.1.3

## 1.0.3

### Patch Changes

- Updated dependencies [e3555f9]
  - @equinor/fusion-framework-cli@15.3.3

## 1.0.2

### Patch Changes

- Updated dependencies [086fec5]
- Updated dependencies [98ff08c]
- Updated dependencies [9fc39ae]
- Updated dependencies [b5c6737]
- Updated dependencies [3acf1f7]
  - @equinor/fusion-framework-cli@15.3.2
  - @equinor/fusion-framework-app@13.1.2
  - @equinor/fusion-framework@8.1.2

## 1.0.1

### Patch Changes

- d48a913: Install the feature-flag and telemetry framework modules with the React app Vitest plugin so applications do not need to declare them separately to run tests. The plugin automatically enables the parent feature-flag mock only when the application declares the feature-flag module as a runtime dependency.
- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-framework-app@13.1.1
  - @equinor/fusion-framework-cli@15.3.1
  - @equinor/fusion-framework@8.1.1
  - @equinor/fusion-framework-module-app@8.1.1
  - @equinor/fusion-framework-module-feature-flag@2.1.1
  - @equinor/fusion-framework-module@6.1.4
  - @equinor/fusion-framework-module-navigation@7.0.10
  - @equinor/fusion-framework-module-telemetry@7.1.1
  - @equinor/fusion-framework-react@9.0.1
  - @equinor/fusion-framework-react-module@4.0.4
  - @equinor/fusion-imports@2.0.4

## 1.0.0

### Minor Changes

- f663b46: Add `@equinor/fusion-framework-vitest-plugin-react-app`: Vitest/`vitest-browser-react` helpers for testing a Fusion Framework React application inside a real, mock-backed application module scope — the same `FrameworkProvider` + `ModuleProvider` nesting `renderApp`/`createComponent` wire up in production, backed by `mockFramework` and `mockAppModules` (`@equinor/fusion-framework-app/mock`).
  
  ```tsx
  import { renderAppHook } from '@equinor/fusion-framework-vitest-plugin-react-app';
  import { useAccessToken } from '@equinor/fusion-framework-react-app/msal';
  
  const { result } = await renderAppHook(() => useAccessToken({ scopes: ['User.Read'] }));
  await vi.waitFor(() => expect(result.current.pending).toBe(false));
  ```
  
  Highlights:
  
  - `renderAppHook`/`renderAppComponent` — render a hook or component against the real `event`/`http`/`msal` module pipeline, with only the network boundary faked; the result carries a nested `fusion: { framework, app }` for driving a module directly after the initial render.
  - `testApp` — a `vitest` `test` extended with `appEnv`/`configureApp`/`configureFusion`/`app`/`render`/`renderHook` fixtures, for a test file whose cases share one mocked scope. `configureApp` composes with the base app-module mock; `configureFusion` composes with the base parent-framework mock (app manifest and navigation) for extending framework-scope modules such as feature flags, service discovery, or navigation history.
  - `appTestVitePlugin` — a Vite plugin resolving an application's own manifest, config, and module-configurator (the same pipeline `ffc app build`/`ffc app dev` use) as virtual modules, with `entrypoint` inferred from the Vitest project's own root (via `configResolved`) when not given explicitly, so each cookbook's `vitest.config.ts` needs no `entrypoint` override when run as part of a multi-project Vitest run.
  - A `/test` entry-point exporting `test`/`render`, pre-seeded from the resolved manifest/config/configure once `appTestVitePlugin` is registered — no per-test `env`/`configure` wiring — plus `mergeEnvConfig` for overriding one endpoint's URL (or an `environment` value) on `appEnv` without dropping the rest of the app's `AppConfig`.
  - A `/config` entry-point exporting `defineProject`: a drop-in for Vitest's own `defineProject`, pre-wired with `appTestVitePlugin` and the `@vitest/browser-playwright`/`chromium` browser provider, so a consuming app's own `vitest.config.ts` needs no browser-provider boilerplate:
  
    ```ts
    import { defineProject } from '@equinor/fusion-framework-vitest-plugin-react-app/config';
    import { name, version } from './package.json' with { type: 'json' };
  
    export default defineProject({ test: { name: `${name}@${version}` } });
    ```
  
    `defineProject` defaults `test.browser.viewport` to `1024x768` instead of Vitest's own mobile-sized default, matching the low, fixed resolution most Fusion apps see in production through Citrix (pass `test.browser.viewport` to use a different size), sets `server.warmup.clientFiles: ['src/**/*.{ts,tsx}']` so lazily/code-split-imported source (e.g. route components reached only through dynamic `import()`) is transformed up front instead of forcing a page reload mid-test, and excludes `.d.ts` files from the default `server.warmup.clientFiles`/`optimizeDeps.entries` globs so a CJS-style declaration file (e.g. one using `export =`) does not fail the Vite warmup scan. `override` is deep-merged onto the default config via Vite's own `mergeConfig` (a plain object), or applied to the default config outright (a function receiving it) — for changes `mergeConfig` can't express, such as swapping `test.browser.provider` for a different `@vitest/browser-*` provider.
  - The mocked framework enables the feature-flag mock by default (no flags enabled) when `@equinor/fusion-framework-module-feature-flag` is installed, so `useFeature` needs no `localStorage`/URL seeding in tests, and defaults navigation to in-memory history rather than browser history (which leaked URL/history state between tests) — `configureFusion`/`enableNavigation` can still opt back into browser history for a test that specifically needs it.
  
  `@vitest/browser-playwright` and `playwright` are peer dependencies of the package. Package documentation provides task-focused guides for setup, configuration, advanced fixtures, module mocks, and troubleshooting so npm, GitHub, and retrieval clients use the same canonical source as the VuePress site.

### Patch Changes

- f663b46: Document `test.override(...)` for overriding a fixture (`configure`, `fusion`, etc.) within a
  single test file or `describe` block, alongside the existing `test.extend(...)` guide, in the
  package's "Advanced usage" doc (`docs/advanced.md`).
- f663b46: Add a "Migrate an existing app" guide (`docs/migrating-an-existing-app.md`) covering how to
  move a suite from `@testing-library/react`/jsdom/happy-dom onto this package: installing
  Browser Mode, replacing hand-rolled `vi.mock`s of Fusion hooks with each module's `enable*Mock`
  entry point, porting a hand-written mock HTTP server to `createRouterMiddleware`, composing a
  router fixture with a domain-state fixture in one file, and updating renders/assertions to the
  async `vitest-browser-react` API. Linked from the package README and from
  `docs/overview.md` and `testing-choosing-a-layer.md`.
- f663b46: Add a "Why Browser Mode is the default" guide (`docs/why-browser-mode.md`) explaining
  the rationale for defaulting to real Chromium over DOM emulation (the documented React 19 peer
  dependency crash in the previous renderer, plus the framework's real-module testing philosophy),
  the actual performance tradeoff (a real browser is slower, not faster — this was a fidelity
  choice, not a speed optimization), and how to bring your own renderer for a single test file by
  composing `mockFramework`/`mockAppModules`/`FrameworkProvider`/`ModuleProvider` directly with a
  different render function (e.g. `@testing-library/react` on `happy-dom`). Linked from the
  package README and `docs/overview.md`.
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
  - @equinor/fusion-framework-app@13.1.0
  - @equinor/fusion-framework-cli@15.3.0
  - @equinor/fusion-framework@8.1.0
  - @equinor/fusion-framework-module-feature-flag@2.1.0
  - @equinor/fusion-imports@2.0.3
  - @equinor/fusion-framework-module-app@8.1.0
  - @equinor/fusion-framework-module@6.1.3
  - @equinor/fusion-framework-module-navigation@7.0.9
  - @equinor/fusion-framework-react-module@4.0.3
  - @equinor/fusion-framework-react@9.0.0
