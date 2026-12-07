# @equinor/fusion-framework-cookbook-app-react-styling

## 1.1.5

### Patch Changes

- 17c063a: Internal: bump the Fusion React and web components to their dark mode releases: `@equinor/fusion-react-styles` ^3.0.0, `@equinor/fusion-react-context-selector` ^3.0.0, `@equinor/fusion-react-person` ^3.0.0, `@equinor/fusion-react-side-sheet` ^3.0.0, `@equinor/fusion-react-errorboundary` ^3.0.0, `@equinor/fusion-wc-chip` ^2.0.0, `@equinor/fusion-wc-person` ^4.0.0 and `@equinor/fusion-wc-markdown` ^2.0.0. These versions require the host to load `@equinor/eds-tokens/css/variables`; the dev portal already does.
  
  Refs equinor/fusion-core-tasks#2755

## 1.1.4

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.

## 1.1.3

### Patch Changes

- 9ae5d8b: Internal: bump `styled-components` from `6.5.1` to `6.5.3`.

## 1.1.2

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 1.1.1

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` warnings across `Demo.tsx`, `Text.tsx`, `Title.tsx`, and `config.ts`. No behavior change.

## 1.1.0

### Minor Changes

- ffe9b06: Update @equinor/fusion-react-styles to provide EDS variables

## 1.0.0

### Major Changes

- abffa53: Add new cookbook demonstrating React 19 compatible version of `@equinor/fusion-react-styles`.

  This cookbook showcases:
  - ThemeProvider setup and usage
  - makeStyles and createStyles patterns
  - Theme value access patterns (getVariable, .css, .attributes)
  - Dynamic styles with props
  - CSS-in-JS with classes instead of inline styles
  - Automatic stylesheet cleanup on component unmount

  The cookbook tests the React 19 compatible version of fusion-react-styles with Material-UI dependency removed.

  Related to: https://github.com/equinor/fusion-framework/issues/3698
