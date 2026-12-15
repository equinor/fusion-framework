# Change Log

## 8.0.2-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0

## 8.0.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 8.0.0

### Major Changes

- e5180fc: **Breaking:** navigation telemetry changes its event names and payloads. Dashboards,
  queries and relay filters that match per-action event names or read location and
  action properties must be updated (see **Migration**). The navigation API and routing
  behavior are unchanged.
  
  Connect available host telemetry after initialization without adding a startup
  dependency. Explicit `setTelemetry(provider)` and `setTelemetry(undefined)` continue
  to take precedence. Automatic wiring excludes per-action debug chatter. Custom
  navigation providers opt in through the optional `INavigationProvider.connectTelemetry`
  method; the module no longer checks for the concrete `NavigationProvider` class.
  
  **Migration:** navigation telemetry no longer exposes locations, previous locations,
  route state or raw action payloads. Detailed explicit-provider action events use
  the static `Navigation::action` name with a controlled action type instead of
  dynamic per-action names. Read navigation state/events locally when route data is
  needed; routing behavior itself is unchanged. Diagnostic failures cannot break navigation.
  
  Refs #5803, #5837.

## 8.0.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 8.0.0-next.0

### Major Changes

- 6d7f155: **Breaking:** navigation telemetry changes its event names and payloads. Dashboards,
  queries and relay filters that match per-action event names or read location and
  action properties must be updated (see **Migration**). The navigation API and routing
  behavior are unchanged.
  
  Connect available host telemetry after initialization without adding a startup
  dependency. Explicit `setTelemetry(provider)` and `setTelemetry(undefined)` continue
  to take precedence. Automatic wiring excludes per-action debug chatter. Custom
  navigation providers opt in through the optional `INavigationProvider.connectTelemetry`
  method; the module no longer checks for the concrete `NavigationProvider` class.
  
  **Migration:** navigation telemetry no longer exposes locations, previous locations,
  route state or raw action payloads. Detailed explicit-provider action events use
  the static `Navigation::action` name with a controlled action type instead of
  dynamic per-action names. Read navigation state/events locally when route data is
  needed; routing behavior itself is unchanged. Diagnostic failures cannot break navigation.
  
  Ref: #5803.

### Patch Changes

- ef9d5f3: Internal: standardize optional telemetry wiring on `TelemetryConnectable` and replace
  module-specific operational reporters with the shared telemetry handle where applicable.
  Preserve record names, outcomes, summary properties, volume budgets and navigation's
  explicit telemetry precedence. Optional peers remain lazily loaded, and disposed providers
  cannot report late outcomes.
  
  Cold app/widget loads, context resolution and bookmark requests resolve telemetry when
  subscribed, including observables created before the first telemetry connection.
  
  Refs #5837.
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module@6.2.0-next.0

## 7.0.12

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 7.0.11

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 7.0.10

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 7.0.9

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 7.0.8

### Patch Changes

- 4a00a7a: Internal: address fusion-lint warnings — mark `FrameworkOptionsSchema` as intentionally co-located per the file's existing convention, and add intent comments to `NavigationProvider`'s path-normalization loops.

## 7.0.7

### Patch Changes

- 1b9d026: Fix basename boundary matching and trailing-slash handling.

  - `normalizePathname` no longer strips trailing slashes — only collapses consecutive slashes. Trailing slash is now preserved as part of the path identity.
  - `_isWithinBasenameScope` uses a path-boundary check (`pathname === basename || pathname.startsWith(basename + '/')`) to prevent false positives from apps with overlapping name prefixes (e.g. `/apps/my-app` no longer matches `/apps/my-app-other/foo`).
  - `_localizePath` falls back to `'/'` when the basename-stripped pathname is empty.

- 1b9d026: **Security Fix**: Replaced regex-based pathname normalization with iterative approach to prevent potential ReDoS (Regular Expression Denial of Service) vulnerability when processing user-controlled basename values.

  The `normalizePathname` function now uses a simple character-by-character scan instead of `/\/+/g` regex, ensuring O(n) linear time complexity even with pathological input containing thousands of consecutive slashes.

  This addresses CodeQL security alert: "Polynomial regular expression used on uncontrolled data"

  Related: #4751

