# Change Log

## 38.0.2-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0

## 38.0.1

### Patch Changes

- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 38.0.0

### Major Changes

- 17c063a: The default Fusion AG Grid theme now follows the active EDS colour scheme, so grids render in dark mode when the host does.
  
  - Accent, background, foreground and border colours use EDS CSS custom properties (`var(--eds-color-…)`) instead of static hex values from the `@equinor/eds-tokens` JavaScript `tokens` object.
  - The grid uses the neutral surface, while menus use the EDS floating background.
  - `browserColorScheme` is `inherit`, so native scrollbars and inputs in the grid match the page.
  - `@equinor/eds-tokens` is no longer a peer dependency.
  
  **Breaking:** the host must load `@equinor/eds-tokens/css/variables`. The theme has no literal colour fallbacks, so without the stylesheet the grid loses its accent, background, foreground and border colours. The dev portal already loads it.
  
  **Migration:** add `@equinor/eds-tokens` (^2.0.0) to the host and import its CSS variables once at the app or portal entry point. Set `data-color-scheme="light"` or `data-color-scheme="dark"` on the root `<html>` element to choose the scheme explicitly. A nested dark scope under a light root needs its own EDS semantic alias declarations to switch the grid's colours.
  
  ```ts
  import '@equinor/eds-tokens/css/variables';
  ```
  
  Refs equinor/fusion-core-tasks#2755

### Patch Changes

- aef0d34: Internal: bump `ag-grid-community`, `ag-grid-enterprise`, and `ag-grid-react` from `~36.2.0` to `~36.3.0`.

## 37.2.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 37.2.0

### Minor Changes

- e5180fc: Report use of the legacy `add()` compatibility shim through host telemetry.
  
  When the host has the telemetry module, the first call to the patched `agStyleInjectionState.grids.add()` in each host lifecycle emits one `fusion.ag-grid.legacy-add` warning event with the operational `diagnostic` envelope. Installing the shim records nothing, the event contains no grid data, and `add()` keeps setting the key and returning the map, even if telemetry fails. The module now disposes its provider, which stops this observation.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency.
  
  Refs #5081, #5806, #5837.

## 37.2.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```

## 37.2.0-next.0

### Minor Changes

- 3a051da: Report use of the legacy `add()` compatibility shim through host telemetry.
  
  When the host has the telemetry module, the first call to the patched `agStyleInjectionState.grids.add()` in each host lifecycle emits one `fusion.ag-grid.legacy-add` warning event with the operational `diagnostic` envelope. Installing the shim records nothing, the event contains no grid data, and `add()` keeps setting the key and returning the map, even if telemetry fails. The module now disposes its provider, which stops this observation.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency.
  
  Refs #5081, #5806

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
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 37.1.4

### Patch Changes

- 72f0bdc: `AgGridProvider` now extends `BaseModuleProvider` and exposes the package `version`, so enabling AG Grid in a portal or app no longer emits `ModuleConfigurator.provider.invalidBase` and `ModuleConfigurator.provider.versionMissing` warnings. The provider also gains a `dispose()` method. The constructor signature is unchanged.
  
  Resolves equinor/fusion-core-tasks#2389

## 37.1.3

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 37.1.2

### Patch Changes

- d906127: Internal: bump AG Grid dependencies from 36.1.0 to 36.2.0.

## 37.1.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 37.1.0

### Minor Changes

- f663b46: Add `suppressAgGridLicenseBanner`, a test helper exported from a new `/testing` subpath (`@equinor/fusion-framework-module-ag-grid/testing`).
  
  Without a license key, AG Grid Enterprise logs a "License Key Not Found" banner through `console.error` on every grid mount — expected in tests, but it buries real assertion failures in the reporter output. Applications previously had to hand-roll a `console.error` filter in their own test setup file to work around this; that logic now lives here instead.
  
  ```typescript
  // src/test/setupTests.ts
  import { suppressAgGridLicenseBanner } from '@equinor/fusion-framework-module-ag-grid/testing';
  
  suppressAgGridLicenseBanner();
  ```
  
  The helper only filters the license banner and passes every other `console.error` call through unchanged. It returns a function to restore the original `console.error`. To remove the banner from a running application (not just tests), configure a real license key via `enableAgGrid`/`setLicenseKey` instead.

