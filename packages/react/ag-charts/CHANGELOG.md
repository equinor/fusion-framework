# @equinor/fusion-framework-react-ag-charts

## 15.0.8

### Patch Changes

- a5bbf5c: Internal: bump `ag-charts-enterprise` and `ag-charts-react` from `~14.2.0` to `~14.3.0`.

## 15.0.7

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 15.0.6

No changes in this release.

## 15.0.6-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```

## 15.0.6-next.0

### Patch Changes

- @equinor/fusion-framework-react-module@4.0.7-next.0

## 15.0.5

### Patch Changes

- 84f07b7: Internal: bump `ag-charts-react` and `ag-charts-enterprise` from the 14.1 release line to 14.2.0.

## 15.0.4

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 15.0.3

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 15.0.2

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 15.0.1

### Patch Changes

- a02f4ad: Internal: bump `ag-charts-community`, `ag-charts-enterprise`, and `ag-charts-react` from `14.0.2` to `14.1.0`.

## 15.0.0

### Major Changes

- a4fc63b: Bump `ag-charts-community`, `ag-charts-enterprise`, and `ag-charts-react` from `~13.x` to `~14.0.1`.

  Required pair for ag-grid 36 — AG Grid 36.0.x requires AG Charts 14.0.x. See the [AG Charts 14 migration guide](https://www.ag-grid.com/charts/r/upgrade-to-ag-charts-14/) for breaking changes.

## 14.0.4

### Patch Changes

- ef96e1b: Updated documentation for licensing

## 14.0.3

### Patch Changes

- 1d4db72: Internal: bump ag-charts group with 3 updates.

## 14.0.2

### Patch Changes

- 4f71408: Internal: Bump `ag-charts-community` and `ag-charts-react` from 13.1.0 to 13.2.1.

## 14.0.1

### Patch Changes

- 6cf37ed: Internal: update ag-Charts dependencies (13.1.0 → 13.2.0).

  Bumps `ag-charts-community`, `ag-charts-enterprise`, and `ag-charts-react` to 13.2.0. The version range in the published package.json changes from `~13.1.0` to `~13.2.0`. See the [ag-Charts 13.2.0 changelog](https://www.ag-grid.com/charts/changelog/?fixVersion=13.2.0) for details. No breaking changes.

## 14.0.0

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

- abffa53: Upgrade to React 19 and remove support for React versions lower than 18.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React 16 and 17 are no longer supported
  - Dev dependencies upgraded to React 19.2.1 and @types/react 19.2.7

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading these packages
  - If using React 16 or 17, upgrade to React 18 or 19 first

  Closes https://github.com/equinor/fusion-framework/issues/3504

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-react-module@4.0.0

## 13.0.1

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-react-module@3.1.14

## 13.0.0

### Major Changes

- [#4062](https://github.com/equinor/fusion-framework/pull/4062) [`7342a52`](https://github.com/equinor/fusion-framework/commit/7342a52cabf7c2e0281a1b5dc1ec6bfb683afe1e) Thanks [@AndrejNikolicEq](https://github.com/AndrejNikolicEq)! - ## New Package: AG Charts Standalone

  AG Charts functionality has been extracted into its own dedicated package `@equinor/fusion-framework-react-ag-charts`. This package provides standalone access to AG Charts community and enterprise features.

  ### Installation

  ```sh
  npm i @equinor/fusion-framework-react-ag-charts
  ```

  ### Usage

  ```tsx
  import { AgCharts } from "@equinor/fusion-framework-react-ag-charts";
  import { AgChartOptions } from "@equinor/fusion-framework-react-ag-charts/community";

  const ChartExample = () => {
    const [chartOptions] = useState<AgChartOptions>({
      data: [
        { month: "Jan", avgTemp: 2.3, iceCreamSales: 162000 },
        { month: "Mar", avgTemp: 6.3, iceCreamSales: 302000 },
      ],
      series: [{ type: "bar", xKey: "month", yKey: "iceCreamSales" }],
    });

    return <AgCharts options={chartOptions} />;
  };
  ```

  ### Integration with AG Grid

  For integrated charts within AG Grid, use the `IntegratedChartsModule` from `@equinor/fusion-framework-react-ag-grid`:

  ```ts
  import { IntegratedChartsModule } from "@equinor/fusion-framework-react-ag-grid/enterprise";
  import { AgChartsEnterpriseModule } from "@equinor/fusion-framework-react-ag-charts/enterprise";

  enableAgGrid(configurator, (builder) => {
    builder.addModule(IntegratedChartsModule.with(AgChartsEnterpriseModule));
  });
  ```

  ### Package Exports
  - **Main**: `AgCharts` React component
  - **Community**: `@equinor/fusion-framework-react-ag-charts/community` - community chart features
  - **Enterprise**: `@equinor/fusion-framework-react-ag-charts/enterprise` - advanced charting features
