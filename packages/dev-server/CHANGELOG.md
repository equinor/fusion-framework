# @equinor/fusion-framework-dev-server

## 2.3.9-next.0

### Patch Changes

- 0f4a50a: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910
- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework-vite-plugin-spa@5.2.10-next.0

## 2.3.8

### Patch Changes

- 5a41e0c: Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 2.3.7

### Patch Changes

- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-vite-plugin-spa@5.2.8

## 2.3.6

### Patch Changes

- Updated dependencies [17c063a]
- Updated dependencies [4c6afde]
  - @equinor/fusion-framework-vite-plugin-spa@5.2.7

## 2.3.5

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [de95578]
  - @equinor/fusion-framework-vite-plugin-api-service@3.0.2
  - @equinor/fusion-framework-vite-plugin-spa@5.2.6
  - @equinor/fusion-log@2.0.9

## 2.3.4

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@5.2.5
  - @equinor/fusion-log@2.0.8
  - @equinor/fusion-framework-vite-plugin-api-service@3.0.1

## 2.3.4-next.0

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework-vite-plugin-api-service@3.0.1-next.0
  - @equinor/fusion-framework-vite-plugin-spa@5.2.5-next.0
  - @equinor/fusion-log@2.0.8-next.0

## 2.3.3

### Patch Changes

- 26bce27: Internal: bump locked `@vitejs/plugin-react` from 6.1.2 to 6.2.1. The `^6.0.1` range is unchanged.
- dd82e2f: Internal: bump locked Rollup from 4.65.1 to 4.67.4 for the build and development toolchain.
- Updated dependencies [922767b]
- Updated dependencies [922767b]
- Updated dependencies [dd82e2f]
  - @equinor/fusion-framework-vite-plugin-api-service@3.0.0
  - @equinor/fusion-framework-vite-plugin-spa@5.2.4

## 2.3.3-next.2

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@5.2.4-next.2

## 2.3.3-next.1

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@5.2.4-next.1

## 2.3.3-next.0

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@5.2.4-next.0

## 2.3.2

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.
- Updated dependencies [5479006]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-vite-plugin-spa@5.2.3
  - @equinor/fusion-log@2.0.7
  - @equinor/fusion-framework-vite-plugin-api-service@2.1.2

## 2.3.1

### Patch Changes

- Updated dependencies [df4548d]
  - @equinor/fusion-framework-vite-plugin-api-service@2.1.1

## 2.3.0

### Minor Changes

- f858a7d: Identify dev-server traffic upstream: every request the dev server proxies (service discovery and `/@fusion-api/*` routes) now carries `X-Fusion-Dev-Server-Name` and `X-Fusion-Dev-Server-Version`, so service owners can tell local development and Playwright traffic apart in their telemetry.
  
  Add more headers with the new `api.headers` option:
  
  ```ts
  createDevServer({
    api: {
      serviceDiscoveryUrl: 'https://discovery.example.com',
      headers: { 'X-Fusion-Mock': 'false' },
    },
  });
  ```

### Patch Changes

- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
  - @equinor/fusion-framework-vite-plugin-api-service@2.1.0
  - @equinor/fusion-framework-vite-plugin-spa@5.2.2

## 2.2.1

### Patch Changes

- Updated dependencies [a23ec8a]
- Updated dependencies [a23ec8a]
  - @equinor/fusion-framework-vite-plugin-spa@5.2.1
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.9

## 2.2.0

### Minor Changes

- 78aa819: Enable development-only OTLP/HTTP logs and browser request spans by setting `FUSION_DEV_SERVER_OTLP_ENDPOINT` to a collector URL when starting the dev server, without changing app code. Same-origin collection routes forward both signals, with app-key and source attributes. W3C trace context connects browser requests to instrumented backends, and active-span logs share their trace IDs.
  
  Existing app telemetry adapters and registered tracer providers take precedence. Production builds are unaffected, and collector outages are reported once without breaking the app.
  
  Ref: equinor/fusion-core-tasks#2241.

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.
- Updated dependencies [0d1e372]
- Updated dependencies [78aa819]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.8
  - @equinor/fusion-framework-vite-plugin-spa@5.2.0
  - @equinor/fusion-log@2.0.6

