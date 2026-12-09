# @equinor/fusion-framework-react-ag-charts

`@equinor/fusion-framework-react-ag-charts` re-exports the AG Charts React component and provides
Fusion-managed entry points for AG Charts community and enterprise APIs. Use it to render charts in a
Fusion Framework React application while consuming the repository's aligned AG Charts versions.
This is a chart renderer, not a Fusion application host or a data-fetching module.

```mermaid
flowchart TD
    Host["Fusion React application"] --> Registry["Register chart modules once"]
    Registry --> Component["AgCharts React component"]
    Data["Application-owned chart data"] --> Options["AgChartOptions"]
    Options --> Component
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-ag-charts
```

The package has React and React DOM 18 or 19 peer requirements and also declares
`@equinor/fusion-framework-react-module` as a peer dependency.

## Render a chart

Register the community module once during application startup. Keep asynchronous data loading and
its error state in the owning application; `AgCharts` accepts options and renders them.

```tsx
import { useState } from 'react';
import { AgCharts } from '@equinor/fusion-framework-react-ag-charts';
import {
  AllCommunityModule,
  ModuleRegistry,
  type AgChartOptions,
} from '@equinor/fusion-framework-react-ag-charts/community';

ModuleRegistry.registerModules([AllCommunityModule]);

type SalesChartProps = {
  options: AgChartOptions;
  loading: boolean;
  error?: Error;
};

export function SalesChart({ options, loading, error }: SalesChartProps) {
  if (loading) return <p>Loading chart data…</p>;
  if (error) return <p role="alert">Could not load chart data: {error.message}</p>;
  return <AgCharts options={options} />;
}

export function ExampleChart() {
  const [options] = useState<AgChartOptions>({
    data: [{ month: 'Jan', sales: 12 }, { month: 'Feb', sales: 18 }],
    series: [{ type: 'bar', xKey: 'month', yKey: 'sales' }],
  });
  return <SalesChart options={options} loading={false} />;
}
```

`options` is an AG Charts options object. Store or memoize it when practical so unrelated React
renders do not recreate the chart configuration. Register modules before rendering any chart.

> [!TIP]
> **For newcomers:** Start with `AgCharts`, `AgChartOptions`, and `AllCommunityModule`. Add
> enterprise features only when the application has the required license.

## Choose an entry point

| Import | Exports and use |
| --- | --- |
| `@equinor/fusion-framework-react-ag-charts` | `AgCharts` and the `ag-charts-react` exports. |
| `@equinor/fusion-framework-react-ag-charts/community` | `ModuleRegistry`, `AllCommunityModule`, chart option types such as `AgChartOptions`, and all community exports. |
| `@equinor/fusion-framework-react-ag-charts/enterprise` | `AgChartsEnterpriseModule` and all enterprise exports. Requires an AG Charts enterprise license. |

Community module registration:

```ts
import {
  AllCommunityModule,
  ModuleRegistry,
} from '@equinor/fusion-framework-react-ag-charts/community';

ModuleRegistry.registerModules([AllCommunityModule]);
```

For AG Grid integrated charts, use `IntegratedChartsModule.with(AgChartsEnterpriseModule)` from the
AG Grid enterprise entry point and `AgChartsEnterpriseModule` from this package's `/enterprise`
entry point. See [charts with AG Grid](../ag-grid/docs/themes-and-modules.md#integrated-charts).

## Architecture and boundaries

This package is a thin re-export, not a Fusion module. It does not configure chart data, fetch data,
or own loading and error UI. Choose chart modules at app startup, then let the React component that
owns the data render its loading, error, and empty states before mounting `AgCharts`.

> [!NOTE]
> **For experts:** Import the component from the root, shared types and community modules from
> `/community`, and licensed features from `/enterprise`. Avoid registering modules during component
> rendering.

## FAQ

### Does this package fetch chart data?

No. Fetch data in the owning application, show loading and error states there, then pass the resolved
`AgChartOptions` to `AgCharts`.

### Where do I import `AgChartOptions`?

From `@equinor/fusion-framework-react-ag-charts/community`.

### How do I enable enterprise chart features?

Import `AgChartsEnterpriseModule` from `/enterprise` and configure licensing according to AG Charts'
enterprise requirements.

### Do I need a Fusion provider around `AgCharts`?

No. The chart component is a thin AG Charts React re-export. Fusion application data and configuration
are separate concerns.

## Further reading

- [Registering modules and using enterprise charts](./docs/chart-setup.md)
- [AG Charts documentation](https://www.ag-grid.com/charts/)