## 7.0.6

### Patch Changes

- 987b53f: Internal: bump `jsdom` from `29.1.1` to `30.0.1`, matching the Node.js versions supported by CI.

## 7.0.5

### Patch Changes

- 80c3e4a: Internal: add a required fusion-lint intent comment explaining an `as unknown as History` cast in `NavigationProvider`. No behavior change.
- 80c3e4a: Internal: added a tracking issue reference to the `@remix-run/router` removal TODO comment per fusion-lint's `no-todo-without-issue` rule; no public API changes.
- 80c3e4a: Internal: renamed 3 source files to comply with the `filename-convention` lint rule (`history.reducer.ts` → `create-history-reducer.ts`, and the two `adapter.ts` files in telemetry → `ApplicationInsightsAdapter.ts`/`ConsoleAdapter.ts`). No public API changes.
- 80c3e4a: Internal: renamed 45 source files across these packages to comply with the `filename-convention` lint rule (e.g. `AIConfigurator.ts` → `AiConfigurator.ts`, `BookmarkProvider.actions.ts` → `bookmark-actions.ts`, `errors/app-build-error.ts` → `errors/AppBuildError.ts`, `plugins/api/plugin.ts` → `plugins/api/ApiPlugin.ts`, `errors.ts` → `UnsupportedApiVersion.ts`, etc.). Also added `enable-signalr.ts` to the `filename-convention` exclude list since the suggested rename would incorrectly split the "SignalR" brand name. No public API changes.
- 80c3e4a: Internal: added missing intent comments ahead of non-obvious control flow, RxJS `.pipe()` chains, iterator calls, and multi-source object merges to comply with the `require-intent-comment` and `require-tsdoc` lint rules. Also removed dead duplicate files left over from an earlier refactor in `navigation` (`events.ts`, `navigated-event.ts`, `history.flows.ts` — all fully superseded by their split replacements) and renamed `bookmarks/schemas.ts` to `bookmarks/bookmark.schemas.ts` in `services` to match the `*.schemas.ts` filename convention. No public API changes.

## 7.0.4

### Patch Changes

- f3bf74b: Fix blank page caused by basename slash mismatch in app navigation.

  `NavigationProvider` now normalizes the basename on construction by stripping trailing slashes. React Router performs a strict `startsWith` check against the basename, so a basename of `/apps/my-app/` would never match the URL `/apps/my-app` and the router would render nothing.

  Slash-only basenames (for example `/`) are preserved when normalization would otherwise collapse to an empty string, so root-mounted configurations keep their previous behavior.

  The `AppLoader` in the dev portal extracts the basename with a regex that captures an optional trailing slash from the current URL, which could produce basenames like `/apps/app-admin/`. This fix ensures such values are normalized regardless of how the basename is supplied.

  Fixes: https://github.com/equinor/fusion/issues/848

## 7.0.3

### Patch Changes

- f045ac0: Internal: upgrade `zod` from 4.3.6 to 4.4.3 to resolve validation issues; no public API changes.

## 7.0.2

### Patch Changes

- a6355fe: Internal: bump `uuid` from `13.0.0` to `14.0.0`.

## 7.0.1

### Patch Changes

- e97bba0: Add `ProxyHistory` to prevent shared `BrowserHistory` disposal when child apps tear down.

  When a child app inherits the portal's history via `NavigationConfigurator`, the history is now
  wrapped in a `ProxyHistory` that delegates all operations but keeps its own listener/blocker
  teardown list. Disposing the proxy only cleans up proxy-owned subscriptions — the underlying
  history remains intact.

  `setHistory()` gains an optional `{ proxy }` flag (default: `true`) to control wrapping behavior.

  Fixes: https://github.com/equinor/fusion-core-tasks/issues/1016

