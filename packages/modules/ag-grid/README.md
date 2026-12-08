# `@equinor/fusion-framework-module-ag-grid`

Fusion Framework module for AG Grid configuration, license management, theme inheritance, and feature-module registration. It provides consistent grid setup across portal and application module graphs.

Use it when a Fusion host or app renders AG Grid. This package is not the React component binding; React consumers should also use `@equinor/fusion-framework-react-ag-grid`.

```mermaid
flowchart LR
  host["Portal or application"] --> enable["enableAgGrid"]
  enable --> config["License, theme, AG Grid modules"]
  config --> provider["AgGridProvider"]
  provider --> grid["AG Grid instances"]
  host --> parent["Parent module scope"]
  parent -->|"inherit and clone theme/license"| provider
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-ag-grid
```

The package requires peer dependencies `ag-grid-community` and `ag-grid-enterprise`. The telemetry peer is optional.

## Quick start

```ts
import { enableAgGrid } from '@equinor/fusion-framework-module-ag-grid';
import { ClientSideRowModelModule } from 'ag-grid-community';

export const configure = (configurator) => {
  enableAgGrid(configurator, (builder) => {
    builder.setLicenseKey('your-license-key');
    builder.setModules([ClientSideRowModelModule]);
  });
};
```

Register enterprise feature modules from `ag-grid-enterprise` in the same `setModules` list when your grid uses them.

> [!TIP]
> **For newcomers:** Register the module once with `enableAgGrid`, then add only the AG Grid feature modules your application uses.

## Main exports

| Export | Import path | Purpose |
|---|---|---|
| `enableAgGrid` | Package root | Register the module and configure it with a builder callback. |
| `AgGridConfigurator` | Package root | Configuration builder for license key, theme, and modules. |
| `AgGridProvider`, `IAgGridProvider` | Package root | Runtime provider and provider interface. |
| `AgGridModule`, `AgGridBuilderCallback` | Package root | Module and callback types. |
| `fusionTheme`, `createThemeFromTheme`, `createTheme`, `Theme` | `/themes` | Default theme, theme cloning, and AG Grid theme factory/type. |
| `suppressAgGridLicenseBanner` | `/testing` | Filter the expected enterprise license banner in tests. |

`AgGridConfigurator` supports `setLicenseKey`, `setTheme`, `setModules`, `addModule`, and `removeModule`. See [Configuration and theming](./docs/configuration.md) for defaults, color-scheme requirements, and inheritance.

| Setting | Default or behavior |
|---|---|
| License key | Inherited from parent when available; otherwise unset. |
| Theme | Inherited and cloned from parent; otherwise `fusionTheme`. |
| Feature modules | Built-in defaults plus explicit additions or replacement through the builder. |

Use `setTheme((theme) => theme.withParams(...))` to derive a theme without replacing its existing parameters. Use the `/themes` subpath for the Fusion default or `createThemeFromTheme` when a theme crosses a module-federation boundary.

## Host requirements

The host page must load `@equinor/eds-tokens/css/variables` before using `fusionTheme`; its EDS color references have no literal fallback. Set `data-color-scheme="light"` or `"dark"` on the root `<html>` element when the application must explicitly control the palette.

AG Grid Enterprise displays its license warning when no valid key is configured. Configure the key at the portal scope when child applications should inherit it. Feature modules remain explicitly registered in the scope that uses them.

## Version compatibility

The package's peer dependencies accept `ag-grid-community` and `ag-grid-enterprise` version 36 or later. Fusion aims to keep its semantic major/minor aligned with AG Grid, but patch versions may differ. Check the [migration guide](./docs/migration.md) and official AG Grid upgrade notes before changing major versions.

## Portal and application responsibilities

| Host | Typical responsibility |
|---|---|
| Portal | Set the shared license key and default theme. |
| Application | Register only the AG Grid feature modules it uses. |
| React grid component | Apply an instance-specific theme when needed. |

This boundary keeps licensing and visual defaults consistent without forcing every app to bundle every AG Grid feature.

## Testing

Use `suppressAgGridLicenseBanner` from `/testing` in test setup if no license key is configured. It suppresses only the known license banner; configure a real key for a running application. See [Testing and compatibility telemetry](./docs/testing-and-telemetry.md).

> [!NOTE]
> **For experts:** The parent scope's theme and license are inherited by child module graphs. Feature modules are per scope and must be explicitly registered for tree-shaking.

## Related packages

`@equinor/fusion-framework-react-ag-grid` supplies React bindings and the `useTheme` hook. `@equinor/fusion-framework-react-ag-charts` supplies chart integration, which is not included in this module. The HTTP, auth, and framework module dependencies are managed by the host rather than configured as AG Grid subpaths.

Use module-level `setTheme` for a host-wide default that child scopes inherit. For a state-dependent theme on one React grid, derive a theme with `useTheme` and pass it to that grid instead. This package itself does not render a grid or import `AgGridReact`.

## FAQ

### Does this package include the React grid component?

No. It configures AG Grid at the Fusion module level. Use `@equinor/fusion-framework-react-ag-grid` for React integration.

### Which AG Grid modules should I register?

Register only the feature modules used by the app. AG Grid 33 and later require explicit registration; use `builder.setModules` or `builder.addModule`.

### Does the default theme work without EDS tokens?

No. The host must load `@equinor/eds-tokens/css/variables`; the theme references EDS CSS custom properties and has no literal color fallback.

### Are themes shared across portal and app scopes?

Yes. The child provider inherits and clones the parent theme to avoid cross-context `instanceof` mismatches. A child can configure its own theme.

### Where are upgrade and migration notes?

See [AG Grid upgrade notes](./docs/migration.md), including the valid module import paths and the AG Grid 33 migration.

## Further reading

- [Configuration and theming](./docs/configuration.md)
- [Testing and compatibility telemetry](./docs/testing-and-telemetry.md)
- [Migration notes](./docs/migration.md)
- [React AG Grid bindings](../../react/ag-grid/README.md)
