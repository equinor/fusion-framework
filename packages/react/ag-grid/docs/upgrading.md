# Upgrade AG Grid integration versions

`@equinor/fusion-framework-react-ag-grid` centralizes the AG Grid React, community, and enterprise
entry points. Check upstream AG Grid migration notes as well as the Fusion integration when moving
between major versions.

## Upgrade to AG Grid 35

AG Charts is a separate package starting with version 35. Install
`@equinor/fusion-framework-react-ag-charts` when using standalone charts or integrated charting.
For integrated charts, import `IntegratedChartsModule` from this package's `/enterprise` entry
point and `AgChartsEnterpriseModule` from the charts package's `/enterprise` entry point:

```ts
import { IntegratedChartsModule } from
  '@equinor/fusion-framework-react-ag-grid/enterprise';
import { AgChartsEnterpriseModule } from
  '@equinor/fusion-framework-react-ag-charts/enterprise';

enableAgGrid(configurator, (builder) => {
  builder.addModule(IntegratedChartsModule.with(AgChartsEnterpriseModule));
});
```

Use compatible `ag-grid-community` and `ag-grid-enterprise` versions (35.1.0 or later for the
documented v35 integration).

> [!IMPORTANT]
> The documented v35 integrated-charts setup requires compatible AG Grid packages at version 35.1.0 or later, plus the separate `@equinor/fusion-framework-react-ag-charts` package.

## Upgrade from v32 to v33

Remove legacy package references to `@equinor/fusion-react-ag-grid-styles`,
`@ag-grid-community/*`, and `@ag-grid-enterprise/*` from the application. Use the Fusion wrapper
package entry points instead, so the app resolves the shared AG Grid dependencies.
