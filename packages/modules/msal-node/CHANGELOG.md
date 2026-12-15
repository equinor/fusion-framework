# @equinor/fusion-framework-module-msal-node

## 4.3.3-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0

## 4.3.2

### Patch Changes

- Updated dependencies [0e01ec4]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 4.3.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 4.3.0

### Minor Changes

- e5180fc: Record Node authentication outcomes when a telemetry module is registered. Providers record
  `fusion.msal-node.acquire-token.duration`, `fusion.msal-node.login.duration` and
  `fusion.msal-node.logout.duration`, with one sanitized failure exception per failure.
  Tokens, scopes, accounts, device codes and original errors are never recorded, results and
  errors are unchanged, and static `token_only` providers are never instrumented. Calls for a telemetry export request, marked with
  `markTelemetryExportRequest`, are not recorded. Without
  telemetry the provider is untouched, and the package stays Node-compatible.
  
  Ref: #5804.

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-telemetry@8.0.0
  - @equinor/fusion-framework-module@6.2.0

## 4.3.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 4.3.0-next.0

### Minor Changes

- f150ff4: Record Node authentication outcomes when a telemetry module is registered. Providers record
  `fusion.msal-node.acquire-token.duration`, `fusion.msal-node.login.duration` and
  `fusion.msal-node.logout.duration`, with one sanitized failure exception per failure.
  Tokens, scopes, accounts, device codes and original errors are never recorded, results and
  errors are unchanged, and static `token_only` providers are never instrumented. Calls for a telemetry export request, marked with
  `markTelemetryExportRequest`, are not recorded. Without
  telemetry the provider is untouched, and the package stays Node-compatible.
  
  Ref: #5804.

### Patch Changes

- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 4.2.5

### Patch Changes

- b5a3976: Internal: bump `@azure/msal-node` from 7.2.0 to 7.2.1, including `@azure/msal-common` from 16.16.0 to 16.16.1.

## 4.2.4

### Patch Changes

- 72f0bdc: `AuthProvider`, `AuthProviderInteractive`, `AuthProviderDeviceCode`, `AuthTokenProvider`, and the mock `MockAuthProvider` now extend `BaseModuleProvider` and expose the package `version`, so the CLI no longer emits `ModuleConfigurator.provider.invalidBase` and `ModuleConfigurator.provider.versionMissing` warnings for the auth module. Each provider also gains a `dispose()` method. Constructor signatures are unchanged, and access tokens are not passed to the base class.
  
  Resolves equinor/fusion-core-tasks#2389
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 4.2.3

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.

## 4.2.2

### Patch Changes

- 02473c5: Internal: bump `@azure/msal-node-extensions` from `5.4.0` to `5.5.0`.
- 086fec5: Internal: bump `open` from `11.0.1` to `11.0.2`.
- f87f4d5: Internal: bump `@azure/msal-node` from 5.6.0 to 6.0.0.

## 4.2.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 4.2.0

### Minor Changes

- f663b46: Add `MockAuthProvider`, a configurable `IAuthProvider` test double, exported from a new `/mock` subpath (`@equinor/fusion-framework-module-msal-node/mock`).
  
  Unlike `token_only` mode's `AuthTokenProvider` — a single fixed token where `login`/`logout` always throw — `MockAuthProvider` actually implements `login`/`logout`: a test can drive the provider from signed-out to signed-in (and back), and control the returned `AuthenticationResult`'s access token and `expiresOn`, including setting an expiry in the past to exercise a consuming application's own token-refresh logic. No real `@azure/msal-node` network calls are made, and no browser or local callback server is opened.
  
  ```typescript
  import { enableAuthMock } from '@equinor/fusion-framework-module-msal-node/mock';
  
  const auth = enableAuthMock(configurator, (auth) => {
    auth.setAccount({ username: 'ada@equinor.com', signedOut: true });
  });
  
  await auth.login({ request: { scopes: ['User.Read'] } });
  const token = await auth.acquireAccessToken({ request: { scopes: ['User.Read'] } });
  
  // simulate an expired token
  auth.setExpiresOn(new Date(Date.now() - 1000));
  ```
  
  `MockAuthProvider` registers as the `'auth'` module's provider exactly like any real implementation — no special-cased wiring in the module itself. This does not change or replace `token_only` mode, which remains the right choice for CI/CD scenarios needing a static token.
  
  Related: equinor/fusion-core-tasks#1665.