## 37.0.2

### Patch Changes

- 3d22882: Internal: bump `ag-grid-community` and `ag-grid-enterprise` from `~36.0.1` to `~36.1.0`.

## 37.0.1

### Patch Changes

- 80c3e4a: Internal: resolve `noExplicitAny` Biome warning in `enableAgGrid`'s `IModulesConfigurator<any, any>` widening via an explanatory `biome-ignore` comment. No public API or behavior change.
- 80c3e4a: Internal: Add intent comments for control-flow and iterator usage, reference a tracking issue for a deferred telemetry TODO, and suppress `single-export-per-file` for deliberately co-located module/theme helper exports, resolving all `fusion-lint` warnings in this package.

## 37.0.0

### Major Changes

- e6a7eda: Bump `ag-grid-community`, `ag-grid-enterprise`, and `ag-grid-react` from `~35.3.1` to `~36.0.1`.

  AG Grid 36 ships significant breaking changes — consumers **must** review the [AG Grid 36 migration guide](https://www.ag-grid.com/react-data-grid/upgrading-to-ag-grid-36/) before upgrading:
  - **DOM structure overhaul**: Grid scrolling containers merged into a single container. CSS selectors targeting layout containers (pinned columns, sticky rows) will need updating.
  - **Theme/RTL class placement**: Theme and RTL classes now set on a parent element — CSS like `.ag-root-wrapper.ag-rtl { ... }` must be updated to `.ag-rtl .ag-root-wrapper { ... }`.
  - **`ValidationModule` removed** from `AllCommunityModule`/`AllEnterpriseModule` bundles. Call `enableDevValidations()` explicitly in dev to restore full diagnostics.
  - **TypeScript minimum**: 5.8.3 required.
  - **`createTheme()` no longer bundles** button and column-drop styles — re-add via `.withPart(buttonStyleQuartz)` / `.withPart(columnDropStyleBordered)` if needed.
  - **Peer dependency range** updated from `>=35.1.0` to `>=36.0.0`.

  New features: Calculated Columns, Show Values As, Automatic Column Generation.

## 36.0.2

### Patch Changes

- 4f0c5fb: Update ag-grid-\* to 35.3.1

## 36.0.1

### Patch Changes

- 17c84af: Internal: bump ag-grid group with 3 updates.

## 36.0.0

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

### Minor Changes

- abffa53: Update EDS (Equinor Design System) packages to latest versions: `@equinor/eds-core-react` to ^2.2.0, `@equinor/eds-icons` to ^1.1.0, `@equinor/eds-tokens` to ^2.1.1, and `@equinor/eds-utils` to ^2.0.0.

  These are major version updates from the 0.x series. Consumers should verify compatibility with their applications, particularly if using `@equinor/fusion-react-side-sheet` which may require updates to support the new EDS versions.

### Patch Changes

- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module@6.0.0

## 35.0.2

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module@5.0.6

## 35.0.1

### Patch Changes

- [#4087](https://github.com/equinor/fusion-framework/pull/4087) [`27d7fab`](https://github.com/equinor/fusion-framework/commit/27d7fab7ee2c393bd9ef2f514b7415cc106acc16) Thanks [@odinr](https://github.com/odinr)! - Fix AG Grid theme initialization crash in mixed v34/v35 runtime scenarios where shared style state can trigger `grids.add is not a function`.

  Adds compatibility shimming for the shared AG Grid style injection state so Set-like and Map-like access patterns can coexist when bundles from different AG Grid versions are loaded on the same page.

  Related: https://github.com/equinor/fusion-core-tasks/issues/388

## 35.0.0

### Major Changes

- [#4062](https://github.com/equinor/fusion-framework/pull/4062) [`7342a52`](https://github.com/equinor/fusion-framework/commit/7342a52cabf7c2e0281a1b5dc1ec6bfb683afe1e) Thanks [@AndrejNikolicEq](https://github.com/AndrejNikolicEq)! - ## Breaking Changes: Upgrade to AG Grid v35

  **AG Grid upgraded from v34.3.1 to v35.1.0**

  ### Removed AG Charts Integration

  The AG Charts integration has been **removed** from both packages. If you need AG Charts functionality, install and import the packages directly:

  ```typescript
  // Before
  import { AgChartsEnterpriseModule } from "@equinor/fusion-framework-react-ag-grid/charts";

  // After
  // Install @equinor/fusion-framework-react-ag-charts separately
  import { AgChartsEnterpriseModule } from "@equinor/fusion-framework-react-ag-charts/enterprise";
  import { AgCharts } from "@equinor/fusion-framework-react-ag-charts";
  ```

  ### Updated Peer Dependencies
  - `ag-grid-community`: `>=35.1.0` (previously `>=33.0.3`)
  - `ag-grid-enterprise`: `>=35.1.0` (previously `>=33.0.3`)
  - Removed `ag-charts-enterprise` peer dependency

  ### Compatibility Fix

  Added automatic detection and correction for v34→v35 state migration issues. If you're upgrading from v34, the framework will automatically handle the internal `agStyleInjectionState` structure change that could cause crashes when mixing v34 and v35 bundles.

## 34.4.0

### Minor Changes

- [#3816](https://github.com/equinor/fusion-framework/pull/3816) [`7c57951`](https://github.com/equinor/fusion-framework/commit/7c57951c57763f567a1284e81f903dd892a023ed) Thanks [@odinr](https://github.com/odinr)! - Internal: `theme` config property now expects a function `() => Theme` for lazy evaluation, but consumer APIs remain backward compatible.

  Most consumers using `builder.setTheme()` do not need to migrate; it still accepts both `Theme` objects and functions. Only direct construction of `AgGridConfig` requires the function wrapper.

  ```typescript
  // Internal API change (rare, direct config construction)
  const config: AgGridConfig = {
    theme: () => myTheme
  };

  // Builder API remains backward compatible
  builder.setTheme(myTheme); // still works
  builder.setTheme((theme) => theme.withParams({...})); // also works
  ```

  Fixes: https://github.com/equinor/fusion-framework/issues/747

## 34.3.0

### Minor Changes

- [#3639](https://github.com/equinor/fusion-framework/pull/3639) [`31f94be`](https://github.com/equinor/fusion-framework/commit/31f94becb9da9387624e8f8ab9e64b0f1a7e3b18) Thanks [@dependabot](https://github.com/apps/dependabot)! - Upgrade AG Grid to 34.3.1 and ag-charts-enterprise to 12.3.1.

  Highlights in AG Grid 34.3.x:
  - Performance and stability improvements in community and enterprise
  - Minor feature refinements; no breaking API changes noted
  - React bindings remain compatible (React 18/19)

  Release notes: https://github.com/ag-grid/ag-grid/releases/tag/v34.3.1

  Consumer impact: dependency upgrades with improved stability/features; public APIs unchanged.

  Related PR: https://github.com/equinor/fusion-framework/pull/3639

## 34.2.2

### Patch Changes

- [#3686](https://github.com/equinor/fusion-framework/pull/3686) [`d6465bc`](https://github.com/equinor/fusion-framework/commit/d6465bc2787a37465e22964803501e44f6b19517) Thanks [@odinr](https://github.com/odinr)! - Internal: reorganize dependencies by moving @equinor/eds-tokens to devDependencies and add peerDependenciesMeta configuration for better dependency management.

## 34.2.1

### Patch Changes

- [#3357](https://github.com/equinor/fusion-framework/pull/3357) [`e24cd15`](https://github.com/equinor/fusion-framework/commit/e24cd15175a322cbdd4d40a5dfa9933a3f55d624) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated ag-grid dependencies to version 34.2.0
  - Updated ag-grid-community from 34.1.2 to 34.2.0
  - Updated ag-grid-enterprise from 34.1.2 to 34.2.0

  This patch update includes bug fixes and improvements. See the [ag-grid changelog](https://www.ag-grid.com/changelog/?fixVersion=34.2.0) for detailed release notes.

  **Key changes in 34.2.0:**
  - RTI-3075: Ensure API stop/cancel succeed
  - RTI-3073: Enter during batch shouldn't end batch
  - RTI-3070: Only create strategies when editing
  - RTI-3054: Ensure API call succeeds
  - Various bug fixes and improvements

- Updated dependencies [[`3049232`](https://github.com/equinor/fusion-framework/commit/30492326336bea0d1af683b89e62a18eceec4402)]:
  - @equinor/fusion-framework-module@5.0.1

## 34.1.2

### Patch Changes

- [#3281](https://github.com/equinor/fusion-framework/pull/3281) [`34aa93c`](https://github.com/equinor/fusion-framework/commit/34aa93cdbba337797ec20391390a5ca1038b6006) Thanks [@dependabot](https://github.com/apps/dependabot)! - - Updates `ag-grid-community` from 34.1.1 to 34.1.2
  - Updates `ag-grid-enterprise` from 34.1.1 to 34.1.2

## 34.1.1

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module@5.0.0

## 34.1.0

### Minor Changes

- [#3268](https://github.com/equinor/fusion-framework/pull/3268) [`7ef5afc`](https://github.com/equinor/fusion-framework/commit/7ef5afc96a8c2cebecedc85703be820d84e3885a) Thanks [@odinr](https://github.com/odinr)! - Upgrade `ag-grid` from version 33.2.4 to 34.1.1.

  > this upgrade may include new features, bug fixes, and breaking changes. Please review the ag-grid release notes for details: https://github.com/ag-grid/ag-grid/releases

## 34.0.2

### Patch Changes

- [#3057](https://github.com/equinor/fusion-framework/pull/3057) [`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428) Thanks [@odinr](https://github.com/odinr)! - fixed `typeVersions`

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module@4.4.2

## 34.0.1

### Patch Changes

- [#3054](https://github.com/equinor/fusion-framework/pull/3054) [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add typesVersions from package.json files

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1

## 34.0.0

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42)]:
  - @equinor/fusion-framework-module@4.4.0

## 33.2.3

### Patch Changes

- [#3012](https://github.com/equinor/fusion-framework/pull/3012) [`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43) Thanks [@odinr](https://github.com/odinr)! - removed `typesVersions` from packages, since we no longer support TS < 4.7, also corrected `types` path in package.json

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module@4.3.8

## 33.2.2

### Patch Changes

- [#2998](https://github.com/equinor/fusion-framework/pull/2998) [`2261a46`](https://github.com/equinor/fusion-framework/commit/2261a46407f186f219270f46fb0414a0ac08d754) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update deps `ag-grid-community`, `ag-grid-enterprise` and `ag-grid-react` to 33.2.4

- [#2966](https://github.com/equinor/fusion-framework/pull/2966) [`f1aabc3`](https://github.com/equinor/fusion-framework/commit/f1aabc3729ffce35fc510ea690418067e0cc8ab0) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump the ag-grid from 33.2.1 to 33.2.2

## 33.2.1

### Patch Changes

- [#2956](https://github.com/equinor/fusion-framework/pull/2956) [`40127f5`](https://github.com/equinor/fusion-framework/commit/40127f59d3b88adc17fad944ba5589eefb739ca8) Thanks [@odinr](https://github.com/odinr)! - added EDS accent color

## 33.2.0

### Minor Changes

- [#2925](https://github.com/equinor/fusion-framework/pull/2925) [`fc54cdf`](https://github.com/equinor/fusion-framework/commit/fc54cdfcacc8b05ffb1c024478133f414f73de19) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: update ag-grid to v33.2.1

## 33.1.2

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237)]:
  - @equinor/fusion-framework-module@4.3.7

## 33.1.1

### Patch Changes

- [#2873](https://github.com/equinor/fusion-framework/pull/2873) [`6eacdcc`](https://github.com/equinor/fusion-framework/commit/6eacdccbe29ed0da21a217f6e593e39e29de3eea) Thanks [@odinr](https://github.com/odinr)! - Fixed a bug where when creating a new theme, parts where not added from the source theme to the new theme.

  This was due to the fact that the `parts` attribute was not being copied over to the new theme,
  since `withPart` is an immutable operation and the result was not being assigned to the new theme.

## 33.1.0

### Minor Changes

- [#2859](https://github.com/equinor/fusion-framework/pull/2859) [`78ec0ed`](https://github.com/equinor/fusion-framework/commit/78ec0edcf9d3578a79654696c6fdaaefd59b5fe4) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump the ag-grid from 33.0.3 to 33.1.1

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-module@4.3.6

## 33.0.2

### Patch Changes

- [#2823](https://github.com/equinor/fusion-framework/pull/2823) [`92bbb30`](https://github.com/equinor/fusion-framework/commit/92bbb30954b87d9fec19411e698916ff81224933) Thanks [@odinr](https://github.com/odinr)! - Hotfix to remove demo styling of ag-grid.

## 33.0.1

### Patch Changes

- [#2802](https://github.com/equinor/fusion-framework/pull/2802) [`6277eef`](https://github.com/equinor/fusion-framework/commit/6277eefe89444fee150f01c11b1d01348e024ca3) Thanks [@odinr](https://github.com/odinr)! - - Updated `README.md` with detailed documentation for the AG Grid React for Fusion Framework, including installation, configuration, theming, customizing a grid instance, and upgrading from version 32 to 33.
  - Refactor: `package.json` to include peer dependencies for `ag-grid-community` and `ag-grid-enterprise`.
  - Fixed: `AgGridConfigurator` class to setting the license key on initialization.
  - Refactor: import statements to use `ag-grid-enterprise` and `ag-grid-community`.
  - Feature: Added `createThemeFromExistingTheme` function to decontruct an existing theme and create a new theme _(AG-Grid type checks with `instanceof` which will break since the parent scope has another instance than the consumer)._

  We have chose to only `patch` this release, to conform with the AG Grid versioning scheme, event tho there are some breaking changes. This is because the breaking changes are not related to the API of the module itself, but rather to the dependencies of the module.
  - `@equinor/fusion-framework-module-ag-grid/enterprise` and `@equinor/fusion-framework-module-ag-grid/community` have been removed. Instead, the module now relies on the `ag-grid-enterprise` and `ag-grid-community` packages as peer dependencies. This means that you will have to install these packages yourself.

## 33.0.0

### Major Changes

- [#2687](https://github.com/equinor/fusion-framework/pull/2687) [`22219ab`](https://github.com/equinor/fusion-framework/commit/22219ab3c07b5578c48a012632fe16d9a823a3bf) Thanks [@odinr](https://github.com/odinr)! - Enhanced the AG Grid module with new functionalities and improvements.
  - Added TypeScript type definitions for better type support.
  - Introduced new exports for `community`, `enterprise`, and `themes`.
  - Implemented `AgGridConfigurator` and `AgGridProvider` classes for better configuration and initialization.
  - Added support for setting and clearing themes, managing modules, and setting license keys.
  - Updated the `module.ts` to use the new configurator and provider classes.
  - Removed deprecated files and refactored the module structure for better maintainability.

  **Detailed Changes:**
  - **package.json**: Updated dependencies and added new exports.
  - **AgGridConfigurator.interface.ts**: Defined the interface for configuring AG Grid settings and modules.
  - **AgGridConfigurator.ts**: Implemented the `AgGridConfigurator` class for managing AG Grid configuration.
  - **AgGridProvider.ts**: Implemented the `AgGridProvider` class for providing AG Grid configuration.
  - **community.ts**: Exported all from `ag-grid-community`.
  - **default-modules.ts**: Added a placeholder for default modules.
  - **enterprise.ts**: Exported all from `ag-grid-enterprise`.
  - **index.ts**: Updated exports to use the new configurator and provider.
  - **module.ts**: Refactored to use the new configurator and provider classes.
  - **themes.ts**: Added a default theme for AG Grid.

  **Breaking Changes:**
  - `@ag-grid-community/*` and `@ag-grid-enterprise/*` must be removed from the project dependencies.
  - The new configurator no longer supports setting license keys directly. Use the `setLicense` function to set license keys.
  - Modules are now managed through the `AgGridConfigurator` class. Use the `setModule` or `addModule` function to set/add modules to the configuration.

  **References:**
  - [AG Grid 33 Migration Guide](https://www.ag-grid.com/react-data-grid/upgrading-to-ag-grid-33/)
  - [AG Grid Documentation](https://www.ag-grid.com/)
  - [AG Grid Theme Builder](https://www.ag-grid.com/theme-builder/)

## 32.3.0

### Minor Changes

- [#2532](https://github.com/equinor/fusion-framework/pull/2532) [`850ffee`](https://github.com/equinor/fusion-framework/commit/850ffee7b84aaaf43e63fd3691177c72ec031e7e) Thanks [@dependabot](https://github.com/apps/dependabot)! - bump the ag-grid to 32.3

## 32.2.0

### Minor Changes

- [#2467](https://github.com/equinor/fusion-framework/pull/2467) [`94659b2`](https://github.com/equinor/fusion-framework/commit/94659b2d8b350089841091a88754ca44b488acd2) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated Ag Grid to 32.1.0

## 32.1.1

### Patch Changes

- [#2442](https://github.com/equinor/fusion-framework/pull/2442) [`80cc4e9`](https://github.com/equinor/fusion-framework/commit/80cc4e95a8f2dd8e8aae9752412faefdb457e9e2) Thanks [@odinr](https://github.com/odinr)! - Fixed reference check in navigation module and ag-grid module.

  hotfix for [PR-2425](https://github.com/equinor/fusion-framework/pull/2425)

## 32.1.0

### Minor Changes

- [#2377](https://github.com/equinor/fusion-framework/pull/2377) [`401a10c`](https://github.com/equinor/fusion-framework/commit/401a10c2cfc13c73f874a40cf51c0f722ef2f629) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump AG Grid from 32.0.2 to 32.1.0

## 32.0.1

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

## 32.0.0

### Major Changes

- [#2314](https://github.com/equinor/fusion-framework/pull/2314) [`c416233`](https://github.com/equinor/fusion-framework/commit/c41623333a0f0b2be1bd3567b383f3ee5ca6fdbd) Thanks [@dependabot](https://github.com/apps/dependabot)! - # Upgrading to AG Grid 32 for React

  ## Summary

  AG Grid 32 introduces several new features and improvements for React applications, along with some breaking changes that developers need to be aware of when upgrading.

  ## Key Breaking Changes
  1. **Removal of deprecated APIs**
     - Several deprecated APIs have been removed, including some related to row models, column definitions, and grid options.
  2. **Changes to default behavior**
     - The default for `suppressMenuHide` is now `true`.
     - `applyColumnDefOrder` now defaults to `true`.
  3. **Typing changes**
     - Some TypeScript interfaces have been updated or removed, which may require code adjustments.
  4. **Removal of Internet Explorer 11 support**
     - AG Grid no longer supports Internet Explorer 11.
  5. **Changes to CSS classes**
     - Some CSS classes have been renamed or removed, which may affect custom styling.
  6. **Adjustments to event parameters**
     - Certain events now have different parameter structures.
  7. **Modifications to API methods**
     - Some API methods have been changed or removed.

  When upgrading to AG Grid 32, it's important to review the [full changelog](https://www.ag-grid.com/react-data-grid/upgrading-to-ag-grid-32/?ref=blog.ag-grid.com) and test your application thoroughly to ensure compatibility with the new version.
  The AG Grid team provides codemods to assist with some of the migration tasks, which can help automate parts of the upgrade process.

## 31.3.0

### Minor Changes

- [#2207](https://github.com/equinor/fusion-framework/pull/2207) [`cc6b519`](https://github.com/equinor/fusion-framework/commit/cc6b519df0903c570e7ed2f4af9b8e5cf8d1fc7d) Thanks [@odinr](https://github.com/odinr)! - Updated the `@ag-grid-enterprise/core` dependency to version `~31.3.2`. This is a patch version bump.

  **Sticky Group Total and Grand Total Rows**: Group and grand total rows can now be displayed as sticky rows at the top or bottom of the grid, making it easier to track total values in large datasets.

  **Theme Builder**: A new powerful styling tool that allows users to easily build highly-customized themes for AG Grid using presets and visual configurations.

  **Skeleton Content in Loading Grid Cells**: Skeleton loading placeholders are now displayed in grid cells while data is being loaded, providing a better user experience.

  **Background Image in Excel Exports**: Users can now add a background image to Excel files exported from AG Grid.

  **Global Grid Options**: A new feature that allows users to apply global configuration options to all AG Grid instances in their application.

  **Accessibility Improvements**: AG Grid 31.3 includes enhancements to keyboard navigation and overall accessibility support.

  [see full release note](https://blog.ag-grid.com/whats-new-in-ag-grid-31-3/)

## 31.2.1

### Patch Changes

- [#2037](https://github.com/equinor/fusion-framework/pull/2037) [`20d929f`](https://github.com/equinor/fusion-framework/commit/20d929f87e6b68e1d1df0de114dd46583502a871) Thanks [@odinr](https://github.com/odinr)! - updated @ag-grid-enterprise/core to 31.2.0

## 31.2.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

## 31.1.0

### Minor Changes

- [#1885](https://github.com/equinor/fusion-framework/pull/1885) [`d6dbb5f`](https://github.com/equinor/fusion-framework/commit/d6dbb5fdeb683c64131de16fa79f3e714a7f552b) Thanks [@odinr](https://github.com/odinr)! - bumped ag-grid from 31.0.3 to 31.1.1

## 31.0.1

### Patch Changes

- [#1650](https://github.com/equinor/fusion-framework/pull/1650) [`36d18d5`](https://github.com/equinor/fusion-framework/commit/36d18d5779bcbe2f7b1c1c418cc28482632fdb18) Thanks [@odinr](https://github.com/odinr)! - update ag-grid to 31.0.1

## 30.2.1

### Patch Changes

- [#1595](https://github.com/equinor/fusion-framework/pull/1595) [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125) Thanks [@Gustav-Eikaas](https://github.com/Gustav-Eikaas)! - support for module resolution NodeNext & Bundler

## 30.2.0

### Minor Changes

- [#1354](https://github.com/equinor/fusion-framework/pull/1354) [`a05a56c2`](https://github.com/equinor/fusion-framework/commit/a05a56c2e608d00c9083c345331751f31d415e1f) Thanks [@odinr](https://github.com/odinr)! - update [@ag-grid-enterprise/core to 30.2.0](https://github.com/ag-grid/ag-grid/releases/tag/v30.2.0)

## 30.1.1

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

## 30.1.0

### Minor Changes

- [#1225](https://github.com/equinor/fusion-framework/pull/1225) [`31a4b06a`](https://github.com/equinor/fusion-framework/commit/31a4b06afcbb76b0a7584724a5bc061a3e2d98b3) Thanks [@odinr](https://github.com/odinr)! - updated ag-grid to 30.1

  see [ag-grid changelog](https://github.com/ag-grid/ag-grid/releases/tag/v30.1.0)

  see [📚doc](https://equinor.github.io/fusion-framework/modules/ag-grid/)

## 30.0.1

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

## 30.0.0

### Major Changes

- [#1060](https://github.com/equinor/fusion-framework/pull/1060) [`3a2c3107`](https://github.com/equinor/fusion-framework/commit/3a2c3107b436c1eef7bc03c8225c32d40ed27e74) Thanks [@odinr](https://github.com/odinr)! - chore: update ag-grid to ~30.0

## 29.3.3

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

## 29.3.2

### Patch Changes

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 29.3.1 (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 29.3.0 (2023-05-09)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 4.0.1 (2023-05-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 4.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [3.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@3.0.0...@equinor/fusion-framework-module-ag-grid@3.0.1) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [3.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@2.0.2...@equinor/fusion-framework-module-ag-grid@3.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [3.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@2.0.2...@equinor/fusion-framework-module-ag-grid@3.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [2.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@2.0.1...@equinor/fusion-framework-module-ag-grid@2.0.2) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [2.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@2.0.0...@equinor/fusion-framework-module-ag-grid@2.0.1) (2023-01-19)

### Bug Fixes

- **module-ag-grid:** make options optional ([dfa6458](https://github.com/equinor/fusion-framework/commit/dfa6458ce3ed5e83370f8ad0ecdcb0aee68feb7e))
- update interface for enabling modules ([1e5730e](https://github.com/equinor/fusion-framework/commit/1e5730e91992c1d0177790c851be993a0532a3d1))

## 2.0.0 (2023-01-19)

### ⚠ BREAKING CHANGES

- **module-ag-grid:** enableAgGrid now requires options

### Features

- **module-ag-grid:** enhance enabling module ([4ae3c61](https://github.com/equinor/fusion-framework/commit/4ae3c61bc1e9e569e9002ef6a171dc3ef12ef5db))

## 1.0.19 (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.18 (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.17 (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.16 (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.15 (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.14 (2022-10-27)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.13 (2022-10-21)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.11...@equinor/fusion-framework-module-ag-grid@1.0.12) (2022-10-17)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.11 (2022-10-03)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.9...@equinor/fusion-framework-module-ag-grid@1.0.10) (2022-10-03)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.8...@equinor/fusion-framework-module-ag-grid@1.0.9) (2022-09-30)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.7...@equinor/fusion-framework-module-ag-grid@1.0.8) (2022-09-29)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.7 (2022-09-27)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.6 (2022-09-20)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.4...@equinor/fusion-framework-module-ag-grid@1.0.5) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.3...@equinor/fusion-framework-module-ag-grid@1.0.4) (2022-09-13)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.2...@equinor/fusion-framework-module-ag-grid@1.0.3) (2022-09-13)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.1...@equinor/fusion-framework-module-ag-grid@1.0.2) (2022-09-13)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.1-next.1...@equinor/fusion-framework-module-ag-grid@1.0.1) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.1-next.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.1-next.0...@equinor/fusion-framework-module-ag-grid@1.0.1-next.1) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [1.0.1-next.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@1.0.0...@equinor/fusion-framework-module-ag-grid@1.0.1-next.0) (2022-09-12)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 1.0.0 (2022-09-12)

### Features

- **module-ag-grid:** expose simple config ([e0ce67f](https://github.com/equinor/fusion-framework/commit/e0ce67f5594cd0f63aea318d130021b0bdeec41d))
- **module-ag-grid:** expose simple configurator ([788385f](https://github.com/equinor/fusion-framework/commit/788385fa216853c5cc71b13afbcd1c14ca712a5d))

## [1.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.3.4...@equinor/fusion-framework-module-ag-grid@1.0.0-alpha.0) (2022-09-12)

### Features

- **module-ag-grid:** expose simple config ([e0ce67f](https://github.com/equinor/fusion-framework/commit/e0ce67f5594cd0f63aea318d130021b0bdeec41d))
- **module-ag-grid:** expose simple configurator ([788385f](https://github.com/equinor/fusion-framework/commit/788385fa216853c5cc71b13afbcd1c14ca712a5d))

## 0.3.4 (2022-09-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 0.3.3 (2022-09-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 0.3.2 (2022-08-19)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.3.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.3.0...@equinor/fusion-framework-module-ag-grid@0.3.1) (2022-08-15)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

# 0.3.0 (2022-08-11)

- feat!: allow modules to displose ([32b69fb](https://github.com/equinor/fusion-framework/commit/32b69fb7cc61e78e503e67d0e77f21fb44b600b9))

### BREAKING CHANGES

- module.initialize now has object as arg

## [0.2.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.10...@equinor/fusion-framework-module-ag-grid@0.2.11) (2022-08-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 0.2.10 (2022-08-05)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.8...@equinor/fusion-framework-module-ag-grid@0.2.9) (2022-08-04)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## 0.2.8 (2022-08-01)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.6...@equinor/fusion-framework-module-ag-grid@0.2.7) (2022-07-01)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.5...@equinor/fusion-framework-module-ag-grid@0.2.6) (2022-06-30)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.4...@equinor/fusion-framework-module-ag-grid@0.2.5) (2022-06-30)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.3...@equinor/fusion-framework-module-ag-grid@0.2.4) (2022-06-28)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.2...@equinor/fusion-framework-module-ag-grid@0.2.3) (2022-06-28)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.1...@equinor/fusion-framework-module-ag-grid@0.2.2) (2022-06-28)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

## [0.2.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.2.0...@equinor/fusion-framework-module-ag-grid@0.2.1) (2022-06-28)

**Note:** Version bump only for package @equinor/fusion-framework-module-ag-grid

# [0.2.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-module-ag-grid@0.1.0...@equinor/fusion-framework-module-ag-grid@0.2.0) (2022-06-24)

### Bug Fixes

- **module-ag-grid:** update config chaining ([12e0cad](https://github.com/equinor/fusion-framework/commit/12e0cad06383a02b710d5a1b989f76a53363b181))

### Features

- **module-ag-grid:** create a module for registering ag-grid ([41f2388](https://github.com/equinor/fusion-framework/commit/41f238836d2e42b94f22a253067bfda0f46132e7))

# 0.1.0 (2022-06-23)

### Features

- **module-ag-grid:** create a module for registering ag-grid ([41f2388](https://github.com/equinor/fusion-framework/commit/41f238836d2e42b94f22a253067bfda0f46132e7))
