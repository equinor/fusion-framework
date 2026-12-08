# Register AG Charts modules and render chart options

`@equinor/fusion-framework-react-ag-charts` separates the `AgCharts` React component from the
community and enterprise module registries. Register required modules once before any chart is
rendered.

> [!IMPORTANT]
> Register the community modules—and the enterprise module when using licensed chart features—before mounting charts; the React component package does not register them for you.

## Community charts

```ts
import {
  AllCommunityModule,
  ModuleRegistry,
} from '@equinor/fusion-framework-react-ag-charts/community';

ModuleRegistry.registerModules([AllCommunityModule]);
```

The `/community` entry point re-exports `ag-charts-community`, including `AgChartOptions` and
community modules. The root entry point re-exports `ag-charts-react`.

## Enterprise charts

Import `AgChartsEnterpriseModule` from `/enterprise` for licensed chart types:

```ts
import {
  AllCommunityModule,
  ModuleRegistry,
} from '@equinor/fusion-framework-react-ag-charts/community';
import { AgChartsEnterpriseModule } from
  '@equinor/fusion-framework-react-ag-charts/enterprise';

ModuleRegistry.registerModules([AllCommunityModule, AgChartsEnterpriseModule]);
```

Enterprise chart use requires an AG Charts enterprise license. Follow the upstream licensing
requirements; this package does not configure an AG Charts license automatically.

## Integrated charts in AG Grid

AG Grid integrated charts require both packages. Add the enterprise chart module to the AG Grid
integrated charts module during AG Grid module configuration:

```ts
import { IntegratedChartsModule } from
  '@equinor/fusion-framework-react-ag-grid/enterprise';
import { AgChartsEnterpriseModule } from
  '@equinor/fusion-framework-react-ag-charts/enterprise';

enableAgGrid(configurator, (builder) => {
  builder.addModule(IntegratedChartsModule.with(AgChartsEnterpriseModule));
});
```

This is distinct from rendering an `AgCharts` component directly. See the [AG Grid integration
guide](../../ag-grid/docs/themes-and-modules.md).

## Data and React lifecycle

Keep data fetching in the component or query layer that owns the data. Render loading, error, and
empty states before mounting the chart. `AgCharts` consumes `options`; stable option identity helps
avoid unnecessary chart reconfiguration. Use React state or memoization when options depend on
changing data.