## 7.0.0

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

- abffa53: Complete refactor of navigation module architecture with React Router v7 upgrade, improved state management, and history implementations.

  **Breaking Changes:**
  1. **Upgraded to React Router v7**: `@remix-run/router` upgraded from v1.8.0 to v1.23.0 for React Router v7 compatibility
     - The `createRouter` API remains backward compatible
     - All existing router patterns continue to work
     - **Type compatibility note**: TypeScript types may not fully resolve with React Router v7, requiring type assertions (`as any`) in some cases when using `useRouter` with `RouterProvider`. This is a known limitation and will be addressed in future updates.

     ```typescript
     // Example: Type assertions required with React Router v7
     import { RouterProvider } from 'react-router';
     import { useRouter } from '@equinor/fusion-framework-react-app/navigation';

     export default function Router() {
       // biome-ignore lint/suspicious/noExplicitAny: types not fully resolving with React Router v7
       const router = useRouter(routes as any);
       // biome-ignore lint/suspicious/noExplicitAny: types not fully resolving with React Router v7
       return <RouterProvider router={router as any} />;
     }
     ```

  2. **Configurator exports restructured**: `NavigationConfigurator` and `INavigationConfigurator` are now exported from separate interface files
     - Public API unchanged, but internal structure changed
  3. **`createHistory` path changed**: Moved from root to `lib/create-history`
     - Public API unchanged, but internal path changed
  4. **Types reorganized**: Types moved from `./types` to `./lib/types`
     - Public API unchanged, but internal path changed
  5. **`navigator` deprecated**: Use `history` instead

     ```typescript
     // Before
     const nav = navigation.navigator;

     // After
     const history = navigation.history;
     ```

  6. **`NavigationProvider.createRouter` deprecated**: Use `@equinor/fusion-framework-react-router` instead. The method now emits a deprecation warning via telemetry when called.

  **New Features:**
  - Added `NavigationProvider` and `INavigationProvider` exports
  - Added `enableNavigation` helper function for easier configuration
  - Added navigation events (`NavigateEvent`, `NavigatedEvent`)
  - Improved history implementations with state management
  - Added comprehensive test coverage
  - Added detailed README documentation

  **Internal Improvements:**
  - Restructured history implementations (BrowserHistory, HashHistory, MemoryHistory)
  - Added state management with reducer pattern
  - Improved type safety and organization
  - Better separation of concerns

  Closes https://github.com/equinor/fusion-framework/issues/3699

### Minor Changes

- abffa53: Deprecate `NavigationProvider.createRouter` method in favor of `@equinor/fusion-framework-react-router`.

  The `createRouter` method now emits a deprecation warning via telemetry when called. Applications should migrate to using `@equinor/fusion-framework-react-router` for new route definitions.

  **Migration:** Replace `navigation.createRouter(routes)` with the React Router DSL from `@equinor/fusion-framework-react-router/routes`.

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-observable@9.0.0

## 6.0.1

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module@5.0.6

## 6.0.0

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module@5.0.0

## 5.0.3

### Patch Changes

- [#3088](https://github.com/equinor/fusion-framework/pull/3088) [`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d) Thanks [@eikeland](https://github.com/eikeland)! - chore: update package typesVersions
  - Updated package.json typesVersions.
  - Ensures backward compatibility with older node versions.
  - Ensured consistency with workspace and repository configuration.

## 5.0.2

### Patch Changes

- [#3057](https://github.com/equinor/fusion-framework/pull/3057) [`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428) Thanks [@odinr](https://github.com/odinr)! - fixed `typeVersions`

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module@4.4.2

## 5.0.1

### Patch Changes

- [#3054](https://github.com/equinor/fusion-framework/pull/3054) [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add typesVersions from package.json files

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1

## 5.0.0

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42)]:
  - @equinor/fusion-framework-module@4.4.0

## 4.0.10

### Patch Changes

- [#3012](https://github.com/equinor/fusion-framework/pull/3012) [`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43) Thanks [@odinr](https://github.com/odinr)! - removed `typesVersions` from packages, since we no longer support TS < 4.7, also corrected `types` path in package.json

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module@4.3.8

## 4.0.9

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237)]:
  - @equinor/fusion-framework-module@4.3.7