## 2.1.7

### Patch Changes

- efdf820: Link the analytics documentation to the new "Test analytics locally" guide, which explains how to check tracked features end-to-end with `ffc mock-server` and Playwright.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/2184
- 9258fb1: Document testing help articles locally with `ffc mock-server` and the dev portal help side sheet, linked from the mocking guide and README.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/2155
- Updated dependencies [efdf820]
  - @equinor/fusion-framework-vite-plugin-spa@5.1.0

## 2.1.6

### Patch Changes

- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-vite-plugin-spa@5.0.0

## 2.1.5

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.1.4

## 2.1.4

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.1.3

## 2.1.3

### Patch Changes

- Updated dependencies [1937bfc]
  - @equinor/fusion-log@2.0.5

## 2.1.2

### Patch Changes

- 63a2f54: Internal: bump `@vitejs/plugin-react` from `6.0.5` to `6.1.1`.
- @equinor/fusion-framework-vite-plugin-spa@4.1.2

## 2.1.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-log@2.0.4
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.7
  - @equinor/fusion-framework-vite-plugin-spa@4.1.1

## 2.1.0

### Minor Changes

- f663b46: Expose `DevServerOptions` as an interface so optional development tooling can add typed
  configuration through TypeScript module augmentation.

### Patch Changes

- f663b46: Proxy mock services advertised through `<service>.localhost` via plain `localhost` while preserving
  the service-key path. This avoids `ENOTFOUND` failures on Linux runners without changing normal
  upstream service proxying.
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-log@2.0.3
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.6
  - @equinor/fusion-framework-vite-plugin-spa@4.1.0

## 2.0.19

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.17

## 2.0.18

### Patch Changes

- 0d9d876: Internal: bump transitive dependencies bundled into these packages' build output via `pnpm.overrides` — `undici` (`<7.29.0`), `brace-expansion` (`<2.1.4`), `fast-uri` (`<3.1.5`), and `postcss` (`<=8.5.22`) — to resolve Dependabot security alerts. These packages bundle their dependency tree (rollup/vite build) and are therefore always changesetted for dependency changes, even when only the root lockfile resolution moves.
  - @equinor/fusion-framework-vite-plugin-spa@4.0.16

## 2.0.17

### Patch Changes

- Updated dependencies [12071a3]
- Updated dependencies [6a3080a]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.5
  - @equinor/fusion-framework-vite-plugin-spa@4.0.15

## 2.0.16

### Patch Changes

- Updated dependencies [3dcaae6]
  - @equinor/fusion-log@2.0.2

## 2.0.15

### Patch Changes

- 80c3e4a: Internal: add a clarifying intent comment to satisfy fusion-lint; no behavior changes.
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
  - @equinor/fusion-log@2.0.1
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.4
  - @equinor/fusion-framework-vite-plugin-spa@4.0.14

## 2.0.14

### Patch Changes

- Updated dependencies [70268ab]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.3
  - @equinor/fusion-framework-vite-plugin-spa@4.0.13

## 2.0.13

### Patch Changes

- Updated dependencies [74beb1c]
  - @equinor/fusion-framework-vite-plugin-spa@4.0.12

## 2.0.12

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.11

## 2.0.11

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.10

## 2.0.10

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.9

## 2.0.9

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.8

## 2.0.8

### Patch Changes

- Updated dependencies [806c623]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.2

## 2.0.7

### Patch Changes

- Updated dependencies [5c05455]
  - @equinor/fusion-framework-vite-plugin-spa@4.0.7

## 2.0.6

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.6

## 2.0.5

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [3005189]
  - @equinor/fusion-framework-vite-plugin-spa@4.0.4

