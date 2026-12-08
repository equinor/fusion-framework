# AG Grid Module Configuration

`enableAgGrid(configurator, callback?)` registers the `agGrid` module. The callback receives the `IAgGridConfigurator` builder.

| Builder method | Behavior |
|---|---|
| `setLicenseKey(key)` | Configure the AG Grid Enterprise license key. |
| `setTheme(theme \| callback \| null)` | Replace, derive, or clear the configured theme. |
| `setModules(modules)` | Replace the registered AG Grid feature modules. |
| `addModule(module)` | Add one feature module. |
| `removeModule(module \| name)` | Remove a registered module by reference or registered name. |

AG Grid 33 and later require explicit feature module registration for tree-shaking. Import only the feature modules the application uses:

```ts
import { enableAgGrid } from '@equinor/fusion-framework-module-ag-grid';
import { ClientSideRowModelModule } from 'ag-grid-community';
import { ClipboardModule, MenuModule } from 'ag-grid-enterprise';

enableAgGrid(configurator, (builder) => {
  builder.setModules([ClientSideRowModelModule, ClipboardModule, MenuModule]);
});
```

## Theme defaults and EDS colors

The `/themes` entry point exports `fusionTheme`, `createThemeFromTheme`, `createTheme`, and the AG Grid `Theme` type. `fusionTheme` extends the Alpine theme with Equinor colors and `browserColorScheme: 'inherit'`.

> [!IMPORTANT]
> The host page must load `@equinor/eds-tokens/css/variables`; the theme has no literal color fallbacks.

Set `data-color-scheme="light"` or `"dark"` on the root `<html>` element to explicitly select the palette and keep native controls synchronized.

> [!WARNING]
> Without a root color scheme, EDS colors follow the system preference while native controls remain light. A nested dark scheme does not redeclare the semantic aliases used by the grid.

Prefer EDS CSS custom properties over hard-coded colors or the deprecated `tokens` object from `@equinor/eds-tokens`.

```ts
import { fusionTheme } from '@equinor/fusion-framework-module-ag-grid/themes';

enableAgGrid(configurator, (builder) => {
  builder.setTheme((theme) =>
    theme.withParams({
      headerTextColor: 'var(--eds-color-text-accent-strong)',
      headerFontSize: 14,
    }),
  );
});
```

Themes inherit from a parent scope such as a portal. The module clones inherited themes with `createThemeFromTheme` to avoid cross-context `instanceof` mismatches. A configured theme is global to AG Grid instances in that module scope.

For a component-specific React theme, use `useTheme` from `@equinor/fusion-framework-react-ag-grid` and pass the derived theme to `AgGridReact`; this does not change the module-wide theme.
