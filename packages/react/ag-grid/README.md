# @equinor/fusion-framework-react-ag-grid

`@equinor/fusion-framework-react-ag-grid` integrates AG Grid React with Fusion Framework. It
re-exports AG Grid components and types and exposes `enableAgGrid`, Fusion's EDS-based `fusionTheme`,
and theme utilities. Use it in a Fusion React host that needs tabular data; it is not a data-fetching
package.

```mermaid
flowchart TD
    Config["Fusion application configurator"] --> Enable["enableAgGrid"]
    Enable --> Module["AG Grid module and shared theme"]
    Rows["Application row data"] --> Grid["AgGridReact"]
    Theme["fusionTheme or custom Theme"] --> Grid
    Module --> Grid
```

## Install and configure

```sh
pnpm add @equinor/fusion-framework-react-ag-grid
```

React and React DOM 18 or 19 are peer dependencies. The package also declares
`@equinor/fusion-framework-react-module` as a peer dependency.

Enable the module in the host's configurator:

```ts
import { enableAgGrid } from '@equinor/fusion-framework-react-ag-grid';

export const configure = (configurator) => {
  enableAgGrid(configurator);
};
```

> [!TIP]
> **For newcomers:** Use the root entry point for `AgGridReact` and `enableAgGrid`, and
> `/community` for types such as `ColDef`.

## Render a grid

Pass AG Grid `rowData` and `columnDefs` to `AgGridReact`. The application owns any asynchronous row
loading and error state; those are not `AgGridReact` props supplied by this package.

```tsx
import { AgGridReact, fusionTheme } from '@equinor/fusion-framework-react-ag-grid';
import type { ColDef } from '@equinor/fusion-framework-react-ag-grid/community';

type Person = { name: string; age: number };
type PeopleGridProps = { rows?: Person[]; loading: boolean; error?: Error };

const columns: ColDef<Person>[] = [
  { field: 'name' },
  { field: 'age', filter: 'agNumberColumnFilter' },
];

export function PeopleGrid({ rows, loading, error }: PeopleGridProps) {
  if (loading) return <p>Loading people…</p>;
  if (error) return <p role="alert">Could not load people: {error.message}</p>;
  if (!rows?.length) return <p>No people found.</p>;
  return <AgGridReact<Person> theme={fusionTheme} rowData={rows} columnDefs={columns} />;
}
```

Keep `columnDefs`, callbacks, and derived themes stable with module-level constants or
`useMemo`/`useCallback` when their values depend on component state.

## Exports and entry points

| Import | Main exports |
| --- | --- |
| `@equinor/fusion-framework-react-ag-grid` | `AgGridReact`, `AgGridReactProps`, `enableAgGrid`, `IAgGridProvider`, `fusionTheme`, `createTheme`, and `Theme`. |
| `@equinor/fusion-framework-react-ag-grid/community` | All `ag-grid-community` exports, including `ColDef` and community modules. |
| `@equinor/fusion-framework-react-ag-grid/enterprise` | All `ag-grid-enterprise` exports, including enterprise modules. Enterprise features require a license. |
| `@equinor/fusion-framework-react-ag-grid/react` | All `ag-grid-react` exports. |
| `@equinor/fusion-framework-react-ag-grid/themes` | `fusionTheme`, `createTheme`, `createThemeFromTheme`, and `Theme`. |
| `@equinor/fusion-framework-react-ag-grid/testing` | `suppressAgGridLicenseBanner` for filtering the expected test banner. |

## Theme and module patterns

`fusionTheme` applies Fusion's EDS-oriented styling. The host must load
`@equinor/eds-tokens/css/variables` for its CSS variables. When customizing the shared theme, use
the `setTheme` callback on the module builder and EDS variables for colors.

For integrated charts, install `@equinor/fusion-framework-react-ag-charts` separately and combine
`IntegratedChartsModule.with(AgChartsEnterpriseModule)`. See [theme, modules, and charts](./docs/themes-and-modules.md).

Use `/themes` when cloning a theme across package/module boundaries. `createThemeFromTheme` creates
a copy with theme parts re-instantiated in the current AG Grid module context; this matters when a
theme crosses host/application boundaries.

The test-only `/testing` helper returns a restore function. Keep that global `console.error` patch
inside test setup and restore it during test teardown so other tests retain normal error reporting.

> [!NOTE]
> **For experts:** The package manages a shared AG Grid version and the Fusion module integration.
> Do not import a second AG Grid copy directly into the same application.

## FAQ

### Does `useTheme` come from this package?

No. `useTheme` is not a public export of this package. Pass `fusionTheme` from the root export or
provide a `Theme` using the documented module configuration.

### Where do loading and error states belong?

In the component that fetches or receives rows. This package supplies the grid, not a query hook.

### Why should column definitions stay stable?

AG Grid reacts to prop identity changes. Keep definitions and callbacks stable unless you intend to
update the grid configuration.

### How do tests suppress the missing-license banner?

Import and call `suppressAgGridLicenseBanner` once from
`@equinor/fusion-framework-react-ag-grid/testing` in test setup.

## Further reading

- [Themes, modules, integrated charts, and test setup](./docs/themes-and-modules.md)
- [AG Grid integration upgrade notes](./docs/upgrading.md)
- [AG Grid React documentation](https://www.ag-grid.com/react-data-grid/)