## 4.1.3

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` warnings (`require-intent-comment`, `require-tsdoc`, `single-export-per-file`, `no-todo-without-issue`). Split the error class hierarchy in `error.ts` into individual files under `errors/` to resolve `single-export-per-file` without conflicting with TSDoc adjacency, added missing constructor/`@param`/`@returns` TSDoc, added intent comments to control-flow blocks, and referenced tracking issue #5097 for a `noExplicitAny` TODO.
- 80c3e4a: Internal: restore the `./error` subpath export. It broke when `error.ts` was split into individual files under `errors/` for `single-export-per-file` compliance without keeping a re-export at the original path. `error.ts` is now a barrel re-exporting `AuthServerError`, `AuthServerTimeoutError`, `NoAccountsError`, and `SilentTokenAcquisitionError` — no breaking change.
- 80c3e4a: Internal: renamed 45 source files across these packages to comply with the `filename-convention` lint rule (e.g. `AIConfigurator.ts` → `AiConfigurator.ts`, `BookmarkProvider.actions.ts` → `bookmark-actions.ts`, `errors/app-build-error.ts` → `errors/AppBuildError.ts`, `plugins/api/plugin.ts` → `plugins/api/ApiPlugin.ts`, `errors.ts` → `UnsupportedApiVersion.ts`, etc.). Also added `enable-signalr.ts` to the `filename-convention` exclude list since the suggested rename would incorrectly split the "SignalR" brand name. No public API changes.

## 4.1.2

### Patch Changes

- 3e82dee: Move `@azure/msal-node-extensions` to `optionalDependencies` and convert its static import to a dynamic loader.

  The native `keytar` addon (required by `msal-node-extensions` for OS keychain access) previously caused `pnpm install` to fail on Linux environments without `libsecret-1`, and the static top-level import caused the module to fail to load entirely when the optional build did not succeed.

  Token cache persistence remains fully functional in interactive desktop environments. When the optional dependency is absent, a clear, actionable error is thrown at call-time instead of a raw `ERR_MODULE_NOT_FOUND` at import-time.

## 4.1.1

### Patch Changes

- 51e6e50: Internal: bump `@azure/msal-node` from `5.0.2` to `5.1.4` and `@azure/msal-node-extensions` from `5.0.2` to `5.1.4`.

## 4.1.0

### Minor Changes

- ece8f42: Add `device_code` authentication mode for interactive CLI login.

  The new `AuthProviderDeviceCode` class prompts the user to visit a URL and enter a code, then exchanges it for tokens. This enables CLI tools to authenticate without a client secret, using the standard MSAL device code flow.

  Ref: https://github.com/equinor/fusion-framework/issues/1008

## 4.0.2

### Patch Changes

- d14caa6: Internal: Bump `@azure/msal-node-extensions` from 5.0.2 to 5.1.3.
- 4f71408: Internal: Bump `@azure/msal-node` from 5.0.2 to 5.1.3.

## 4.0.1

### Patch Changes

- 6872aad: Internal: update resolved `@azure/msal-node-extensions` from 5.0.2 to 5.1.2.

  Lock-step minor bump with `@azure/msal-node`, keeping the MSAL Node extension libraries aligned. No breaking changes — lockfile-only bump within the existing `^5.0.2` range constraint.

- 5c836fb: Internal: update resolved `@azure/msal-node` from 5.0.2 to 5.1.2.

  Lock-step minor bump with `@azure/msal-browser`, keeping both MSAL libraries aligned. Includes bug fixes and minor improvements. No breaking changes — lockfile-only bump within the existing `^5.0.2` range constraint.

## 4.0.0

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
  - @equinor/fusion-framework-module@6.0.0

## 3.0.1

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module@5.0.6

## 3.0.0

### Major Changes

- [#3929](https://github.com/equinor/fusion-framework/pull/3929) [`46a1c71`](https://github.com/equinor/fusion-framework/commit/46a1c710d9cd2ed20946932ceab2a5e8c0fb8a2b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Require Node.js >= 20 for `@equinor/fusion-framework-module-msal-node` due to upgrading `@azure/msal-node` and `@azure/msal-node-extensions` to v5.

  Migration: upgrade runtimes to Node.js 20+.

## 2.0.3

### Patch Changes

- [#3766](https://github.com/equinor/fusion-framework/pull/3766) [`19ee28f`](https://github.com/equinor/fusion-framework/commit/19ee28fc0f6108fc59f0098b449a511221d2d860) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: upgrade `open` from 10.2.0 to 11.0.0 (requires Node.js ≥20). New features include improved WSL/PowerShell support, better error handling with AggregateError, and Linux chromium fallback.

## 2.0.2

### Patch Changes

- [#3828](https://github.com/equinor/fusion-framework/pull/3828) [`24403fc`](https://github.com/equinor/fusion-framework/commit/24403fc96d24d942f0c9632ed900b1a0f4065c1e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update `@azure/msal-node` dependency from 3.8.3 to 3.8.4.

  This patch release includes security fixes for React and Next.js CVEs and updates `@azure/msal-common` to v15.13.3.

## 2.0.1

### Patch Changes

- [#3789](https://github.com/equinor/fusion-framework/pull/3789) [`0d31799`](https://github.com/equinor/fusion-framework/commit/0d31799be8da15b7ee4ddca643d6dc684092b905) Thanks [@odinr](https://github.com/odinr)! - Update @azure/msal-node from 3.7.3 to 3.8.3 and @azure/msal-node-extensions from 1.5.11 to 1.5.25.

  This patch update includes bug fixes and improvements to the MSAL Node.js library, including enhanced logging to HttpClient and compatibility updates.

  Closes #3780
  Closes #3781

## 2.0.0

### Major Changes

- [#3714](https://github.com/equinor/fusion-framework/pull/3714) [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8) Thanks [@odinr](https://github.com/odinr)! - Update AuthProvider interfaces to match MSAL v4 API format.

  This is a breaking change that updates the method signatures:
  - `login(options: { scopes: string[] })` → `login(options: { request: { scopes: string[] } })`
  - `acquireAccessToken(options: { scopes: string[]; interactive?: boolean })` → `acquireAccessToken(options: { request: { scopes: string[] }; interactive?: boolean })`

  **Migration:** Update all calls to use the new `{ request: { scopes } }` format.

  ```typescript
  // Before
  await authProvider.login({ scopes: ["user.read"] });
  await authProvider.acquireAccessToken({ scopes: ["api.read"] });

  // After
  await authProvider.login({ request: { scopes: ["user.read"] } });
  await authProvider.acquireAccessToken({ request: { scopes: ["api.read"] } });
  ```

  Fixes TypeScript compilation errors and ensures API consistency with MSAL v4.

## 1.0.8

### Patch Changes

- [#3674](https://github.com/equinor/fusion-framework/pull/3674) [`fe667d5`](https://github.com/equinor/fusion-framework/commit/fe667d54a8b9cb030ed7c2f2a6465c80b1b6b4f2) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @azure/msal-node from 3.8.0 to 3.8.1

  ## Changes
  - Update AccountEntity.getAccountInfo method
  - Fixed minor type error in BaseManagedIdentitySource.ts
  - Improved Managed Identity JSDocs
  - Bump @azure/msal-common to v15.13.1

  This patch release includes bug fixes and documentation improvements for enhanced reliability and developer experience.

- Updated dependencies [[`cd06a8a`](https://github.com/equinor/fusion-framework/commit/cd06a8a8de86a44edf349103fb9da6c8615a1d59)]:
  - @equinor/fusion-framework-module@5.0.5

## 1.0.7

### Patch Changes

- [#3448](https://github.com/equinor/fusion-framework/pull/3448) [`d812d12`](https://github.com/equinor/fusion-framework/commit/d812d12f537a49006602362918613427e618e97e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated @azure/msal-node from 3.7.4 to 3.8.0, including enhanced security features and data boundary claim instrumentation.

## 1.0.6

### Patch Changes

- [#3442](https://github.com/equinor/fusion-framework/pull/3442) [`3b614f8`](https://github.com/equinor/fusion-framework/commit/3b614f87138f5a52f8ccc50ca8c6598ef3db37d6) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update biome to latest version

- Updated dependencies [[`3b614f8`](https://github.com/equinor/fusion-framework/commit/3b614f87138f5a52f8ccc50ca8c6598ef3db37d6)]:
  - @equinor/fusion-framework-module@5.0.2

## 1.0.5

### Patch Changes

- [#3403](https://github.com/equinor/fusion-framework/pull/3403) [`2fff2ea`](https://github.com/equinor/fusion-framework/commit/2fff2ea1e4838627e297b7b401601f1186c95335) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @azure/msal-node from 3.7.3 to 3.7.4

  ### Links
  - [GitHub releases](https://github.com/AzureAD/microsoft-authentication-library-for-js/releases/tag/msal-node-v3.7.4)
  - [npm changelog](https://www.npmjs.com/package/@azure/msal-node?activeTab=versions)

## 1.0.4

### Patch Changes

- [#3209](https://github.com/equinor/fusion-framework/pull/3209) [`4215d80`](https://github.com/equinor/fusion-framework/commit/4215d80799d156a248feb0f195af370907332a33) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated open dependency from 10.1.2 to 10.2.0
  - Internal refactoring: replaced `is-wsl` dependency with `wsl-utils`
  - No breaking changes to public API
  - Improved WSL detection and compatibility
  - No functional changes for consumers

  **Release Notes**: [open v10.2.0](https://github.com/sindresorhus/open/releases/tag/v10.2.0)

- Updated dependencies [[`3049232`](https://github.com/equinor/fusion-framework/commit/30492326336bea0d1af683b89e62a18eceec4402)]:
  - @equinor/fusion-framework-module@5.0.1

## 1.0.3

### Patch Changes

- [#3361](https://github.com/equinor/fusion-framework/pull/3361) [`1f629b5`](https://github.com/equinor/fusion-framework/commit/1f629b556c4e26170b1eb6ad8823c082cb2ac59d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add caution message about Linux support.

## 1.0.2

### Patch Changes

- [#3343](https://github.com/equinor/fusion-framework/pull/3343) [`c1cd89a`](https://github.com/equinor/fusion-framework/commit/c1cd89abad4ca8f232a497316232d1f5ac8c530a) Thanks [@odinr](https://github.com/odinr)! - Comprehensive documentation overhaul with enhanced developer experience and platform-specific guidance.
  - **Complete README rewrite** with modern structure and comprehensive examples
  - **Added detailed API reference** with TypeScript interfaces and method documentation
  - **Enhanced authentication mode documentation** with clear use cases and examples
  - **Added comprehensive configuration guide** with required/optional settings tables
  - **Created platform-specific libsecret setup guide** with Windows, macOS, and Linux instructions
  - **Improved troubleshooting section** with common issues and platform-specific solutions
  - **Added quick start examples** for all authentication modes (token_only, silent, interactive)
  - **Enhanced security documentation** explaining platform keychains and encryption

  **New Documentation:**
  - `docs/libsecret.md` - Platform-specific credential storage setup guide
  - Comprehensive Windows build tools installation instructions
  - Enhanced Linux libsecret installation for multiple distributions
  - macOS troubleshooting and setup guidance

  **Key Improvements:**
  - Clear separation between authentication modes with practical examples
  - Platform-specific installation and troubleshooting guidance
  - Better developer onboarding with quick start examples
  - Comprehensive API reference with TypeScript interfaces
  - Enhanced security documentation explaining credential storage

## 1.0.1

### Patch Changes

- [#3301](https://github.com/equinor/fusion-framework/pull/3301) [`152eecb`](https://github.com/equinor/fusion-framework/commit/152eecbccccd5ee3aafc5d59cebdb9b9554ca026) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update dependency `@azure/msal-node` from 3.7.1 to 3.7.3.

  This update ensures compatibility with the latest features and fixes in `msal-node`.

## 1.0.0

### Major Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - This release makes `@equinor/fusion-framework-module-msal-node` an explicit ESM package by setting `type: "module"` in `package.json` and updating all internal TypeScript imports to use explicit `.js` extensions. This ensures compatibility with NodeNext module resolution and ESM environments, and aligns the runtime and published output with ESM standards.
  - All internal imports now use `.js` extensions (e.g., `import { X } from './foo.js'`)
  - `package.json` now explicitly sets `"type": "module"`
  - `tsconfig.json` updated to use `module` and `moduleResolution` set to `NodeNext`
  - **Dynamic import for libsecret dependency**: Converted `createAuthClient` to use dynamic imports to avoid requiring `libsecret` installation in environments where it's not needed (like CI/CD pipelines)
  - No other runtime logic changes

  **BREAKING CHANGE:**
  Consumers must use ESM-compatible tooling and update any imports of this package to use explicit `.js` extensions for internal imports. CommonJS is no longer supported. This may require changes to build tooling, import paths, and runtime environments if not already ESM-ready.

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module@5.0.0

## 0.1.2

### Patch Changes

- [`391c618`](https://github.com/equinor/fusion-framework/commit/391c618a8ff4e808d904941b0425961a79def7e7) Thanks [@odinr](https://github.com/odinr)! - bump @azure/msal-node from 3.6.1 to 3.7.0

## 0.1.1

### Patch Changes

- [#3091](https://github.com/equinor/fusion-framework/pull/3091) [`a7127fd`](https://github.com/equinor/fusion-framework/commit/a7127fdc54d9f884dca09a8a85a16d0e3a69053e) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @azure/msal-node from 3.5.3 to 3.6.0

## 0.1.0

### Minor Changes

- [#3056](https://github.com/equinor/fusion-framework/pull/3056) [`378bade`](https://github.com/equinor/fusion-framework/commit/378bade86c38e1057afe125fffc0bb06d6927deb) Thanks [@odinr](https://github.com/odinr)! - Easily add secure Azure AD authentication to your Node.js Fusion Framework apps with the new `@equinor/fusion-framework-module-msal-node` package. This module is designed for developers who need to authenticate services, CLI tools, or background jobs against Microsoft Azure using familiar, robust MSAL flows—without the hassle of manual token management or insecure storage.

  **Why use this module?**
  - **Simple integration:** Plug into the Fusion Framework with minimal setup.
  - **Multiple auth flows:** Choose the right authentication mode for your use case—CI/CD, background jobs, or interactive CLI tools.
  - **Secure by default:** Tokens are encrypted and stored safely using `@azure/msal-node-extensions`.
  - **Consistent API:** Acquire tokens the same way across all your Node.js Fusion projects.

  **How to use:**
  1. Install the package in your Fusion Framework Node.js project.
  2. Enable the module and pick your authentication mode (`token_only`, `silent`, or `interactive`).
  3. Use the provided API to acquire tokens for Azure resources—no need to handle refresh logic or storage yourself.
  - Supports token_only, silent, and interactive authentication modes
  - Provides secure, encrypted token storage using `@azure/msal-node-extensions`
  - Integrates with Fusion Framework for seamless authentication
  - Includes comprehensive documentation and usage examples

  ## Example Setups

  ### `token_only` Mode

  ```ts
  import {
    enableAuthModule,
    type MsalNodeModule,
  } from "@equinor/fusion-framework-msal-node";
  import { ModulesConfigurator } from "@equinor/fusion-framework-module";

  const configurator = new ModulesConfigurator<[MsalNodeModule]>();

  enableAuthModule(configurator, (builder) => {
    builder.setMode("token_only");
    builder.setAccessToken("your-access-token"); // Provide your token
  });

  const instance = await initialize();
  console.log(
    await instance.auth.acquireAccessToken({ scopes: ["user.read"] }),
  );
  ```

  ### `silent` Mode

  ```ts
  import {
    enableAuthModule,
    type MsalNodeModule,
  } from "@equinor/fusion-framework-msal-node";
  import { ModulesConfigurator } from "@equinor/fusion-framework-module";

  const configurator = new ModulesConfigurator<[MsalNodeModule]>();

  enableAuthModule(configurator, (builder) => {
    builder.setMode("silent");
    builder.setClientId("your-client-id");
    builder.setTenantId("your-tenant-id");
  });

  const instance = await initialize();
  console.log(
    await instance.auth.acquireAccessToken({ scopes: ["user.read"] }),
  );
  ```

  ### `interactive` Mode

  ```ts
  import {
    enableAuthModule,
    type MsalNodeModule,
  } from "@equinor/fusion-framework-msal-node";
  import { ModulesConfigurator } from "@equinor/fusion-framework-module";

  const configurator = new ModulesConfigurator<[MsalNodeModule]>();

  enableAuthModule(configurator, (builder) => {
    builder.setMode("interactive");
    builder.setClientId("your-client-id");
    builder.setTenantId("your-tenant-id");
    builder.setServerPort(3000); // Local server port for auth callback
    builder.setServerOnOpen((url) => {
      console.log(`Please navigate to: ${url}`);
    });
  });

  const instance = await initialize();
  console.log(await instance.auth.login({ scopes: ["user.read"] }));
  ```

  See README.md for details.
