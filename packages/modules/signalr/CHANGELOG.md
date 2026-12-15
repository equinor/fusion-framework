# Change Log

## 14.1.4-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.4-next.0
  - @equinor/fusion-framework-module-msal@12.1.3-next.0

## 14.1.3

### Patch Changes

- Updated dependencies [0e01ec4]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 14.1.2

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 14.1.1

### Patch Changes

- 191e993: Internal: bump `@microsoft/signalr` from 10.0.11 to 11.0.0.

## 14.1.0

### Minor Changes

- e5180fc: Record SignalR connection lifecycles when the telemetry module is available:
  `fusion.signalr.connect.duration`, `reconnect.duration` and `disconnect.duration`, with a
  sanitized failure exception for failures, and a `fusion.signalr.connection-lost`
  notification when an established connection closes unexpectedly. Unsubscribing while a
  connection is starting is a cancelled connect, not a failure. Hub names, URLs, tokens and
  messages are never recorded, and connection and reconnection behavior is unchanged.
  
  The module now disposes the provider it created when the host disposes it, so
  telemetry stops at teardown.
  
  Ref: #5804.

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-telemetry@8.0.0

## 14.1.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 14.1.0-next.0

### Minor Changes

- f150ff4: Record SignalR connection lifecycles when the telemetry module is available:
  `fusion.signalr.connect.duration`, `reconnect.duration` and `disconnect.duration`, with a
  sanitized failure exception for failures, and a `fusion.signalr.connection-lost`
  notification when an established connection closes unexpectedly. Unsubscribing while a
  connection is starting is a cancelled connect, not a failure. Hub names, URLs, tokens and
  messages are never recorded, and connection and reconnection behavior is unchanged.
  
  The module now disposes the provider it created when the host disposes it, so
  telemetry stops at teardown.
  
  Ref: #5804.

### Patch Changes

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

## 14.0.4

### Patch Changes

- 72f0bdc: `SignalRModuleProvider` now extends `BaseModuleProvider` and exposes the package `version`, so enabling SignalR no longer emits `ModuleConfigurator.provider.invalidBase` and `ModuleConfigurator.provider.versionMissing` warnings. The provider also gains a `dispose()` method. The constructor signature is unchanged.
  
  Resolves equinor/fusion-core-tasks#2389

## 14.0.3

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 14.0.2

### Patch Changes

- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-module-msal@12.0.0

## 14.0.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 14.0.0

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 13.0.1

### Patch Changes

- 80c3e4a: Internal: resolve `noExplicitAny` Biome warnings in `enableSignalR`'s `IModulesConfigurator<any, any>` overloads (via `biome-ignore`), and safely tighten `Topic`'s `send`/`invoke` rest parameters from `any[]` to `unknown[]` since they are only forwarded to the underlying hub connection call. No public API or behavior change.
- 80c3e4a: Internal: resolve `fusion-lint` warnings (`require-intent-comment`, `require-tsdoc`, `single-export-per-file`, `no-todo-without-issue`). Split `SignalRConfigurator` into its own file, removed stale `eslint-disable` comments (repo uses Biome), and referenced tracking issue #5096 for a `BaseConfigBuilder` migration TODO.
- 80c3e4a: Internal: renamed 45 source files across these packages to comply with the `filename-convention` lint rule (e.g. `AIConfigurator.ts` → `AiConfigurator.ts`, `BookmarkProvider.actions.ts` → `bookmark-actions.ts`, `errors/app-build-error.ts` → `errors/AppBuildError.ts`, `plugins/api/plugin.ts` → `plugins/api/ApiPlugin.ts`, `errors.ts` → `UnsupportedApiVersion.ts`, etc.). Also added `enable-signalr.ts` to the `filename-convention` exclude list since the suggested rename would incorrectly split the "SignalR" brand name. No public API changes.

## 13.0.0

### Patch Changes

- @equinor/fusion-framework-module-msal@10.0.0

## 12.0.0

### Patch Changes

- @equinor/fusion-framework-module-msal@9.0.0

## 11.0.1

### Patch Changes

- a2b9ae4: Internal: Bump `@microsoft/signalr` from 7.0.14 to 10.0.0.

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

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [8f30948]
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-msal@8.0.0
  - @equinor/fusion-framework-module-service-discovery@10.0.0