## 2.0.3

### Patch Changes

- @equinor/fusion-framework-vite-plugin-spa@4.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [4f71408]
- Updated dependencies [ee9c669]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.1
  - @equinor/fusion-framework-vite-plugin-spa@4.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [8f16c97]
  - @equinor/fusion-framework-vite-plugin-spa@4.0.1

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

- aa35c46: chore: bump @vitejs/plugin-react from 5.1.4 to 6.0.1
- 32bcf83: Bump `vite` from `7.3.1` to `8.0.0`.

  Vite 8 replaces Rollup with Rolldown and esbuild with Oxc for faster builds.
  No breaking API changes affect this codebase. The `dev-server` peerDependency
  is widened to accept both Vite 7 and Vite 8.

- Updated dependencies [abffa53]
- Updated dependencies [32bcf83]
  - @equinor/fusion-framework-vite-plugin-api-service@2.0.0
  - @equinor/fusion-framework-vite-plugin-spa@4.0.0
  - @equinor/fusion-log@2.0.0

## 1.1.31

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`9d4d520`](https://github.com/equinor/fusion-framework/commit/9d4d520e9d3c3a3c4ef68a96952fbbc6f6d34720), [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.11
  - @equinor/fusion-log@1.1.8
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.5

## 1.1.30

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.10

## 1.1.29

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.9

## 1.1.28

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.8

## 1.1.27

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.7

## 1.1.26

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.6

## 1.1.25

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.5

## 1.1.24

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.4

## 1.1.23

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.3

## 1.1.22

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.2

## 1.1.21

### Patch Changes

- Updated dependencies [[`122752b`](https://github.com/equinor/fusion-framework/commit/122752b075113b206583ec2c46240997162329b8)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.1

## 1.1.20

### Patch Changes

- Updated dependencies [[`d34ebd8`](https://github.com/equinor/fusion-framework/commit/d34ebd82c93acabc88f88e44a725f084af3af5ec)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.1.0

## 1.1.19

### Patch Changes

- Updated dependencies [[`15aaa87`](https://github.com/equinor/fusion-framework/commit/15aaa87e6a8b391c0672db0dcdca4c1cac3b50a7)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.7

## 1.1.18

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.6

## 1.1.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.5

## 1.1.16

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.4

## 1.1.15

### Patch Changes

- Updated dependencies [[`ee6aa77`](https://github.com/equinor/fusion-framework/commit/ee6aa7764776000edab9233ad9a4716b2d85c4eb)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.3

## 1.1.14

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.2

## 1.1.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.1

## 1.1.12

### Patch Changes

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-vite-plugin-spa@3.0.0

## 1.1.11

### Patch Changes

- [#3686](https://github.com/equinor/fusion-framework/pull/3686) [`d6465bc`](https://github.com/equinor/fusion-framework/commit/d6465bc2787a37465e22964803501e44f6b19517) Thanks [@odinr](https://github.com/odinr)! - Update vite peerDependency version constraint from ^6.0.7 to ^7.0.0 to support the latest vite features and improvements.

## 1.1.10

### Patch Changes

- [#3637](https://github.com/equinor/fusion-framework/pull/3637) [`f5b88e7`](https://github.com/equinor/fusion-framework/commit/f5b88e7ff8e896624de67bdf29091ba44bf8a628) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: bump rollup from 4.52.4 to 4.52.5 to fix sourcemap debugId generation; no public API changes.

- Updated dependencies [[`f5b88e7`](https://github.com/equinor/fusion-framework/commit/f5b88e7ff8e896624de67bdf29091ba44bf8a628), [`1706e4c`](https://github.com/equinor/fusion-framework/commit/1706e4c503d8ef4db46a9572392d23e9c081c82c), [`581306b`](https://github.com/equinor/fusion-framework/commit/581306bb7ace1646548865ea1711255065e90570)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.4
  - @equinor/fusion-framework-vite-plugin-spa@2.0.2

## 1.1.9

### Patch Changes

- [#3652](https://github.com/equinor/fusion-framework/pull/3652) [`8d50adc`](https://github.com/equinor/fusion-framework/commit/8d50adc17e81fc46da81795125832af8add5f678) Thanks [@dependabot](https://github.com/apps/dependabot)! - **Security:** Update Vite to v7.1.12

  This update addresses a security vulnerability in Vite's development server and includes bug fixes for improved compatibility. The update ensures secure development environments and better plugin ecosystem compatibility.

  **Changes:**
  - Updated Vite from v7.1.10 to v7.1.12
  - Includes security fix for development server file system checks
  - Includes compatibility fix for CommonJS plugin
  - No breaking changes or API modifications

  **Security Fix (v7.1.11):**
  - **dev**: trim trailing slash before `server.fs.deny` check ([#20968](https://github.com/vitejs/vite/issues/20968))
    - Prevents potential path traversal vulnerability in development server
    - Only affects development environment, not production builds

  **Bug Fix (v7.1.12):**
  - **deps**: downgrade commonjs plugin to 28.0.6 to avoid rollup/plugins issues ([#20990](https://github.com/vitejs/vite/issues/20990))
    - Improves compatibility with Rollup plugin ecosystem
    - Prevents potential build issues

  All packages using Vite as a development dependency are updated to the latest secure version. This is a patch-level security and bug fix update that maintains full compatibility with existing functionality.

  closes: https://github.com/equinor/fusion/issues/723

- Updated dependencies [[`8d50adc`](https://github.com/equinor/fusion-framework/commit/8d50adc17e81fc46da81795125832af8add5f678)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.3
  - @equinor/fusion-framework-vite-plugin-spa@2.0.1

## 1.1.8

### Patch Changes

- Updated dependencies [[`0dd31cd`](https://github.com/equinor/fusion-framework/commit/0dd31cd1078b383ddab4a8cf1bb03d502e214715), [`31e2581`](https://github.com/equinor/fusion-framework/commit/31e2581fca2765dc7caf54f74db3db51020b53b7)]:
  - @equinor/fusion-framework-vite-plugin-spa@2.0.0

## 1.1.7

### Patch Changes

- Updated dependencies [[`dd560e7`](https://github.com/equinor/fusion-framework/commit/dd560e75683788c875c6ba1e78463ae18d57fce2)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.2.2

## 1.1.6

### Patch Changes

- Updated dependencies [[`b6a64d9`](https://github.com/equinor/fusion-framework/commit/b6a64d94bad7248c06b3aa7d65d7d698052437c7)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.2.1

## 1.1.5

### Patch Changes

- Updated dependencies [[`99a3c26`](https://github.com/equinor/fusion-framework/commit/99a3c26275c2089c3708124f5819ce383d8dc3dc)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.2.0

## 1.1.4

### Patch Changes

- [#3532](https://github.com/equinor/fusion-framework/pull/3532) [`63ecde5`](https://github.com/equinor/fusion-framework/commit/63ecde5c29e775b341c3fac0c1eeb7123db5e2db) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite from 7.1.8 to 7.1.9 across development tools and plugins.

  This patch update fixes bugs and improves stability in the vite dependency.

- Updated dependencies [[`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1), [`63ecde5`](https://github.com/equinor/fusion-framework/commit/63ecde5c29e775b341c3fac0c1eeb7123db5e2db), [`d1098f7`](https://github.com/equinor/fusion-framework/commit/d1098f7eeff04380c9e05e4a7a7d6b16e1d95884)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.1.4
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.2

## 1.1.3

### Patch Changes

- [`56c27ec`](https://github.com/equinor/fusion-framework/commit/56c27ec9de03e07e725eecfdf2c028a1e29b6ece) Thanks [@odinr](https://github.com/odinr)! - Updated workspace dependencies to use exact version specifiers for consistent release behavior.
  - Changed workspace dependencies from `workspace:^` to `workspace:*` across CLI, dev-server, and SPA vite plugin packages
  - Ensures exact version resolution within the monorepo for predictable builds and releases
  - Affects both dependencies and devDependencies where applicable

- Updated dependencies [[`56c27ec`](https://github.com/equinor/fusion-framework/commit/56c27ec9de03e07e725eecfdf2c028a1e29b6ece)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.1.3

## 1.1.2

### Patch Changes

- [#3432](https://github.com/equinor/fusion-framework/pull/3432) [`528d72c`](https://github.com/equinor/fusion-framework/commit/528d72c04066f93fca1fa6469f33ec8d5383dcdc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated vite from 7.1.5 to 7.1.7, including bug fixes for HMR, build system, and glob imports.

- Updated dependencies [[`528d72c`](https://github.com/equinor/fusion-framework/commit/528d72c04066f93fca1fa6469f33ec8d5383dcdc)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.1
  - @equinor/fusion-framework-vite-plugin-spa@1.1.1

## 1.1.1

### Patch Changes

- [#3443](https://github.com/equinor/fusion-framework/pull/3443) [`2291483`](https://github.com/equinor/fusion-framework/commit/2291483b10ea288102155839dc47dcfe2addc22c) Thanks [@eikeland](https://github.com/eikeland)! - Fix OPTIONS requests missing Allow header after Vite 7 update
  - Disabled Vite's internal CORS handling by setting `server.cors: false`
  - This allows backend services to properly handle OPTIONS requests with correct headers
  - Resolves issue where OPTIONS requests were not forwarded to backend after Vite 7 upgrade
  - Backend services can now include Allow, Access-Control-Allow-Methods, and other CORS headers

  closes: #3436

## 1.1.0

### Minor Changes

- [#3349](https://github.com/equinor/fusion-framework/pull/3349) [`c511123`](https://github.com/equinor/fusion-framework/commit/c511123c835e24e9ddefcc4c47c2455f5df12087) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vite from 6.x to 7.1.5

  Major version update of Vite build tool across all packages. This update includes:
  - Enhanced build performance and caching
  - Better error reporting with code frames
  - Improved TypeScript integration
  - Updated plugin ecosystem compatibility
  - New development server features

  ### Links
  - [Vite 7.1.5 Release Notes](https://github.com/vitejs/vite/releases/tag/v7.1.5)
  - [Vite 7.x Migration Guide](https://vitejs.dev/guide/migration)

### Patch Changes

- [#3391](https://github.com/equinor/fusion-framework/pull/3391) [`7792659`](https://github.com/equinor/fusion-framework/commit/7792659bf2ade10dba5e54c610d5abff522324b6) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vitest from 2.0.1 to 3.2.4

  Major version update of Vitest testing framework for dev-server package.

  ### Breaking Changes
  - Updated from Vitest v2 to v3
  - Test runner behavior improvements

  ### New Features
  - Enhanced test performance
  - Better error handling and reporting
  - Updated Vite integration (v6.3.5)

  ### Links
  - [Vitest v3.2.4 Release Notes](https://github.com/vitest-dev/vitest/releases/tag/v3.2.4)
  - [Vitest v3 Migration Guide](https://vitest.dev/guide/migration.html)

- Updated dependencies [[`c511123`](https://github.com/equinor/fusion-framework/commit/c511123c835e24e9ddefcc4c47c2455f5df12087)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.2.0
  - @equinor/fusion-framework-vite-plugin-spa@1.1.0

## 1.0.3

### Patch Changes

- [#2910](https://github.com/equinor/fusion-framework/pull/2910) [`07cc985`](https://github.com/equinor/fusion-framework/commit/07cc9857e1427b574e011cc319518e701dba784d) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated vitest from 2.1.9 to 3.2.4 across all packages.

  ## Breaking Changes
  - **Node.js Requirements**: Requires Node.js 18+ (already satisfied)
  - **Vite Compatibility**: Updated to work with Vite 7.x (already using Vite 7.1.5)
  - **Snapshot Format**: Snapshots now use backtick quotes (\`) instead of single quotes
  - **Coverage API**: New coverage methods `enableCoverage()` and `disableCoverage()`
  - **TypeScript Support**: Enhanced TypeScript integration and type definitions

  ## Security Updates
  - CVE-2025-24963: Browser mode serves arbitrary files (fixed in 2.1.9)
  - CVE-2025-24964: Remote Code Execution vulnerability (fixed in 2.1.9)

  ## Migration Notes
  - Test snapshots may need regeneration due to quote format changes
  - Some test configurations might need updates for new TypeScript support
  - Peer dependency warnings for @vitest/coverage-v8 are expected and safe to ignore

  ## Links
  - [Vitest 3.0 Migration Guide](https://vitest.dev/guide/migration)
  - [Vitest 3.2.4 Release Notes](https://github.com/vitest-dev/vitest/releases/tag/v3.2.4)

- Updated dependencies [[`bae9c95`](https://github.com/equinor/fusion-framework/commit/bae9c9554f335d0384b864436874bded47d00ed8), [`07cc985`](https://github.com/equinor/fusion-framework/commit/07cc9857e1427b574e011cc319518e701dba784d)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.1
  - @equinor/fusion-log@1.1.7
  - @equinor/fusion-framework-vite-plugin-api-service@1.1.1

## 1.0.2

### Patch Changes

- [#3330](https://github.com/equinor/fusion-framework/pull/3330) [`3590104`](https://github.com/equinor/fusion-framework/commit/3590104bdf3bba3386cdec7e2692078e6a92bd01) Thanks [@odinr](https://github.com/odinr)! - Enhanced dev server configuration by removing `vite-tsconfig-paths` plugin.

  > The responsibility for adding the `vite-tsconfig-paths` plugin has been moved to `@equinor/fusion-framework-cli`, which now provides it via the `overrides` parameter in `createDevServerConfig`. This ensures consistent TypeScript path resolution in both development and build environments.
  - Removed `vite-tsconfig-paths` dependency from package.json
  - Removed plugin usage from `create-dev-server-config.ts`

  **Breaking change:**

  If you use `@equinor/fusion-framework-dev-server` outside of the CLI, you must manually add the `vite-tsconfig-paths` plugin to your Vite config overrides to maintain the same TypeScript path resolution behavior.

## 1.0.1

### Patch Changes

- [#3327](https://github.com/equinor/fusion-framework/pull/3327) [`22d6d3b`](https://github.com/equinor/fusion-framework/commit/22d6d3b7753da8ad30054839e8a6083850a208fa) Thanks [@odinr](https://github.com/odinr)! - Enhanced dev server configuration with improved React and TypeScript path resolution support.
  - Added `@vitejs/plugin-react` for better React development experience
  - Added `vite-tsconfig-paths` for improved TypeScript path resolution
  - Updated `create-dev-server-config.ts` to include both plugins in the vite configuration

## 1.0.0

### Major Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - Introduced a new package, `@equinor/fusion-framework-dev-server`, designed to provide a development server tailored for Fusion Framework applications. Built on top of Vite, it seamlessly integrates Vite and Fusion Framework configurations.

  For more details, visit the [GitHub repository](https://github.com/equinor/fusion-framework/tree/main/packages/dev-server/README.md).

  **Features**
  - _`createDevServer` Function_: Simplifies the creation of a development server using a configuration object.
  - _`createDevServerConfig` Function_: Generates a Vite-compatible configuration for the development server.
  - _SPA Support_: Includes `spa.templateEnv` for defining environment variables specific to Single Page Applications.
  - _API Service Discovery_: Enables proxying and route mapping for API services via `api.serviceDiscoveryUrl`.
  - _Dynamic Proxy Routes_: Introduced the `processServices` function to remap Fusion services' URIs and dynamically generate proxy routes.
  - _Logging_: Integrated `@equinor/fusion-log` for customizable logging, with dedicated sub-loggers for SPA and API services.

  **Dependencies**

  The following dependencies were added to support the new package:
  - `@equinor/fusion-framework-vite-plugin-api-service`
  - `@equinor/fusion-framework-vite-plugin-spa`
  - `@equinor/fusion-log`

  **Examples**

  _Using `createDevServer`_

  ```ts
  import { createDevServer } from "@equinor/fusion-framework-dev-server";

  const devServer = await createDevServer({
    spa: {
      templateEnv: {
        portal: {
          id: "dev-portal",
        },
        title: "My Test Dev Server",
      },
    },
    api: {
      serviceDiscoveryUrl: "https://location.of.your.service.discovery",
      processServices: (data, route) => {
        return {
          data: data.concat({
            key: "mock-service",
            name: "Mock Service",
            uri: "/mock-api",
          }),
          routes: [],
        };
      },
    },
  });
  ```

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - update Vite to 6.3.5

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.0.0
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0
  - @equinor/fusion-log@1.1.5

## 1.0.0-next.10

### Patch Changes

- [#3137](https://github.com/equinor/fusion-framework/pull/3137) [`7c58c78`](https://github.com/equinor/fusion-framework/commit/7c58c7868c66b1fc0f720b4ed13d39e0fe505461) Thanks [@odinr](https://github.com/odinr)! - updates from main

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`db34d90`](https://github.com/equinor/fusion-framework/commit/db34d9003d64e4c7cb46cf0c95f0c7a0e7587128) Thanks [@odinr](https://github.com/odinr)! - merge with main

- Updated dependencies [[`7c58c78`](https://github.com/equinor/fusion-framework/commit/7c58c7868c66b1fc0f720b4ed13d39e0fe505461), [`db34d90`](https://github.com/equinor/fusion-framework/commit/db34d9003d64e4c7cb46cf0c95f0c7a0e7587128)]:
  - @equinor/fusion-framework-vite-plugin-api-service@1.0.0-next.2
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.9
  - @equinor/fusion-log@1.1.5-next.0

## 1.0.0-next.9

### Patch Changes

- Updated dependencies [[`5973182`](https://github.com/equinor/fusion-framework/commit/5973182b156adb56137f1fc683635ae15274cc57)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.8

## 1.0.0-next.8

### Patch Changes

- Updated dependencies [[`23fdc8a`](https://github.com/equinor/fusion-framework/commit/23fdc8a80d21ff063b17d8c596c0afc0a891305f)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.7

## 1.0.0-next.7

### Patch Changes

- Updated dependencies [[`713cb15`](https://github.com/equinor/fusion-framework/commit/713cb15c5f1607e7f7285940a58165d97d8e41df)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.6

## 1.0.0-next.6

### Patch Changes

- Updated dependencies [[`ea96493`](https://github.com/equinor/fusion-framework/commit/ea96493d95336f682e31a7b63161783ae7c99a63)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.5

## 1.0.0-next.5

### Patch Changes

- Updated dependencies [[`8870e73`](https://github.com/equinor/fusion-framework/commit/8870e73bd6d4141142c69c11c67b5b154bc80023)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.4

## 1.0.0-next.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.3

## 1.0.0-next.3

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`2ed792a`](https://github.com/equinor/fusion-framework/commit/2ed792a1118f3726f811c4dbdf8d25c69d7bb756) Thanks [@odinr](https://github.com/odinr)! - removed options for server options for `createDevServerConfig`, use overrides instead on `createDevServer`

- Updated dependencies [[`ca8d6c8`](https://github.com/equinor/fusion-framework/commit/ca8d6c834f9df35041ce8c7e2563c452d8b19276), [`7878f59`](https://github.com/equinor/fusion-framework/commit/7878f591c528d463bfbe558094c2c31004db8586)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.2

## 1.0.0-next.2

### Patch Changes

- Updated dependencies [[`96ad5d3`](https://github.com/equinor/fusion-framework/commit/96ad5d3a3aafe7adf5bd7f8e48e58bb19aa95ba8)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.1
  - @equinor/fusion-framework-vite-plugin-api-service@1.0.0-next.1

## 1.0.0-next.1

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`84c16d7`](https://github.com/equinor/fusion-framework/commit/84c16d74c3235f809ce4c3e75868be12010ed695) Thanks [@odinr](https://github.com/odinr)! - Add `prepack` script to `dev-portal` and `dev-server` packages
  - Added a `prepack` script to `@equinor/fusion-framework-dev-portal` and `@equinor/fusion-framework-dev-server` to ensure the build runs before packaging.
  - This helps guarantee that the latest build artifacts are included when publishing these packages.

## 1.0.0-next.0

### Major Changes

- [#3074](https://github.com/equinor/fusion-framework/pull/3074) [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13) Thanks [@odinr](https://github.com/odinr)! - Introduced a new package, `@equinor/fusion-framework-dev-server`, designed to provide a development server tailored for Fusion Framework applications. Built on top of Vite, it seamlessly integrates Vite and Fusion Framework configurations.

  **Features**
  - _`createDevServer` Function_: Simplifies the creation of a development server using a configuration object.
  - _`createDevServerConfig` Function_: Generates a Vite-compatible configuration for the development server.
  - _SPA Support_: Includes `spa.templateEnv` for defining environment variables specific to Single Page Applications.
  - _API Service Discovery_: Enables proxying and route mapping for API services via `api.serviceDiscoveryUrl`.
  - _Dynamic Proxy Routes_: Introduced the `processServices` function to remap Fusion services' URIs and dynamically generate proxy routes.
  - _Logging_: Integrated `@equinor/fusion-log` for customizable logging, with dedicated sub-loggers for SPA and API services.

  **Dependencies**

  The following dependencies were added to support the new package:
  - `@equinor/fusion-framework-vite-plugin-api-service`
  - `@equinor/fusion-framework-vite-plugin-spa`
  - `@equinor/fusion-log`

  **Examples**

  _Using `createDevServer`_

  ```ts
  import { createDevServer } from "@equinor/fusion-framework-dev-server";

  const devServer = await createDevServer({
    spa: {
      templateEnv: {
        portal: {
          id: "dev-portal",
        },
        title: "My Test Dev Server",
      },
    },
    api: {
      serviceDiscoveryUrl: "https://location.of.your.service.discovery",
      processServices: (data, route) => {
        return {
          data: data.concat({
            key: "mock-service",
            name: "Mock Service",
            uri: "/mock-api",
          }),
          routes: [],
        };
      },
    },
  });
  ```

  _Using `createDevServerConfig`_

  ```ts
  import { createDevServerConfig } from "@equinor/fusion-framework-dev-server";

  const config = createDevServerConfig({
    spa: {
      templateEnv: { API_URL: "https://api.example.com" },
    },
    api: {
      serviceDiscoveryUrl: "https://discovery.example.com",
      routes: ["/api"],
    },
  });
  ```

### Patch Changes

- [#3074](https://github.com/equinor/fusion-framework/pull/3074) [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13) Thanks [@odinr](https://github.com/odinr)! - update Vite to 6.3.5

- [#3074](https://github.com/equinor/fusion-framework/pull/3074) [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13) Thanks [@odinr](https://github.com/odinr)! - exported UserConfig interface from vite

- Updated dependencies [[`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13), [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13), [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13), [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13)]:
  - @equinor/fusion-framework-vite-plugin-spa@1.0.0-next.0
  - @equinor/fusion-framework-vite-plugin-api-service@1.0.0-next.0
