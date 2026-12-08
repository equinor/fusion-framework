# AG Grid Upgrade Notes

## AG Grid 33 module registration

AG Grid 33 consolidated feature modules into `ag-grid-community` and `ag-grid-enterprise`. Remove older `@ag-grid-community/*` and `@ag-grid-enterprise/*` dependencies and register the needed modules with `builder.setModules` or `builder.addModule`.

```ts
import { enableAgGrid } from '@equinor/fusion-framework-module-ag-grid';
import { ClientSideRowModelModule } from 'ag-grid-community';
import {
  ClipboardModule,
  ColumnsToolPanelModule,
  ExcelExportModule,
  FiltersToolPanelModule,
  MenuModule,
} from 'ag-grid-enterprise';

enableAgGrid(configurator, (builder) => {
  builder.setModules([
    ClientSideRowModelModule,
    ClipboardModule,
    ColumnsToolPanelModule,
    ExcelExportModule,
    FiltersToolPanelModule,
    MenuModule,
  ]);
});
```

> [!WARNING]
> The `@equinor/fusion-framework-module-ag-grid/community` and `/enterprise` import paths have been removed; this package exports only `.`, `/themes`, and `/testing`.

## Charts and styles

The Fusion React AG Grid package no longer bundles AG Charts integration. For charting, install `@equinor/fusion-framework-react-ag-charts` and use the AG Grid integrated charts module with the appropriate AG Charts Enterprise module.

Remove `@equinor/fusion-react-ag-grid-styles`; AG Grid 33 and later bundle their styles. Check the official [AG Grid upgrade guide](https://www.ag-grid.com/react-data-grid/upgrading-to-ag-grid-33/) and changelog for version-specific breaking changes before upgrading.

Fusion aims to align AG Grid semantic major/minor versions with its own package, but patch versions may differ.