## 10.0.1

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581), [`db8fa81`](https://github.com/equinor/fusion-framework/commit/db8fa8134b77a628b15e06f7f72b50f04ef97458)]:
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-framework-module-msal@7.3.1
  - @equinor/fusion-framework-module-service-discovery@9.1.1

## 10.0.0

### Patch Changes

- Updated dependencies [[`cb37cae`](https://github.com/equinor/fusion-framework/commit/cb37cae45e06778e8d1ea20faed31b582e49fcae)]:
  - @equinor/fusion-framework-module-msal@7.0.0

## 9.0.0

### Patch Changes

- [#3714](https://github.com/equinor/fusion-framework/pull/3714) [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8) Thanks [@odinr](https://github.com/odinr)! - Update SignalR module to use new MSAL token acquisition API format.

  Internal implementation change to adapt to MSAL interface updates. SignalR module continues to work the same way for consumers.

  Why: Ensures compatibility with updated MSAL module API.

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-module-msal@6.0.0

## 8.0.0

### Patch Changes

- Updated dependencies [[`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295)]:
  - @equinor/fusion-framework-module-msal@5.0.0
  - @equinor/fusion-framework-module-service-discovery@9.0.0

## 7.0.0

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module@5.0.0
  - @equinor/fusion-framework-module-msal@4.0.8
  - @equinor/fusion-framework-module-service-discovery@8.0.18

## 6.0.5

### Patch Changes

- [#3088](https://github.com/equinor/fusion-framework/pull/3088) [`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d) Thanks [@eikeland](https://github.com/eikeland)! - chore: update package typesVersions
  - Updated package.json typesVersions.
  - Ensures backward compatibility with older node versions.
  - Ensured consistency with workspace and repository configuration.

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-module-msal@4.0.7
  - @equinor/fusion-framework-module-service-discovery@8.0.17

## 6.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.16

## 6.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.15

## 6.0.2

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module@4.4.2
  - @equinor/fusion-framework-module-msal@4.0.6
  - @equinor/fusion-framework-module-service-discovery@8.0.14

## 6.0.1

### Patch Changes

- [#3054](https://github.com/equinor/fusion-framework/pull/3054) [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add typesVersions from package.json files

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1
  - @equinor/fusion-framework-module-msal@4.0.5
  - @equinor/fusion-framework-module-service-discovery@8.0.13

## 6.0.0

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42)]:
  - @equinor/fusion-framework-module@4.4.0
  - @equinor/fusion-framework-module-msal@4.0.4
  - @equinor/fusion-framework-module-service-discovery@8.0.12

## 5.0.5

### Patch Changes

- [#3012](https://github.com/equinor/fusion-framework/pull/3012) [`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43) Thanks [@odinr](https://github.com/odinr)! - removed `typesVersions` from packages, since we no longer support TS < 4.7, also corrected `types` path in package.json

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module@4.3.8
  - @equinor/fusion-framework-module-msal@4.0.3
  - @equinor/fusion-framework-module-service-discovery@8.0.11

## 5.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.10

## 5.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.9

## 5.0.2

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237)]:
  - @equinor/fusion-framework-module-service-discovery@8.0.8
  - @equinor/fusion-framework-module@4.3.7
  - @equinor/fusion-framework-module-msal@4.0.2

## 5.0.1

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`6efabb7`](https://github.com/equinor/fusion-framework/commit/6efabb7837a97319e976e122db855d8b88b031a6), [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-module@4.3.6
  - @equinor/fusion-framework-module-msal@4.0.1
  - @equinor/fusion-framework-module-service-discovery@8.0.7

## 5.0.0

### Patch Changes

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-module-msal@4.0.0
  - @equinor/fusion-framework-module-service-discovery@8.0.6

## 4.0.5

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.5

## 4.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.4

## 4.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.3

## 4.0.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.2

## 4.0.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@8.0.1

## 4.0.0

### Patch Changes

- [#2459](https://github.com/equinor/fusion-framework/pull/2459) [`15152e4`](https://github.com/equinor/fusion-framework/commit/15152e413c054a5f57af93211a470c98c7696caa) Thanks [@odinr](https://github.com/odinr)! - Update configureFromFramework to handle authentication scopes

- Updated dependencies [[`2644b3d`](https://github.com/equinor/fusion-framework/commit/2644b3d63939aede736a3b1950db32dbd487877d), [`15152e4`](https://github.com/equinor/fusion-framework/commit/15152e413c054a5f57af93211a470c98c7696caa)]:
  - @equinor/fusion-framework-module@4.3.5
  - @equinor/fusion-framework-module-service-discovery@8.0.0
  - @equinor/fusion-framework-module-msal@3.1.5

## 3.0.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.13

## 3.0.12

### Patch Changes

- Updated dependencies [[`75d676d`](https://github.com/equinor/fusion-framework/commit/75d676d2c7919f30e036b5ae97c4d814c569aa87), [`00d5e9c`](https://github.com/equinor/fusion-framework/commit/00d5e9c632876742c3d2a74efea2f126a0a169d9)]:
  - @equinor/fusion-framework-module@4.3.4
  - @equinor/fusion-framework-module-msal@3.1.4
  - @equinor/fusion-framework-module-service-discovery@7.1.12

## 3.0.11

### Patch Changes

- Updated dependencies [[`a1524e9`](https://github.com/equinor/fusion-framework/commit/a1524e9c4d83778da3db42dbcf99908b776a0592)]:
  - @equinor/fusion-framework-module@4.3.3
  - @equinor/fusion-framework-module-service-discovery@7.1.11
  - @equinor/fusion-framework-module-msal@3.1.3

## 3.0.10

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

- Updated dependencies [[`2f74edc`](https://github.com/equinor/fusion-framework/commit/2f74edcd4a3ea2b87d69f0fd63492145c3c01663), [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1), [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee)]:
  - @equinor/fusion-framework-module@4.3.2
  - @equinor/fusion-framework-module-service-discovery@7.1.10
  - @equinor/fusion-framework-module-msal@3.1.2

## 3.0.9

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.9

## 3.0.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.8

## 3.0.7

### Patch Changes

- Updated dependencies [[`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2)]:
  - @equinor/fusion-framework-module@4.3.1
  - @equinor/fusion-framework-module-msal@3.1.1
  - @equinor/fusion-framework-module-service-discovery@7.1.7

## 3.0.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.6

## 3.0.5

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.5

## 3.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.4

## 3.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.3

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.2

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.1.1

## 3.0.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-module@4.3.0
  - @equinor/fusion-framework-module-service-discovery@7.1.0
  - @equinor/fusion-framework-module-msal@3.1.0

## 2.0.19

### Patch Changes

- Updated dependencies [[`152cf73`](https://github.com/equinor/fusion-framework/commit/152cf73d39eb32ccbaddaa6941e315c437c4972d)]:
  - @equinor/fusion-framework-module@4.2.7
  - @equinor/fusion-framework-module-msal@3.0.10
  - @equinor/fusion-framework-module-service-discovery@7.0.20

## 2.0.18

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.19

## 2.0.17

### Patch Changes

- Updated dependencies [[`5eab8af`](https://github.com/equinor/fusion-framework/commit/5eab8afe3c3106cc67ad14ce4cbee6c7e4e8dfb1)]:
  - @equinor/fusion-framework-module-msal@3.0.9
  - @equinor/fusion-framework-module-service-discovery@7.0.18

## 2.0.16

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.17

## 2.0.15

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.16

## 2.0.14

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.15

## 2.0.13

### Patch Changes

- [#1595](https://github.com/equinor/fusion-framework/pull/1595) [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125) Thanks [@Gustav-Eikaas](https://github.com/Gustav-Eikaas)! - support for module resolution NodeNext & Bundler

- Updated dependencies [[`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-module-service-discovery@7.0.14
  - @equinor/fusion-framework-module@4.2.6
  - @equinor/fusion-framework-module-msal@3.0.8

## 2.0.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.13

## 2.0.11

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.12

## 2.0.10

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-module@4.2.5
  - @equinor/fusion-framework-module-msal@3.0.7
  - @equinor/fusion-framework-module-service-discovery@7.0.11

## 2.0.9

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.10

## 2.0.8

### Patch Changes

- Updated dependencies [[`e539e606`](https://github.com/equinor/fusion-framework/commit/e539e606d04bd8b7dc0c0bfed7cd4a7731996936)]:
  - @equinor/fusion-framework-module-service-discovery@7.0.9

## 2.0.7

### Patch Changes

- Updated dependencies [[`9076a498`](https://github.com/equinor/fusion-framework/commit/9076a49876e7a414a27557b7fb9095a67fe3a57f)]:
  - @equinor/fusion-framework-module@4.2.4
  - @equinor/fusion-framework-module-msal@3.0.6
  - @equinor/fusion-framework-module-service-discovery@7.0.8

## 2.0.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-service-discovery@7.0.7

## 2.0.5

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1145](https://github.com/equinor/fusion-framework/pull/1145) [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump rxjs from 7.5.7 to [7.8.1](https://github.com/ReactiveX/rxjs/blob/7.8.1/CHANGELOG.md)

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272)]:
  - @equinor/fusion-framework-module-service-discovery@7.0.6
  - @equinor/fusion-framework-module@4.2.3
  - @equinor/fusion-framework-module-msal@3.0.5

## 2.0.4

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

## 2.0.3

### Patch Changes

- d8a439f0: chore(signalr): update peer deps

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.2 (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## 2.0.1 (2023-05-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## 2.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## 1.0.2 (2023-03-22)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## [1.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-signalr@1.0.0...@equinor/fusion-framework-module-signalr@1.0.1) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## [1.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-signalr@0.1.0...@equinor/fusion-framework-module-signalr@1.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## [1.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-signalr@0.1.0...@equinor/fusion-framework-module-signalr@1.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-module-signalr

## 0.1.0 (2023-01-26)

### Features

- initial code for signalr-module and react-signalr ([c385ee2](https://github.com/equinor/fusion-framework/commit/c385ee2eca6ee58d87e2de955c43c2b75212efe4))
- **module-signalr:** expose provider interfaces ([c3dfea1](https://github.com/equinor/fusion-framework/commit/c3dfea130e2d11202bb8f98d916dbe067f17f85f))
- **module-signalr:** improve connection handing ([d78deba](https://github.com/equinor/fusion-framework/commit/d78debad569e322e02df342a3239a3f1f2f025fd))

### Bug Fixes

- **module-signalr:** resolve config sync ([3cfc1ec](https://github.com/equinor/fusion-framework/commit/3cfc1eca4c3991aa6b85707d5a7fe9e274ff9af1))