## 4.0.8

### Patch Changes

- [#2856](https://github.com/equinor/fusion-framework/pull/2856) [`68b180c`](https://github.com/equinor/fusion-framework/commit/68b180c687ad1939d4f3df185c634f5046a55f63) Thanks [@odinr](https://github.com/odinr)! - Conformed to Biome `linter.correctness.noVoidTypeReturn`

- [#2854](https://github.com/equinor/fusion-framework/pull/2854) [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24) Thanks [@odinr](https://github.com/odinr)! - removed useless switch cases

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-module@4.3.6

## 4.0.7

### Patch Changes

- Updated dependencies [[`2644b3d`](https://github.com/equinor/fusion-framework/commit/2644b3d63939aede736a3b1950db32dbd487877d)]:
  - @equinor/fusion-framework-module@4.3.5

## 4.0.6

### Patch Changes

- [#2442](https://github.com/equinor/fusion-framework/pull/2442) [`80cc4e9`](https://github.com/equinor/fusion-framework/commit/80cc4e95a8f2dd8e8aae9752412faefdb457e9e2) Thanks [@odinr](https://github.com/odinr)! - Fixed reference check in navigation module and ag-grid module.

  hotfix for [PR-2425](https://github.com/equinor/fusion-framework/pull/2425)

## 4.0.5

### Patch Changes

- Updated dependencies [[`75d676d`](https://github.com/equinor/fusion-framework/commit/75d676d2c7919f30e036b5ae97c4d814c569aa87), [`00d5e9c`](https://github.com/equinor/fusion-framework/commit/00d5e9c632876742c3d2a74efea2f126a0a169d9)]:
  - @equinor/fusion-framework-module@4.3.4

## 4.0.4

### Patch Changes

- [#2292](https://github.com/equinor/fusion-framework/pull/2292) [`1a215c4`](https://github.com/equinor/fusion-framework/commit/1a215c45c97d2dfdc8127dc752ec21951bb048be) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @remix-run/router from 1.15.2 to 1.17.0

- Updated dependencies [[`a1524e9`](https://github.com/equinor/fusion-framework/commit/a1524e9c4d83778da3db42dbcf99908b776a0592)]:
  - @equinor/fusion-framework-module@4.3.3

## 4.0.3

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

## 4.0.2

### Patch Changes

- Updated dependencies [[`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2), [`fb424be`](https://github.com/equinor/fusion-framework/commit/fb424be24ad9349d01daef91a01c464d7b1413d2)]:
  - @equinor/fusion-framework-module@4.3.1

## 4.0.1

### Patch Changes

- [#2096](https://github.com/equinor/fusion-framework/pull/2096) [`0f95a74`](https://github.com/equinor/fusion-framework/commit/0f95a74b78cb5e86bc14c4a0f1f1715415746ef5) Thanks [@odinr](https://github.com/odinr)! - update documentation

## 4.0.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-module@4.3.0

## 3.1.4

### Patch Changes

- Updated dependencies [[`152cf73`](https://github.com/equinor/fusion-framework/commit/152cf73d39eb32ccbaddaa6941e315c437c4972d)]:
  - @equinor/fusion-framework-module@4.2.7

## 3.1.3

### Patch Changes

- [#1595](https://github.com/equinor/fusion-framework/pull/1595) [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125) Thanks [@Gustav-Eikaas](https://github.com/Gustav-Eikaas)! - support for module resolution NodeNext & Bundler

- Updated dependencies [[`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-module@4.2.6

## 3.1.2

### Patch Changes

- [#1467](https://github.com/equinor/fusion-framework/pull/1467) [`a8f0f061`](https://github.com/equinor/fusion-framework/commit/a8f0f061dbde9efb3e2faf11fdb9c886d2277723) Thanks [@odinr](https://github.com/odinr)! - checks when `push`|`replace` is called if to is identical to previous to

## 3.1.1

### Patch Changes

- [#1464](https://github.com/equinor/fusion-framework/pull/1464) [`e2ec89f4`](https://github.com/equinor/fusion-framework/commit/e2ec89f457135037e2a333a61ba546fee6d99cd8) Thanks [@odinr](https://github.com/odinr)! - fix double navigation

## 3.1.0

### Minor Changes

- [#1453](https://github.com/equinor/fusion-framework/pull/1453) [`6f542d4c`](https://github.com/equinor/fusion-framework/commit/6f542d4c7c01ae94c28b7e82efba800a902a7633) Thanks [@odinr](https://github.com/odinr)! - Prevent duplicate push event when navigating

  Added `master` | `slave` property when creating navigator.
  When configured as `slave`, the navigator will replace the action from `PUSH` to `REPLACE`
  The result should be that only the `master` will execute the `PUSH` action to `window.location`

## 3.0.6

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-module@4.2.5

## 3.0.5

### Patch Changes

- Updated dependencies [[`9076a498`](https://github.com/equinor/fusion-framework/commit/9076a49876e7a414a27557b7fb9095a67fe3a57f)]:
  - @equinor/fusion-framework-module@4.2.4

## 3.0.4

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1145](https://github.com/equinor/fusion-framework/pull/1145) [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump rxjs from 7.5.7 to [7.8.1](https://github.com/ReactiveX/rxjs/blob/7.8.1/CHANGELOG.md)

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272)]:
  - @equinor/fusion-framework-module@4.2.3

## 3.0.3

### Patch Changes

- [#1058](https://github.com/equinor/fusion-framework/pull/1058) [`4eadd69f`](https://github.com/equinor/fusion-framework/commit/4eadd69f24dc69623086d40aa367a5c8e67b6518) Thanks [@odinr](https://github.com/odinr)! - Update dependency: @remix-run/router@^1.7.2

## 3.0.2

### Patch Changes

- [#950](https://github.com/equinor/fusion-framework/pull/950) [`24123cf7`](https://github.com/equinor/fusion-framework/commit/24123cf717c9b2b8987f9a349d7507e7057ea669) Thanks [@odinr](https://github.com/odinr)! - update generate version for packages

## 3.0.1

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

## 3.0.0

### Major Changes

- [#907](https://github.com/equinor/fusion-framework/pull/907) [`7500ec2c`](https://github.com/equinor/fusion-framework/commit/7500ec2c9ca9b926a19539fc97c61c67f76fc8d9) Thanks [@odinr](https://github.com/odinr)! - extend base module provider
  - make `NavigationProvider` extend `BaseModuleProvider`
  - internal function `_localizeLocation` is renamed to `_localizePath`. _should not cause breaking changes_
  - expose localized state from `Navigator` _(history)_

  BREAKING CHANGE: `NavigationProvider` no longer extends `Observable<{ action: Action; path: Path }>`, use `INavigationProvider.state# Change Log _(this is now a localized path)_

### Minor Changes

- [#907](https://github.com/equinor/fusion-framework/pull/907) [`7500ec2c`](https://github.com/equinor/fusion-framework/commit/7500ec2c9ca9b926a19539fc97c61c67f76fc8d9) Thanks [@odinr](https://github.com/odinr)! - add version to module
  - add `prebuild` step to generate version
  - update `.gitignore` to skip `version.ts` since this file is generated during building

### Patch Changes

- [#913](https://github.com/equinor/fusion-framework/pull/913) [`83ee5abf`](https://github.com/equinor/fusion-framework/commit/83ee5abf7bcab193c85980e5ae44895cd7f6f08d) Thanks [@odinr](https://github.com/odinr)! - **Change init of NavigationProvider**

  moved the init to constructor

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.1.2 (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [2.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@2.1.0...@equinor/fusion-framework-module-navigation@2.1.1) (2023-05-08)

### Bug Fixes

- **module-navigation:** prepend basename ([5d7c844](https://github.com/equinor/fusion-framework/commit/5d7c84454562a4c1a2ebad05923a716fbaf10660)), closes [/github.com/remix-run/react-router/blame/852e05ae4132132cf5dd82ffff4c7e5be76672ae/packages/router/router.ts#L716](https://github.com/equinor//github.com/remix-run/react-router/blame/852e05ae4132132cf5dd82ffff4c7e5be76672ae/packages/router/router.ts/issues/L716)

## 2.1.0 (2023-05-05)

### Features

- **module-navigation:** allow no argument when creating link ([4a7b56b](https://github.com/equinor/fusion-framework/commit/4a7b56bc67fe89bb79a707e8ecf2dca6757867d5))
- **module-navigation:** expose util method from provider. ([cbb1aaf](https://github.com/equinor/fusion-framework/commit/cbb1aafb700abfa0eefeac0184f92618687c3be1))

### Bug Fixes

- **module-navigation:** normalize navigation path ([08decd5](https://github.com/equinor/fusion-framework/commit/08decd59d264596a714e4346cd1853995b58b869))
- **module-navigation:** skip initial value when listening for change ([4d1a44d](https://github.com/equinor/fusion-framework/commit/4d1a44deb3a873983975112032652e3545e3548a))

## 2.0.1 (2023-04-18)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 2.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [1.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@1.0.7...@equinor/fusion-framework-module-navigation@1.0.8) (2023-03-22)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 1.0.7 (2023-03-22)

### Bug Fixes

- **navigation:** allow inherent of parent history ([2c31592](https://github.com/equinor/fusion-framework/commit/2c31592b659608e9da6dcf88466660cd274174d2))

## [1.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@1.0.5...@equinor/fusion-framework-module-navigation@1.0.6) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [1.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@1.0.4...@equinor/fusion-framework-module-navigation@1.0.5) (2023-03-09)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 1.0.4 (2023-03-09)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 1.0.3 (2023-02-20)

### Bug Fixes

- **modules/navigation:** initialize router on creation ([04ca77f](https://github.com/equinor/fusion-framework/commit/04ca77fd8d33d25e6e7e9580f1b9495a817aff92))

## 1.0.2 (2023-02-06)

### Bug Fixes

- **navigation:** fix subscription of listener ([f76eee1](https://github.com/equinor/fusion-framework/commit/f76eee19327c9ef805232ca7a3271a4a06e94b6f))

## 1.0.1 (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [1.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@0.1.7...@equinor/fusion-framework-module-navigation@1.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [1.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@0.1.7...@equinor/fusion-framework-module-navigation@1.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [0.1.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@0.1.6...@equinor/fusion-framework-module-navigation@0.1.7) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 0.1.6 (2023-01-19)

### Bug Fixes

- update interface for enabling modules ([1e5730e](https://github.com/equinor/fusion-framework/commit/1e5730e91992c1d0177790c851be993a0532a3d1))

## 0.1.5 (2023-01-09)

### Bug Fixes

- **module-navigation:** expose navigator ([8385afd](https://github.com/equinor/fusion-framework/commit/8385afd32a15ff3fe5e7c0a245266b3d33a3e8a0))

## 0.1.4 (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## [0.1.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-navigation@0.1.2...@equinor/fusion-framework-module-navigation@0.1.3) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 0.1.2 (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-module-navigation

## 0.1.1 (2022-11-18)

### Bug Fixes

- basename in app render ([ae75815](https://github.com/equinor/fusion-framework/commit/ae75815877701c364f853413b29ad4f053d9c2c2))

## 0.1.0 (2022-11-17)

### Features

- **module-navigation:** initial ([891e69d](https://github.com/equinor/fusion-framework/commit/891e69d9a98ba02ee1f9dd1c5b0cb31ff1b5fd0f))
