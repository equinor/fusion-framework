# AG Grid themes, modules, and test setup

This guide covers the Fusion-specific pieces exported by
`@equinor/fusion-framework-react-ag-grid`. Community and enterprise grid functionality itself is
documented by AG Grid.

## Configure the shared theme and license

`enableAgGrid(configurator, callback?)` registers the AG Grid module. Its builder supports
`setTheme`, `setLicenseKey`, and `addModule`.

```ts
enableAgGrid(configurator, (builder) => {
  builder.setLicenseKey(licenseKey);
  builder.setTheme((theme) => theme.withParams({
    headerTextColor: 'var(--eds-color-text-accent-strong)',
  }));
});
```

The application host must load `@equinor/eds-tokens/css/variables` for EDS CSS custom properties.
Use `fusionTheme` as the base or `createTheme()` to start with a blank AG Grid theme.
The Fusion theme uses EDS variables and inherits the page color scheme; keep
`browserColorScheme` set to `inherit`. Prefer CSS custom properties in theme parameters over
hard-coded colors or the deprecated `tokens` object.

> [!IMPORTANT]
> Load `@equinor/eds-tokens/css/variables` in the host before using the Fusion theme; otherwise its EDS color variables cannot resolve.

## Import community and enterprise symbols

- Import `AgGridReact` and `enableAgGrid` from the package root.
- Import community APIs such as `ColDef` and `ModuleRegistry` from `/community`.
- Import enterprise modules from `/enterprise`; enterprise functionality requires a configured
  license key.
- Import React-only upstream exports from `/react`.

The `/themes` entry point additionally exports `createThemeFromTheme`. It clones a theme when a
theme object crosses module boundaries where AG Grid's runtime `instanceof` checks would otherwise
see a different constructor identity.

## Integrated charts

Install `@equinor/fusion-framework-react-ag-charts` separately. For integrated charts, pass
`AgChartsEnterpriseModule` to `IntegratedChartsModule.with()` before registering it with the AG
Grid module builder. See the [AG Charts setup guide](../../ag-charts/docs/chart-setup.md).

## Test setup

In test setup only, import `suppressAgGridLicenseBanner` from
`@equinor/fusion-framework-react-ag-grid/testing`. It filters AG Grid's expected missing-license
banner from `console.error` and returns a function that restores the original console method.
Install that cleanup when the test environment is torn down; do not use this helper in application
runtime code.
