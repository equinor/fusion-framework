# @equinor/fusion-framework-dev-portal

## 11.2.4-next.0

### Patch Changes

- 0f4a50a: Remove redundant optional `peerDependencies` and `peerDependenciesMeta` for workspace packages already bundled into `dist/main.js`.
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 11.2.1-next.0

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.
- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-app@13.3.3-next.1
  - @equinor/fusion-framework-module-analytics@3.1.16-next.1
  - @equinor/fusion-framework-module-app@8.4.0-next.1
  - @equinor/fusion-framework-plugin-context-navigation@1.1.3-next.1

## 11.1.14-next.0

### Patch Changes

- Updated dependencies [a86a017]
  - @equinor/fusion-framework-module-app@8.4.0-next.0
  - @equinor/fusion-framework-app@13.3.3-next.0
  - @equinor/fusion-framework-module-analytics@3.1.16-next.0
  - @equinor/fusion-framework-module-bookmark@4.2.1
  - @equinor/fusion-framework-plugin-context-navigation@1.1.3-next.0
  - @equinor/fusion-framework-react-components-bookmark@3.0.0
  - @equinor/fusion-framework-react-components-people-provider@2.0.11
  - @equinor/fusion-framework-react@9.0.6

## 11.2.3

### Patch Changes

- 5a41e0c: Remove redundant optional `peerDependencies` and `peerDependenciesMeta` for workspace packages already bundled into `dist/main.js`.
  
  Fixes https://github.com/equinor/fusion-framework/issues/5910

## 11.2.2

### Patch Changes

- d3e7275: Use `var(--eds-color-bg-neutral-canvas)` for the Dev Portal header bottom border in light mode while keeping `var(--eds-color-border-neutral-subtle)` in dark mode.

## 11.2.1

### Patch Changes

- 5f6fc9f: Internal: upgrade OpenTelemetry dependencies to SDK v3 (`3.1.2` / `0.302.0` / `0.71.1`) and `@opentelemetry/api@^1.10.0`, replace deprecated `@opentelemetry/sdk-trace-web` with `@opentelemetry/sdk-trace` in `@equinor/fusion-framework-vite-plugin-spa`, and bump `@azure/monitor-opentelemetry-exporter` from `1.0.0-beta.47` to `1.0.0-beta.48` in `@equinor/fusion-framework-cli`.
- Updated dependencies [0e01ec4]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-telemetry@9.0.0
  - @equinor/fusion-framework-module-analytics@4.0.0
  - @equinor/fusion-framework-app@13.3.3
  - @equinor/fusion-framework@9.1.3
  - @equinor/fusion-framework-dev-server@2.3.7
  - @equinor/fusion-framework-module-ag-grid@38.0.1
  - @equinor/fusion-framework-module-app@8.3.2
  - @equinor/fusion-framework-module-bookmark@4.2.2
  - @equinor/fusion-framework-module-context@9.1.2
  - @equinor/fusion-framework-module-feature-flag@2.2.2
  - @equinor/fusion-framework-module-navigation@8.0.1
  - @equinor/fusion-framework-module-services@8.2.2

## 11.2.0

### Minor Changes

- 2a4ffab: Keep the Dev Portal in light mode by default. Enable **Dark mode** under **My Features → Portal Features**, then use the App Portal-style **Appearance** toggle to cycle through **System**, **Light**, and **Dark**. The Dev Portal saves your choice and restores it if you turn the flag off and back on.

## 11.1.13

### Patch Changes

- 17c063a: Internal: bump the Fusion React and web components to their dark mode releases: `@equinor/fusion-react-styles` ^3.0.0, `@equinor/fusion-react-context-selector` ^3.0.0, `@equinor/fusion-react-person` ^3.0.0, `@equinor/fusion-react-side-sheet` ^3.0.0, `@equinor/fusion-react-errorboundary` ^3.0.0, `@equinor/fusion-wc-chip` ^2.0.0, `@equinor/fusion-wc-person` ^4.0.0 and `@equinor/fusion-wc-markdown` ^2.0.0. These versions require the host to load `@equinor/eds-tokens/css/variables`; the dev portal already does.
  
  Refs equinor/fusion-core-tasks#2755
- 17c063a: In dark mode, the dev portal maps the classic EDS colour variables (`--eds_*`), which EDS 2.x components read through the `tokens` object, to the scheme-aware `--eds-color-*` variables using `classicColourSchemeStyles()` from `@equinor/fusion-react-styles`, which applies `classicColourDeclarations()` under the dark colour-scheme selectors. EDS components in the portal and in hosted apps, including portalled menus, tooltips and dialogs, then follow dark mode. Light mode is unchanged.
  
  Refs equinor/fusion-core-tasks#2755
- 17c063a: The dev portal now loads the EDS CSS variables and follows the system colour preference unless the host sets `data-color-scheme="light"` or `"dark"` on `<html>`. Remove the attribute to follow the system again. Help, bookmark and person side-sheet colours use EDS CSS custom properties instead of hard-coded values, and the header bar uses the EDS surface, border and text variables, so you can preview apps in light and dark mode locally. The page and the area behind hosted apps use the EDS neutral canvas (`--eds-color-bg-neutral-canvas`) in dark mode so the header and panels remain distinct. The light backdrop keeps the neutral surface.
  
  The built-in fallback avatar image, which had fixed light colours, is removed. A person without a photo now shows the avatar's own placeholder.
  
  Components that read classic EDS colour variables also follow dark mode through the portal's variable mapping. Hard-coded colours do not change with the scheme.
  
  Refs equinor/fusion-core-tasks#2755
- Updated dependencies [aef0d34]
- Updated dependencies [17c063a]
- Updated dependencies [17c063a]
- Updated dependencies [17c063a]
  - @equinor/fusion-framework-module-ag-grid@38.0.0
  - @equinor/fusion-framework-react-components-bookmark@3.0.0
  - @equinor/fusion-framework-react-components-roles@0.3.0
  - @equinor/fusion-framework-app@13.3.2
  - @equinor/fusion-framework@9.1.2
  - @equinor/fusion-framework-module-analytics@3.1.15
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-bookmark@4.2.1
  - @equinor/fusion-framework-module-context@9.1.1
  - @equinor/fusion-framework-module-feature-flag@2.2.1
  - @equinor/fusion-framework-module-services@8.2.1
  - @equinor/fusion-framework-dev-server@2.3.6

## 11.1.12

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- Updated dependencies [de95578]
- Updated dependencies [c374baf]
  - @equinor/fusion-framework@9.1.1
  - @equinor/fusion-framework-app@13.3.1
  - @equinor/fusion-framework-dev-server@2.3.5
  - @equinor/fusion-framework-module-ag-grid@37.2.1
  - @equinor/fusion-framework-module-analytics@3.1.14
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-bookmark@4.2.1
  - @equinor/fusion-framework-module-context@9.1.1
  - @equinor/fusion-framework-module-feature-flag@2.2.1
  - @equinor/fusion-framework-module-navigation@8.0.1
  - @equinor/fusion-framework-module-services@8.2.1
  - @equinor/fusion-framework-module-telemetry@8.0.1
  - @equinor/fusion-framework-plugin-context-navigation@1.1.2
  - @equinor/fusion-framework-react@9.0.6
  - @equinor/fusion-framework-react-components-bookmark@2.0.9
  - @equinor/fusion-framework-react-components-people-provider@2.0.11
  - @equinor/fusion-framework-react-module-bookmark@7.0.5
  - @equinor/fusion-observable@9.2.7
  - @equinor/fusion-query@7.0.9

## 11.1.11

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-app@13.3.0
  - @equinor/fusion-framework@9.1.0
  - @equinor/fusion-framework-module-ag-grid@37.2.0
  - @equinor/fusion-framework-module-analytics@3.1.13
  - @equinor/fusion-framework-module-app@8.3.0
  - @equinor/fusion-framework-module-bookmark@4.2.0
  - @equinor/fusion-framework-module-context@9.1.0
  - @equinor/fusion-framework-module-feature-flag@2.2.0
  - @equinor/fusion-framework-module-navigation@8.0.0
  - @equinor/fusion-framework-module-services@8.2.0
  - @equinor/fusion-framework-module-telemetry@8.0.0
  - @equinor/fusion-framework-dev-server@2.3.4
  - @equinor/fusion-framework-plugin-context-navigation@1.1.1
  - @equinor/fusion-framework-react-components-bookmark@2.0.8
  - @equinor/fusion-framework-react-components-people-provider@2.0.10
  - @equinor/fusion-framework-react@9.0.5
  - @equinor/fusion-framework-react-module-bookmark@7.0.4
  - @equinor/fusion-observable@9.2.6
  - @equinor/fusion-query@7.0.8

## 11.1.11-next.0

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework@9.1.0-next.3
  - @equinor/fusion-framework-app@13.3.0-next.3
  - @equinor/fusion-framework-dev-server@2.3.4-next.0
  - @equinor/fusion-framework-module-ag-grid@37.2.0-next.1
  - @equinor/fusion-framework-module-analytics@3.1.13-next.0
  - @equinor/fusion-framework-module-app@8.3.0-next.1
  - @equinor/fusion-framework-module-bookmark@4.2.0-next.1
  - @equinor/fusion-framework-module-context@9.1.0-next.1
  - @equinor/fusion-framework-module-feature-flag@2.2.0-next.1
  - @equinor/fusion-framework-module-navigation@8.0.0-next.1
  - @equinor/fusion-framework-module-services@8.2.0-next.1
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.4
  - @equinor/fusion-framework-plugin-context-navigation@1.1.1-next.1
  - @equinor/fusion-framework-react@9.0.5-next.1
  - @equinor/fusion-framework-react-components-bookmark@2.0.8-next.1
  - @equinor/fusion-framework-react-components-people-provider@2.0.10-next.0
  - @equinor/fusion-framework-react-module-bookmark@7.0.4-next.1
  - @equinor/fusion-observable@9.2.6-next.0
  - @equinor/fusion-query@7.0.8-next.0

## 11.1.10

### Patch Changes

- 26bce27: Internal: bump locked `semver` from 7.8.5 to 7.8.6, which improves range-parsing performance. Declared `semver` ranges are unchanged.
- 26bce27: Internal: bump locked `@equinor/fusion-react-context-selector` from 2.0.11 to 2.0.12. The context selector now uses `@equinor/fusion-react-styles` 2.1.11 like the rest of the portal, so its `ThemeProvider` also keeps EDS colours light regardless of OS or browser settings (equinor/fusion-core-tasks#2120).
- 6b132bd: Remove the development portal's own temporary light-mode lock, including the
  root `color-scheme: only light` style and the `data-color-scheme="light"`
  attribute on `html`. Native browser controls stay light through
  `@equinor/fusion-web-theme@0.1.12`, but that package does not select the modern
  EDS palette, so EDS colors now follow the OS or browser color-scheme preference.
  
  Ref: equinor/fusion-core-tasks#2120.
  
  Internal: bump locked Rollup from 4.65.1 to 4.67.4 for the Vite build toolchain.
- 26bce27: Internal: bump locked `@vitejs/plugin-react` from 6.1.2 to 6.2.1. The `^6.0.1` range is unchanged.
- Updated dependencies [26bce27]
- Updated dependencies [dd82e2f]
- Updated dependencies [b5a3976]
- Updated dependencies [b5a3976]
- Updated dependencies [dd359f8]
  - @equinor/fusion-framework-dev-server@2.3.3
  - @equinor/fusion-framework-module-analytics@3.1.12
  - @equinor/fusion-framework-module-telemetry@7.2.3
  - @equinor/fusion-framework-react-components-people-provider@2.0.9
  - @equinor/fusion-framework-app@13.2.2
  - @equinor/fusion-framework@9.0.7

## 11.1.10-next.2

### Patch Changes

- Updated dependencies [a27f40f]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.3
  - @equinor/fusion-framework@9.1.0-next.2
  - @equinor/fusion-framework-app@13.3.0-next.2
  - @equinor/fusion-framework-dev-server@2.3.3-next.2

## 11.1.10-next.1

### Patch Changes

- Updated dependencies
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.2
  - @equinor/fusion-framework-app@13.3.0-next.1
  - @equinor/fusion-framework@9.1.0-next.1
  - @equinor/fusion-framework-dev-server@2.3.3-next.1

## 11.1.10-next.0

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [3a051da]
- Updated dependencies [6d7f155]
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [d8b1f10]
- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-app@13.3.0-next.0
  - @equinor/fusion-framework@9.1.0-next.0
  - @equinor/fusion-framework-module-ag-grid@37.2.0-next.0
  - @equinor/fusion-framework-module-analytics@3.1.12-next.0
  - @equinor/fusion-framework-module-app@8.3.0-next.0
  - @equinor/fusion-framework-module-bookmark@4.2.0-next.0
  - @equinor/fusion-framework-module-context@9.1.0-next.0
  - @equinor/fusion-framework-module-feature-flag@2.2.0-next.0
  - @equinor/fusion-framework-module-navigation@8.0.0-next.0
  - @equinor/fusion-framework-module-roles@0.4.0-next.0
  - @equinor/fusion-framework-module-services@8.2.0-next.0
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-plugin-context-navigation@1.1.1-next.0
  - @equinor/fusion-framework-react-components-bookmark@2.0.8-next.0
  - @equinor/fusion-framework-react-components-people-provider@2.0.9-next.0
  - @equinor/fusion-framework-react-module-bookmark@7.0.4-next.0
  - @equinor/fusion-framework-react-components-roles@0.2.3-next.0
  - @equinor/fusion-framework-dev-server@2.3.3-next.0

## 11.1.9

### Patch Changes

- Updated dependencies [30d15f2]
- Updated dependencies [ea519ce]
- Updated dependencies [e9838fb]
- Updated dependencies [30d15f2]
  - @equinor/fusion-framework-module-context@9.0.3
  - @equinor/fusion-framework-plugin-context-navigation@1.1.0
  - @equinor/fusion-framework@9.0.6
  - @equinor/fusion-framework-module-analytics@3.1.11
  - @equinor/fusion-framework-app@13.2.1

## 11.1.8

### Patch Changes

- Updated dependencies [0ea9997]
  - @equinor/fusion-framework-app@13.2.0

## 11.1.7

### Patch Changes

- ae6dab0: Internal: bump bundled `react` and `react-dom` from 19.2.8 to 19.3.1.
- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.
- Updated dependencies [72f0bdc]
- Updated dependencies [72f0bdc]
- Updated dependencies [72f0bdc]
- Updated dependencies [79014cd]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-module-ag-grid@37.1.4
  - @equinor/fusion-framework-module-app@8.2.2
  - @equinor/fusion-framework-module-bookmark@4.1.5
  - @equinor/fusion-framework-react@9.0.4
  - @equinor/fusion-framework-react-components-bookmark@2.0.7
  - @equinor/fusion-framework-react-components-people-provider@2.0.8
  - @equinor/fusion-framework-react-module-bookmark@7.0.3
  - @equinor/fusion-observable@9.2.5
  - @equinor/fusion-query@7.0.7
  - @equinor/fusion-framework-app@13.1.11
  - @equinor/fusion-framework-dev-server@2.3.2
  - @equinor/fusion-framework@9.0.5
  - @equinor/fusion-framework-module-analytics@3.1.10
  - @equinor/fusion-framework-module-feature-flag@2.1.3
  - @equinor/fusion-framework-module-navigation@7.0.12
  - @equinor/fusion-framework-module-services@8.1.5
  - @equinor/fusion-framework-module-telemetry@7.2.2
  - @equinor/fusion-framework-plugin-context-navigation@1.0.6

## 11.1.6

### Patch Changes

- 9dfe760: Internal: declare the `repository` field so npm trusted publishing (OIDC) can attach
  provenance linking each release to `equinor/fusion-framework`.
  
  Ref: equinor/fusion-core-tasks#319.
- Updated dependencies [9dfe760]
  - @equinor/fusion-framework-plugin-context-navigation@1.0.5

## 11.1.5

### Patch Changes

- @equinor/fusion-framework-dev-server@2.3.1

## 11.1.4

### Patch Changes

- 71108a9: Temporarily keep the development portal's EDS palette and native controls in light mode,
  including body-mounted overlays, when OS/browser color preferences start dark or change
  while the portal is open. The policy applies when the portal mounts; earlier host
  bootstrap and authentication are unchanged.
  
  Ref: equinor/fusion-core-tasks#2120.
- Updated dependencies [f858a7d]
  - @equinor/fusion-framework-dev-server@2.3.0
  - @equinor/fusion-framework@9.0.4
  - @equinor/fusion-framework-app@13.1.10

## 11.1.3

### Patch Changes

- Updated dependencies [579ad43]
- Updated dependencies [a23ec8a]
- Updated dependencies [a23ec8a]
- Updated dependencies [a23ec8a]
- Updated dependencies [762dbc8]
  - @equinor/fusion-framework-app@13.1.9
  - @equinor/fusion-framework-module-telemetry@7.2.1
  - @equinor/fusion-framework-module-analytics@3.1.9
  - @equinor/fusion-framework-module-services@8.1.4
  - @equinor/fusion-framework-module-bookmark@4.1.4
  - @equinor/fusion-framework@9.0.3
  - @equinor/fusion-framework-dev-server@2.2.1

## 11.1.2

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959
- 0d1e372: Import `styled` as a named export from `styled-components`. The default import resolves to the CommonJS module object under native Node ESM, which left `styled.div` undefined; the named export works for bundlers and Node alike.
- Updated dependencies [78aa819]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [78aa819]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework-dev-server@2.2.0
  - @equinor/fusion-framework@9.0.2
  - @equinor/fusion-framework-app@13.1.8
  - @equinor/fusion-framework-module-ag-grid@37.1.3
  - @equinor/fusion-framework-module-app@8.2.1
  - @equinor/fusion-framework-module-bookmark@4.1.3
  - @equinor/fusion-framework-module-context@9.0.2
  - @equinor/fusion-framework-module-feature-flag@2.1.2
  - @equinor/fusion-framework-module-navigation@7.0.11
  - @equinor/fusion-framework-module-services@8.1.3
  - @equinor/fusion-framework-module-telemetry@7.2.0
  - @equinor/fusion-framework-plugin-context-navigation@1.0.4
  - @equinor/fusion-framework-react@9.0.3
  - @equinor/fusion-framework-react-components-bookmark@2.0.6
  - @equinor/fusion-framework-react-components-people-provider@2.0.7
  - @equinor/fusion-framework-react-module-bookmark@7.0.2
  - @equinor/fusion-query@7.0.6
  - @equinor/fusion-framework-module-analytics@3.1.8
  - @equinor/fusion-observable@9.2.4

## 11.1.1

### Patch Changes

- Updated dependencies [3bc308d]
  - @equinor/fusion-framework-react-components-roles@0.2.0

## 11.1.0

### Minor Changes

- 9258fb1: Add a help side sheet that opens when an app calls `useHelpCenter()`, shaped like production Fusion Help so people, Playwright tests, and synthetic agents can browse help content locally. It reads from the `help` service, for example local help docs served by `ffc mock-server`.
  
  - A collapsible sidebar lists the current app's articles (`GET /apps/{appKey}/articles`) between the production pages (Search, FAQs, Release Notes, App Governance, …). The shown page is marked with `aria-current="page"`.
  - Articles render their title, last updated date, summary, and markdown content (`GET /articles/{slug}`).
  - Every help event from the app resets and refetches the shown page, even for an identical request; browsing in the sidebar keeps page state.
  - `openHelp()` shows an index of all articles. Frequently Asked Questions (and `openFaqs()`) lists the app's FAQs (`GET /apps/{appKey}/faqs`) as expandable questions with markdown answers and a link to each FAQ's article.
  - Search (and `openSearch(term)`) searches articles and FAQs with `POST /search`. An FAQ hit opens the FAQ page with that answer expanded.
  - Unknown slugs show a not-found message, a discovery response without a `help` service shows a help-unavailable message, failed discovery requests and other failures show an error with the service's own message, and production-only pages show "not supported in the dev portal".
  - A labelled navigation landmark, a search box, and stable `data-testid`s (`help-nav-article`, `help-article-title`, `help-search-result`, `help-not-found`, `help-unsupported`, …) support accessibility-tree navigation.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/2151
- efdf820: Send analytics to the local mock server in mock mode, as the Fusion portal does in production.
  
  - The dev portal now registers the Fusion portal's `app-loaded`, `app-selected`, and `context-selected` collectors.
  - With `--mock`, it also sends analytics, including apps' `useTrackFeature` events, to the `monitor` service of the local mock server (`portal.id` is `dev-portal`). Apps can then check their analytics in Playwright, or read them through the app-feature events query.
  - Without `--mock`, no analytics leave the browser, because the discovered `monitor` would be the real service. The `fusionLogAnalytics` feature flag still logs events to the console.
  - When the mock server serves no analytics (`--no-analytics`), the portal logs a warning and starts without sending them.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/2182

### Patch Changes

- Updated dependencies [efdf820]
- Updated dependencies [9258fb1]
  - @equinor/fusion-framework-dev-server@2.1.7
  - @equinor/fusion-framework-module-analytics@3.1.7

## 11.0.12

### Patch Changes

- Updated dependencies [d906127]
- Updated dependencies [d906127]
  - @equinor/fusion-framework-module-ag-grid@37.1.2
  - @equinor/fusion-framework-module-analytics@3.1.6

## 11.0.11

### Patch Changes

- Updated dependencies [43bc1f0]
- Updated dependencies [e1fab9c]
  - @equinor/fusion-framework@9.0.1
  - @equinor/fusion-framework-module-roles@0.3.0
  - @equinor/fusion-framework-app@13.1.7

## 11.0.10

### Patch Changes

- Updated dependencies [c1924f9]
  - @equinor/fusion-framework@9.0.0
  - @equinor/fusion-framework-app@13.1.6
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-react@9.0.2
  - @equinor/fusion-framework-dev-server@2.1.6
  - @equinor/fusion-framework-module-analytics@3.1.5

## 11.0.9

### Patch Changes

- f0e9cc0: Internal: use the workspace Playwright catalog so all packages resolve a single compatible version.
- 298287e: Reset the context selector when the active context changes so clearing and programmatically restoring the same context updates the visible selection.
- Updated dependencies [f0e9cc0]
  - @equinor/fusion-observable@9.2.3
  - @equinor/fusion-framework-module-analytics@3.1.4
  - @equinor/fusion-framework-module-telemetry@7.1.2
  - @equinor/fusion-framework-app@13.1.5
  - @equinor/fusion-framework@8.1.4
  - @equinor/fusion-framework-dev-server@2.1.5

## 11.0.8

### Patch Changes

- e54d1ef: Use the shared Roles V2 overview in the person side sheet for viewing active and claimable
  assignments, activating or deactivating roles, and reclaiming recently expired access.
  
  Route application initialization failures and reported render errors through the host error
  boundary. Missing required roles can be claimed before retrying the application without
  replacing the selected app instance; unrelated errors retain the generic or manifest fallback.
  
  Related to #5449.
  
  Internal: remove the unused React app dependency and TypeScript project reference so the
  portal's build graph does not cycle through the app-test plugin and CLI.
- Updated dependencies [e54d1ef]
- Updated dependencies [e54d1ef]
- Updated dependencies [e54d1ef]
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-module-roles@0.2.0
  - @equinor/fusion-framework-react-components-roles@0.1.0
  - @equinor/fusion-framework-app@13.1.4
  - @equinor/fusion-framework-module-analytics@3.1.3
  - @equinor/fusion-framework@8.1.3
  - @equinor/fusion-framework-dev-server@2.1.4

## 11.0.7

### Patch Changes

- Updated dependencies [929b52c]
- Updated dependencies [0017759]
- Updated dependencies [9a9f107]
  - @equinor/fusion-framework-module-app@8.1.2
  - @equinor/fusion-framework-module-bookmark@4.1.2
  - @equinor/fusion-framework-app@13.1.3
  - @equinor/fusion-framework-module-analytics@3.1.2
  - @equinor/fusion-framework-dev-server@2.1.3

## 11.0.6

### Patch Changes

- 9ae5d8b: Internal: bump `styled-components` from `6.5.1` to `6.5.3`.
- 63a2f54: Internal: bump `@vitejs/plugin-react` from `6.0.5` to `6.1.1`.
- e66ec44: Internal: bump `@equinor/fusion-wc-chip` from `1.3.3` to `1.3.4`.
- Updated dependencies [63a2f54]
  - @equinor/fusion-framework-dev-server@2.1.2
  - @equinor/fusion-framework-app@13.1.2
  - @equinor/fusion-framework@8.1.2

## 11.0.5

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.
- Updated dependencies [d04e564]
  - @equinor/fusion-framework-app@13.1.1
  - @equinor/fusion-framework-dev-server@2.1.1
  - @equinor/fusion-framework@8.1.1
  - @equinor/fusion-framework-module-ag-grid@37.1.1
  - @equinor/fusion-framework-module-analytics@3.1.1
  - @equinor/fusion-framework-module-app@8.1.1
  - @equinor/fusion-framework-module-bookmark@4.1.1
  - @equinor/fusion-framework-module-context@9.0.1
  - @equinor/fusion-framework-module-feature-flag@2.1.1
  - @equinor/fusion-framework-module-navigation@7.0.10
  - @equinor/fusion-framework-module-services@8.1.2
  - @equinor/fusion-framework-module-telemetry@7.1.1
  - @equinor/fusion-framework-plugin-context-navigation@1.0.3
  - @equinor/fusion-framework-react-components-bookmark@2.0.5
  - @equinor/fusion-framework-react-components-people-provider@2.0.6
  - @equinor/fusion-framework-react@9.0.1
  - @equinor/fusion-framework-react-module-bookmark@7.0.1
  - @equinor/fusion-observable@9.2.2
  - @equinor/fusion-query@7.0.5

## 11.0.4

### Patch Changes

- f663b46: Internal: migrate React component tests to the Fusion Vitest browser project and remove the legacy DOM test renderer.
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-framework-app@13.1.0
  - @equinor/fusion-framework-dev-server@2.1.0
  - @equinor/fusion-framework@8.1.0
  - @equinor/fusion-framework-module-feature-flag@2.1.0
  - @equinor/fusion-observable@9.2.1
  - @equinor/fusion-framework-module-ag-grid@37.1.0
  - @equinor/fusion-framework-module-analytics@3.1.0
  - @equinor/fusion-framework-module-app@8.1.0
  - @equinor/fusion-framework-module-bookmark@4.1.0
  - @equinor/fusion-framework-module-context@9.0.0
  - @equinor/fusion-framework-module-telemetry@7.1.0
  - @equinor/fusion-framework-module-navigation@7.0.9
  - @equinor/fusion-framework-module-services@8.1.1
  - @equinor/fusion-framework-plugin-context-navigation@1.0.2
  - @equinor/fusion-framework-react-components-bookmark@2.0.4
  - @equinor/fusion-framework-react-components-people-provider@2.0.5
  - @equinor/fusion-framework-react-module-bookmark@7.0.0
  - @equinor/fusion-query@7.0.4
  - @equinor/fusion-framework-react@9.0.0

## 11.0.3

### Patch Changes

- Updated dependencies [6b449ae]
  - @equinor/fusion-observable@9.2.0
  - @equinor/fusion-framework-module-analytics@3.0.8
  - @equinor/fusion-framework-module-telemetry@7.0.3
  - @equinor/fusion-framework-app@13.0.3
  - @equinor/fusion-framework@8.0.16
  - @equinor/fusion-framework-dev-server@2.0.19

## 11.0.2

### Patch Changes

- Updated dependencies [3d22882]
- Updated dependencies [4a00a7a]
  - @equinor/fusion-framework-module-ag-grid@37.0.2
  - @equinor/fusion-framework-module-app@8.0.5
  - @equinor/fusion-framework-module-navigation@7.0.8
  - @equinor/fusion-framework-app@13.0.2
  - @equinor/fusion-framework-module-analytics@3.0.7

## 11.0.1

### Patch Changes

- Updated dependencies [d64448c]
  - @equinor/fusion-framework-plugin-context-navigation@1.0.1

## 11.0.0

### Patch Changes

- Updated dependencies [3e84250]
  - @equinor/fusion-framework-plugin-context-navigation@1.0.0

## 10.0.2

### Patch Changes

- Updated dependencies [73bfe52]
- Updated dependencies [73bfe52]
  - @equinor/fusion-framework-module-context@8.0.3
  - @equinor/fusion-framework-plugin-context-navigation@0.1.2
  - @equinor/fusion-framework@8.0.15
  - @equinor/fusion-framework-module-analytics@3.0.6
  - @equinor/fusion-framework-app@13.0.1

## 10.0.1

### Patch Changes

- Updated dependencies [f6e9814]
  - @equinor/fusion-framework-plugin-context-navigation@0.1.1

## 10.0.0

### Minor Changes

- 4d64a3e: Add claimable and permanent role tabs to the person side sheet, including activation and deactivation controls for claimable roles.

  Related issue #5230

### Patch Changes

- Updated dependencies [c9d7bd4]
  - @equinor/fusion-framework-module-services@8.1.0
  - @equinor/fusion-framework@8.0.14
  - @equinor/fusion-framework-app@13.0.0

## 9.0.0

### Patch Changes

- 1b9d026: Integrate `@equinor/fusion-framework-plugin-context-navigation` into the dev portal.

  Portal context-to-URL reconciliation is now handled by `@equinor/fusion-framework-plugin-context-navigation`, replacing the ad-hoc hook-based approach.

- 0d9d876: Internal: bump transitive dependencies bundled into these packages' build output via `pnpm.overrides` — `undici` (`<7.29.0`), `brace-expansion` (`<2.1.4`), `fast-uri` (`<3.1.5`), and `postcss` (`<=8.5.22`) — to resolve Dependabot security alerts. These packages bundle their dependency tree (rollup/vite build) and are therefore always changesetted for dependency changes, even when only the root lockfile resolution moves.
- Updated dependencies [b92698d]
- Updated dependencies [593a44b]
- Updated dependencies [1b9d026]
- Updated dependencies [1b9d026]
- Updated dependencies [1b9d026]
- Updated dependencies [1b9d026]
- Updated dependencies [0d9d876]
  - @equinor/fusion-framework-app@12.0.0
  - @equinor/fusion-framework-plugin-context-navigation@0.1.0
  - @equinor/fusion-framework-module-context@8.0.2
  - @equinor/fusion-framework-module-navigation@7.0.7
  - @equinor/fusion-framework-dev-server@2.0.18
  - @equinor/fusion-framework@8.0.13
  - @equinor/fusion-framework-module-analytics@3.0.5
  - @equinor/fusion-framework-module-telemetry@7.0.2

## 8.0.3

### Patch Changes

- f7d2666: Match `app-portal` stacking behaviour.
- Updated dependencies [de2b4fb]
  - @equinor/fusion-framework-module-app@8.0.4
  - @equinor/fusion-framework-module-analytics@3.0.4
  - @equinor/fusion-framework-module-bookmark@4.0.4
  - @equinor/fusion-framework-module-feature-flag@2.0.3
  - @equinor/fusion-framework-module-services@8.0.3
  - @equinor/fusion-query@7.0.3
  - @equinor/fusion-framework-app@11.0.12
  - @equinor/fusion-framework@8.0.12
  - @equinor/fusion-framework-dev-server@2.0.17

## 8.0.2

### Patch Changes

- Updated dependencies [987b53f]
- Updated dependencies [6cca3e0]
- Updated dependencies [efad984]
  - @equinor/fusion-framework-module-navigation@7.0.6
  - @equinor/fusion-framework-module-analytics@3.0.3
  - @equinor/fusion-framework-react-components-bookmark@2.0.3
  - @equinor/fusion-framework-dev-server@2.0.16

## 8.0.1

### Patch Changes

- 80c3e4a: Internal: remove duplicate git-tracked files that differed only in filename casing (`BookMarkSideSheet.tsx`/`BookmarkSideSheet.tsx` and `PersonSideSheet/sheets/Styled.tsx`/`styled.tsx`). Both pairs had identical content; only the casing actually referenced by imports is kept. This was invisible on case-insensitive filesystems but broke builds on case-sensitive ones (`TS1149`). No behavior change.
- 80c3e4a: Internal: renamed several source files to align with filename conventions and added a missing intent comment for object-merge logic; no public API changes.
- 80c3e4a: Internal: added intent comments to satisfy `fusion-lint` rules (control-flow, iterator/rxjs chains, and type-assertion casts) and referenced tracking issues (#5064) for pre-existing TODO comments. No behavior changes.
- 80c3e4a: Internal: add a required fusion-lint intent comment explaining an `as unknown as ContextSelectEvent` cast in `ContextSelector`. No behavior change.
- 80c3e4a: Internal: resolve `fusion-lint` warnings (intent comments on control flow, component TSDoc, and single-export-per-file) with no behavioral changes.
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
  - @equinor/fusion-framework-app@11.0.11
  - @equinor/fusion-framework-dev-server@2.0.15
  - @equinor/fusion-framework@8.0.11
  - @equinor/fusion-framework-module-ag-grid@37.0.1
  - @equinor/fusion-framework-module-analytics@3.0.2
  - @equinor/fusion-framework-module-app@8.0.3
  - @equinor/fusion-framework-module-bookmark@4.0.3
  - @equinor/fusion-framework-module-context@8.0.1
  - @equinor/fusion-framework-module-feature-flag@2.0.2
  - @equinor/fusion-framework-module-services@8.0.2
  - @equinor/fusion-framework-react-components-bookmark@2.0.2
  - @equinor/fusion-framework-react-components-people-provider@2.0.4
  - @equinor/fusion-framework-react@8.0.1
  - @equinor/fusion-observable@9.1.1
  - @equinor/fusion-query@7.0.2
  - @equinor/fusion-framework-module-navigation@7.0.5
  - @equinor/fusion-framework-module-telemetry@7.0.1
  - @equinor/fusion-framework-react-module-bookmark@6.0.1

## 8.0.0

### Patch Changes

- Updated dependencies [e6a7eda]
- Updated dependencies [c424e43]
  - @equinor/fusion-framework-module-ag-grid@37.0.0
  - @equinor/fusion-framework-module-analytics@3.0.1
  - @equinor/fusion-framework-app@11.0.10
  - @equinor/fusion-framework@8.0.10
  - @equinor/fusion-framework-dev-server@2.0.14

## 7.0.3

### Patch Changes

- Updated dependencies [4f0c5fb]
  - @equinor/fusion-framework-module-ag-grid@36.0.2

## 7.0.2

### Patch Changes

- 033f11d: Update the dev portal and people provider packages to use the latest person components.
  - Update the dev portal and people provider packages to use `@equinor/fusion-wc-person` 3.5.5.
  - Pull in the latest person component fixes without changing either package API.

- Updated dependencies [033f11d]
  - @equinor/fusion-framework-react-components-people-provider@2.0.3

## 7.0.1

### Patch Changes

- @equinor/fusion-framework-dev-server@2.0.13

## 7.0.0

### Patch Changes

- Updated dependencies [658af0e]
  - @equinor/fusion-observable@9.1.0
  - @equinor/fusion-framework-module-analytics@3.0.0
  - @equinor/fusion-framework-module-telemetry@7.0.0
  - @equinor/fusion-framework-app@11.0.9
  - @equinor/fusion-framework@8.0.9
  - @equinor/fusion-framework-module-navigation@7.0.4
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-dev-server@2.0.12

## 6.0.1

### Patch Changes

- Updated dependencies [418c14d]
  - @equinor/fusion-observable@9.0.3
  - @equinor/fusion-framework-module-analytics@2.0.7
  - @equinor/fusion-framework-module-telemetry@6.0.1
  - @equinor/fusion-framework-app@11.0.8
  - @equinor/fusion-framework@8.0.8
  - @equinor/fusion-framework-dev-server@2.0.11

## 6.0.0

### Patch Changes

- Updated dependencies [f3bf74b]
- Updated dependencies [8dd9b9a]
  - @equinor/fusion-framework-module-navigation@7.0.4
  - @equinor/fusion-observable@9.0.2
  - @equinor/fusion-framework-app@11.0.7
  - @equinor/fusion-framework@8.0.7
  - @equinor/fusion-framework-module-analytics@2.0.6
  - @equinor/fusion-framework-module-telemetry@6.0.0
  - @equinor/fusion-framework-dev-server@2.0.10
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-react@8.0.0

## 5.1.13

### Patch Changes

- @equinor/fusion-framework-app@11.0.6
- @equinor/fusion-framework@8.0.6
- @equinor/fusion-framework-dev-server@2.0.9

## 5.1.12

### Patch Changes

- Updated dependencies [17c84af]
- Updated dependencies [5c1173d]
  - @equinor/fusion-framework-module-ag-grid@36.0.1
  - @equinor/fusion-framework-module-analytics@2.0.5
  - @equinor/fusion-framework-dev-server@2.0.8

## 5.1.11

### Patch Changes

- @equinor/fusion-framework-dev-server@2.0.7

## 5.1.10

### Patch Changes

- 71a7131: Internal: update @equinor/fusion-wc-person dependency to version 3.5.3.
- Updated dependencies [71a7131]
  - @equinor/fusion-framework-react-components-people-provider@2.0.2

## 5.1.9

### Patch Changes

- Updated dependencies [f045ac0]
  - @equinor/fusion-framework-module-analytics@2.0.4
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-bookmark@4.0.2
  - @equinor/fusion-framework-module-navigation@7.0.3
  - @equinor/fusion-framework-module-services@8.0.1
  - @equinor/fusion-framework-module-telemetry@5.0.2
  - @equinor/fusion-framework-app@11.0.5
  - @equinor/fusion-framework@8.0.5
  - @equinor/fusion-framework-dev-server@2.0.6

## 5.1.8

### Patch Changes

- @equinor/fusion-framework-app@11.0.4
- @equinor/fusion-framework@8.0.4
- @equinor/fusion-framework-dev-server@2.0.5

## 5.1.7

### Patch Changes

- @equinor/fusion-framework-dev-server@2.0.4

## 5.1.6

### Patch Changes

- Updated dependencies [a6355fe]
  - @equinor/fusion-framework-module-analytics@2.0.3
  - @equinor/fusion-framework-module-app@8.0.1
  - @equinor/fusion-framework-module-bookmark@4.0.1
  - @equinor/fusion-framework-module-feature-flag@2.0.1
  - @equinor/fusion-framework-module-navigation@7.0.2
  - @equinor/fusion-observable@9.0.1
  - @equinor/fusion-query@7.0.1
  - @equinor/fusion-framework-app@11.0.3
  - @equinor/fusion-framework-module-telemetry@5.0.1
  - @equinor/fusion-framework@8.0.3
  - @equinor/fusion-framework-dev-server@2.0.3

## 5.1.5

### Patch Changes

- 4f71408: Internal: Bump `@equinor/eds-core-react` from 2.4.1 to 2.5.0.
- 1fc204f: Internal: Bump `@equinor/eds-icons` from 1.3.0 to 1.4.0 (adds `partial_completion` icon).
- Updated dependencies [4f71408]
- Updated dependencies [1fc204f]
- Updated dependencies [faaba9f]
  - @equinor/fusion-framework-react-components-bookmark@2.0.1
  - @equinor/fusion-framework-module-analytics@2.0.2
  - @equinor/fusion-framework-app@11.0.2
  - @equinor/fusion-framework@8.0.2
  - @equinor/fusion-framework-dev-server@2.0.2

## 5.1.4

### Patch Changes

- 53b725f: Add `/@fusion-api/apps` as a direct service worker resource so auth tokens are injected for app bundle chunk requests in portal mode.

  Previously, only `/apps-proxy` was registered. When the browser resolved relative chunk imports (e.g. `lib-*.js`) against the rewritten `/@fusion-api/apps/` origin, the service worker did not match the URL and the request was sent without an Authorization header, resulting in 401 errors.

## 5.1.3

### Patch Changes

- Updated dependencies [e97bba0]
  - @equinor/fusion-framework-module-navigation@7.0.1

## 5.1.2

### Patch Changes

- b733f91: Replace `react-router-dom` imports with `@equinor/fusion-framework-react-router` and remove the direct `react-router-dom` dependency.

## 5.1.1

### Patch Changes

- Updated dependencies [3198879]
  - @equinor/fusion-framework-module-analytics@2.0.1
  - @equinor/fusion-framework-dev-server@2.0.1
  - @equinor/fusion-framework-app@11.0.1
  - @equinor/fusion-framework@8.0.1

## 5.1.0

### Minor Changes

- ffe9b06: Update @equinor/fusion-react-styles to provide EDS variables

## 5.0.1

### Patch Changes

- ed3786d: Internal: update `@equinor/fusion-wc-person` from `^3.4.0` to `^3.4.1` for the development and people provider packages; no public API changes.
- Updated dependencies [ed3786d]
  - @equinor/fusion-framework-react-components-people-provider@2.0.1

## 5.0.0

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

### Minor Changes

- abffa53: Update EDS (Equinor Design System) packages to latest versions: `@equinor/eds-core-react` to ^2.2.0, `@equinor/eds-icons` to ^1.1.0, `@equinor/eds-tokens` to ^2.1.1, and `@equinor/eds-utils` to ^2.0.0.

  These are major version updates from the 0.x series. Consumers should verify compatibility with their applications, particularly if using `@equinor/fusion-react-side-sheet` which may require updates to support the new EDS versions.

### Patch Changes

- abffa53: Render application content inside a stable `#app-section` container so browser-driven evaluation tools can target the app surface consistently.

  This makes automated cookbook and dev-portal validation more reliable when using `agent-browser` and Copilot-based evaluation flows.

  Refs https://github.com/equinor/fusion-core-tasks/issues/724

- abffa53: Upgrade dev-portal dependencies for React 19 compatibility.
  - Upgrade `react-router` from v6 to v7.13 (backward-compatible, no code changes required)
  - Upgrade `@equinor/fusion-react-styles` to 2.0.0 (removes `@material-ui/styles` dependency)
  - Upgrade `@equinor/fusion-react-context-selector` to 2.0.1

  This resolves the React 19 blocker identified in https://github.com/equinor/fusion-framework/issues/3698

- abffa53: Upgrade `react-router-dom` from v6 to v7.9.5 for React 19 compatibility.

  This is a backward-compatible upgrade - all existing Router 6 patterns continue to work with Router 7. No code changes required.

- aa35c46: chore: bump @vitejs/plugin-react from 5.1.4 to 6.0.1
- 32bcf83: Bump `vite` from `7.3.1` to `8.0.0`.

  Vite 8 replaces Rollup with Rolldown and esbuild with Oxc for faster builds.
  No breaking API changes affect this codebase. The `dev-server` peerDependency
  is widened to accept both Vite 7 and Vite 8.

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [aa35c46]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [aaa3f74]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [32bcf83]
  - @equinor/fusion-framework@8.0.0
  - @equinor/fusion-framework-app@11.0.0
  - @equinor/fusion-framework-dev-server@2.0.0
  - @equinor/fusion-framework-module-ag-grid@36.0.0
  - @equinor/fusion-framework-module-analytics@2.0.0
  - @equinor/fusion-framework-module-app@8.0.0
  - @equinor/fusion-framework-module-bookmark@4.0.0
  - @equinor/fusion-framework-module-context@8.0.0
  - @equinor/fusion-framework-module-feature-flag@2.0.0
  - @equinor/fusion-framework-module-navigation@7.0.0
  - @equinor/fusion-framework-module-services@8.0.0
  - @equinor/fusion-framework-module-telemetry@5.0.0
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-react-components-bookmark@2.0.0
  - @equinor/fusion-framework-react-components-people-provider@2.0.0
  - @equinor/fusion-framework-react-module-bookmark@6.0.0
  - @equinor/fusion-observable@9.0.0
  - @equinor/fusion-query@7.0.0

## 4.0.4

### Patch Changes

- [#4100](https://github.com/equinor/fusion-framework/pull/4100) [`9d4d520`](https://github.com/equinor/fusion-framework/commit/9d4d520e9d3c3a3c4ef68a96952fbbc6f6d34720) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: rebuild the CLI, dev portal, and SPA plugin with Rollup 4.59.0 to address a security advisory affecting packaged build output. No public API changes.

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581), [`390b1b3`](https://github.com/equinor/fusion-framework/commit/390b1b3f014a8af9900a6589911f65f068a1e9c0)]:
  - @equinor/fusion-framework-app@10.4.9
  - @equinor/fusion-framework-dev-server@1.1.31
  - @equinor/fusion-framework@7.4.13
  - @equinor/fusion-framework-module-ag-grid@35.0.2
  - @equinor/fusion-framework-module-analytics@1.0.2
  - @equinor/fusion-framework-module-app@7.4.1
  - @equinor/fusion-framework-module-bookmark@3.0.6
  - @equinor/fusion-framework-module-context@7.0.3
  - @equinor/fusion-framework-module-feature-flag@1.1.28
  - @equinor/fusion-framework-module-navigation@6.0.1
  - @equinor/fusion-framework-module-services@7.2.1
  - @equinor/fusion-framework-module-telemetry@4.6.4
  - @equinor/fusion-framework-react-components-bookmark@1.1.3
  - @equinor/fusion-framework-react-components-people-provider@1.6.3
  - @equinor/fusion-framework-react@7.4.20
  - @equinor/fusion-framework-react-module-bookmark@5.0.2
  - @equinor/fusion-observable@8.5.8
  - @equinor/fusion-query@6.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [[`c0f86d0`](https://github.com/equinor/fusion-framework/commit/c0f86d00e939e00e08871aa6a7db3b51b7305220)]:
  - @equinor/fusion-framework-module-analytics@1.0.1

## 4.0.2

### Patch Changes

- [#4143](https://github.com/equinor/fusion-framework/pull/4143) [`e38face`](https://github.com/equinor/fusion-framework/commit/e38facee6d29f1d93cdc08fe90aba3369335d522) Thanks [@eikeland](https://github.com/eikeland)! - Internal: update `@equinor/fusion-wc-person` to `3.4.0` in development dependencies for dev portal and people provider packages; no public API changes.

- Updated dependencies [[`e38face`](https://github.com/equinor/fusion-framework/commit/e38facee6d29f1d93cdc08fe90aba3369335d522)]:
  - @equinor/fusion-framework-react-components-people-provider@1.6.2

## 4.0.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-app@10.4.8
  - @equinor/fusion-framework@7.4.12
  - @equinor/fusion-framework-dev-server@1.1.30

## 4.0.0

### Patch Changes

- [#4120](https://github.com/equinor/fusion-framework/pull/4120) [`e8438fd`](https://github.com/equinor/fusion-framework/commit/e8438fdfe3d89b0135ef914068a75307f83ddd08) Thanks [@eikeland](https://github.com/eikeland)! - Fix web component type compatibility by updating `@equinor/fusion-wc-person` to 3.3.1.

- Updated dependencies [[`e8438fd`](https://github.com/equinor/fusion-framework/commit/e8438fdfe3d89b0135ef914068a75307f83ddd08), [`4e2ae5c`](https://github.com/equinor/fusion-framework/commit/4e2ae5cf55c4d7924d40f7cef0f0c563246132e8)]:
  - @equinor/fusion-framework-react-components-people-provider@1.6.1
  - @equinor/fusion-framework-module-analytics@1.0.0

## 3.0.0

### Patch Changes

- [#4095](https://github.com/equinor/fusion-framework/pull/4095) [`f09b26f`](https://github.com/equinor/fusion-framework/commit/f09b26f100a94bf3c841be9830525aa2c734b180) Thanks [@eikeland](https://github.com/eikeland)! - Update bundled @equinor/fusion-wc-person web component version.

  This implements the person component changes in the dev-portal.

- Updated dependencies [[`f09b26f`](https://github.com/equinor/fusion-framework/commit/f09b26f100a94bf3c841be9830525aa2c734b180), [`cb94ac2`](https://github.com/equinor/fusion-framework/commit/cb94ac24744304a5cf61fc6e19d4217c92fa8a5c)]:
  - @equinor/fusion-framework-module-services@7.2.0
  - @equinor/fusion-framework-react-components-people-provider@1.6.0
  - @equinor/fusion-framework-module-analytics@0.3.0
  - @equinor/fusion-framework@7.4.11
  - @equinor/fusion-framework-app@10.4.7

## 2.0.1

### Patch Changes

- Updated dependencies [[`27d7fab`](https://github.com/equinor/fusion-framework/commit/27d7fab7ee2c393bd9ef2f514b7415cc106acc16)]:
  - @equinor/fusion-framework-module-ag-grid@35.0.1

## 2.0.0

### Patch Changes

- Updated dependencies [[`7342a52`](https://github.com/equinor/fusion-framework/commit/7342a52cabf7c2e0281a1b5dc1ec6bfb683afe1e)]:
  - @equinor/fusion-framework-module-ag-grid@35.0.0

## 1.4.5

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-app@10.4.6
  - @equinor/fusion-framework@7.4.10
  - @equinor/fusion-framework-dev-server@1.1.29

## 1.4.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-app@10.4.5
  - @equinor/fusion-framework@7.4.9
  - @equinor/fusion-framework-dev-server@1.1.28

## 1.4.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-app@10.4.4
  - @equinor/fusion-framework@7.4.8
  - @equinor/fusion-framework-dev-server@1.1.27

## 1.4.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-app@10.4.3
  - @equinor/fusion-framework@7.4.7
  - @equinor/fusion-framework-dev-server@1.1.26

## 1.4.1

### Patch Changes

- [#4022](https://github.com/equinor/fusion-framework/pull/4022) [`1b62bd9`](https://github.com/equinor/fusion-framework/commit/1b62bd99410265aff08a3f77996d456d49bfc23d) Thanks [@odinr](https://github.com/odinr)! - Internal: add workspace dependencies as optional peerDependencies to ensure dev-portal bumps when dependencies change. No consumer-facing changes.

- Updated dependencies [[`1b62bd9`](https://github.com/equinor/fusion-framework/commit/1b62bd99410265aff08a3f77996d456d49bfc23d)]:
  - @equinor/fusion-framework-app@10.4.2

## 1.4.0

### Minor Changes

- [#3922](https://github.com/equinor/fusion-framework/pull/3922) [`d34ebd8`](https://github.com/equinor/fusion-framework/commit/d34ebd82c93acabc88f88e44a725f084af3af5ec) Thanks [@odinr](https://github.com/odinr)! - Enable AG Grid Enterprise license injection for the dev-portal by setting a global window key produced from the SPA template environment. The portal reads `window.FUSION_AG_GRID_KEY` to configure the AG Grid module and silence license warnings when a valid key is present. CLI docs now mention the license key setup.

  **Usage:**
  - In your SPA environment file, set `FUSION_SPA_AG_GRID_KEY=your-license-key-here`.
  - The SPA HTML template injects `window.FUSION_AG_GRID_KEY` before bootstrap runs, and the dev-portal picks it up automatically.

  Closes: https://github.com/equinor/fusion-core-tasks/issues/93
  Resolves: https://github.com/equinor/fusion-core-tasks/issues/92
  Solves: https://github.com/equinor/fusion/issues/732

## 1.3.0

### Minor Changes

- [#3900](https://github.com/equinor/fusion-framework/pull/3900) [`d7a9d12`](https://github.com/equinor/fusion-framework/commit/d7a9d127db9daff7d645d55eb08f37d1c36fa825) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add feature flag `fusionLogAnalytics` to dev-portal in CLI.

  Add `ConsoleAnalyticsAdapter` Adapter to analytics module if the feature flag is
  enabled.

  By enabling this feature flag, analytics events will be logged out in the
  console. This is useful when you want to test events created by app teams (e.g.
  using `trackFeature` hook).

## 1.2.6

### Patch Changes

- [#3779](https://github.com/equinor/fusion-framework/pull/3779) [`ee6aa77`](https://github.com/equinor/fusion-framework/commit/ee6aa7764776000edab9233ad9a4716b2d85c4eb) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vite from 7.1.12 to 7.2.4

## 1.2.5

### Patch Changes

- [#3713](https://github.com/equinor/fusion-framework/pull/3713) [`eaa6871`](https://github.com/equinor/fusion-framework/commit/eaa6871edc07054138e88bc706a4137a3fcc261a) Thanks [@Noggling](https://github.com/Noggling)! - # Add app tag/version support for specific app builds

  This changeset introduces comprehensive support for loading specific app versions using tags, enabling developers to test different app builds and manage version-specific deployments.

  ## New Features

  ### App Tag/Version Support
  - **App Client**: Added `getAppBuild` method to fetch build manifests by app key and tag
  - **App Module Provider**: Enhanced `getAppManifest` to accept optional tag parameter
  - **App Loading**: Modified `setCurrentApp` to support `AppReference` objects with tag specification
  - **URL Integration**: Added `getAppTagFromUrl` utility to extract app tags from URL parameters

  ### Enhanced Type System
  - Added `AppReference` type for specifying app key and optional tag
  - Extended `AppBundleState` to include optional `tag` property
  - Updated `AppBuildManifest` type definition for build-specific metadata

  ### API Improvements
  - **AppClient**: Updated interface to support tag-based manifest and build fetching
  - **App Class**: Added `tag` getter property for accessing current app tag
  - **Action System**: Enhanced `fetchManifest` action to handle tag parameters

  ## Changes by Package

  ### `@equinor/fusion-framework-module-app`
  - **AppClient.ts**: Added `getAppBuild` method with tag support and updated `getAppManifest` signature
  - **AppModuleProvider.ts**: Enhanced `setCurrentApp` method to handle `AppReference` objects with tags
  - **App.ts**: Added `tag` getter and improved error handling in initialization
  - **types.ts**: Added `AppReference` type and extended `AppBundleState` with tag property
  - **actions.ts**: Updated `fetchManifest` action to accept tag parameter
  - **flows.ts**: Modified manifest fetching flow to handle tag-based requests

  ### `@equinor/fusion-framework-dev-portal`
  - **AppLoader.tsx**: Added `getAppTagFromUrl` utility function and integrated tag-based app loading

  ## Usage Examples

  ### Loading specific app version by tag

  ```typescript
  // Set current app with specific tag or version
  app.setCurrentApp({ appKey: "my-app", tag: "1.2.3" });

  app.setCurrentApp({ appKey: "my-app", tag: "preview" });

  // Extract tag from URL and load app
  const tag = getAppTagFromUrl();
  if (tag) {
    app.setCurrentApp({ appKey: "my-app", tag });
  }
  ```

  ### Fetching app builds

  ```typescript
  // Get build manifest for specific tag
  const buildManifest = await appClient.getAppBuild({
    appKey: "my-app",
    tag: "latest",
  });
  ```

  ## Migration Guide

  ### For App Consumers
  - No breaking changes - existing code continues to work
  - Optionally use new tag-based loading for version-specific deployments

  ### For App Developers
  - Consider adding `&tag` URL parameter support for testing different versions
  - Use new `AppReference` type when programmatically setting current apps with tags

  ## Technical Details
  - **Backward Compatibility**: All changes are backward compatible
  - **Caching**: Tag-based manifests and builds are cached separately
  - **Error Handling**: Enhanced error handling for build and manifest loading failures
  - **Type Safety**: Full TypeScript support for all new features

  closes: AB#65777
  related to: AB#65452

## 1.2.4

### Patch Changes

- [#3637](https://github.com/equinor/fusion-framework/pull/3637) [`f5b88e7`](https://github.com/equinor/fusion-framework/commit/f5b88e7ff8e896624de67bdf29091ba44bf8a628) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: bump rollup from 4.52.4 to 4.52.5 to fix sourcemap debugId generation; no public API changes.

- [#3629](https://github.com/equinor/fusion-framework/pull/3629) [`3a21f9a`](https://github.com/equinor/fusion-framework/commit/3a21f9a8b36aaa7c80209c0989627b1dcc48a6cf) Thanks [@dependabot](https://github.com/apps/dependabot)! - Internal: bump @equinor/fusion-react-side-sheet from 1.3.11 to 2.0.0 for React 19 compatibility fixes; no breaking changes to dev-portal functionality.

## 1.2.3

### Patch Changes

- [#3652](https://github.com/equinor/fusion-framework/pull/3652) [`8d50adc`](https://github.com/equinor/fusion-framework/commit/8d50adc17e81fc46da81795125832af8add5f678) Thanks [@dependabot](https://github.com/apps/dependabot)! - **Security:** Update Vite to v7.1.12

  This update addresses a security vulnerability in Vite's development server and includes bug fixes for improved compatibility. The update ensures secure development environments and better plugin ecosystem compatibility.

  **Changes:**
  - Updated Vite from v7.1.10 to v7.1.12
  - Includes security fix for development server file system checks
  - Includes compatibility fix for CommonJS plugin
  - No breaking changes or API modifications

  **Security Fix (v7.1.11):**
  - **dev**: trim trailing slash before `server.fs.deny` check ([#20968](https://github.com/vitejs/vite/issues/20968))
    - Prevents potential path traversal vulnerability in development server
    - Only affects development environment, not production builds

  **Bug Fix (v7.1.12):**
  - **deps**: downgrade commonjs plugin to 28.0.6 to avoid rollup/plugins issues ([#20990](https://github.com/vitejs/vite/issues/20990))
    - Improves compatibility with Rollup plugin ecosystem
    - Prevents potential build issues

  All packages using Vite as a development dependency are updated to the latest secure version. This is a patch-level security and bug fix update that maintains full compatibility with existing functionality.

  closes: https://github.com/equinor/fusion/issues/723

## 1.2.2

### Patch Changes

- [#3557](https://github.com/equinor/fusion-framework/pull/3557) [`8c6f679`](https://github.com/equinor/fusion-framework/commit/8c6f6790c69cca01bde55d622418040da1c5c9fc) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update deps of `@equinor/fusion-react-context-selector@1.0.6`

## 1.2.1

### Patch Changes

- [#3542](https://github.com/equinor/fusion-framework/pull/3542) [`2d4fd18`](https://github.com/equinor/fusion-framework/commit/2d4fd18394e8545b4616140a93a369d5ae77ccbc) Thanks [@eikeland](https://github.com/eikeland)! - Updated person component dependencies for improved functionality and bug fixes.
  - Updated `@equinor/fusion-react-person` from `^0.10.3` to `^0.10.10` in app-react-people cookbook
  - Updated `@equinor/fusion-wc-person` from `^3.1.8` to `^3.2.4` in dev-portal and people-resolver packages

- [#3547](https://github.com/equinor/fusion-framework/pull/3547) [`99a3c26`](https://github.com/equinor/fusion-framework/commit/99a3c26275c2089c3708124f5819ce383d8dc3dc) Thanks [@odinr](https://github.com/odinr)! - Enhanced dev-portal with portal proxy service worker configuration ([Issue #3546](https://github.com/equinor/fusion-framework/issues/3546)).
  - Added `/portal-proxy` service worker resource configuration in dev-server.ts
  - Routes portal proxy requests to Fusion portal service API (`/@fusion-api/portals`)
  - Enables portal proxy functionality for testing against real portal environments

  This change supports the portal proxy feature by configuring the service worker to properly route portal requests through the dev-server proxy system.

## 1.2.0

### Minor Changes

- [#3522](https://github.com/equinor/fusion-framework/pull/3522) [`63ac6a1`](https://github.com/equinor/fusion-framework/commit/63ac6a1178fc6f6b0702f51a9c36a67db76b92cd) Thanks [@odinr](https://github.com/odinr)! - Add comprehensive telemetry integration to the Fusion Dev Portal.

  **New Features:**
  - Enable telemetry tracking for portal usage analytics and monitoring
  - Configure portal-specific metadata including version and name identification
  - Set up telemetry event scoping for portal-specific tracking
  - Attach framework configurator events for comprehensive telemetry coverage

  **Technical Implementation:**
  - Integrate `@equinor/fusion-framework-module-telemetry` module
  - Configure telemetry with portal metadata (`type: 'portal-telemetry'`)
  - Set default scope to `['portal']` for event categorization
  - Establish parent-child telemetry relationship for consistent tracking
  - Add TypeScript path references for telemetry module

  **Configuration Updates:**
  - Enhanced `config.ts` with detailed telemetry setup and documentation
  - Updated dependency versions to use `workspace:*` for better monorepo compatibility
  - Improved code documentation and developer experience features

  resolves: [#3485](https://github.com/equinor/fusion-framework/issues/3485)

### Patch Changes

- [#3515](https://github.com/equinor/fusion-framework/pull/3515) [`6cb288b`](https://github.com/equinor/fusion-framework/commit/6cb288b9e1ec4fae68ae6899735c176837bb4275) Thanks [@odinr](https://github.com/odinr)! - ## Global Biome Configuration Modernization

  **Workspace-wide changes:**
  - Remove 19 rule overrides from `biome.json` to use Biome's strict "error" defaults
  - Enable `correctness/useUniqueElementIds` accessibility rule globally
  - Reduce configuration size by 40% (60+ → ~35 lines)
  - Eliminate all custom linting rule customizations

  **Package-specific changes:**
  - Replace static IDs with React `useId()` hooks in bookmark and dev-portal components
  - Fix `suspicious/noAssignInExpressions` violations in context, legacy-interopt, and observable packages
  - Update 11 React components for accessibility compliance

  **Impact:** All packages now use consistent, strict code quality enforcement with zero custom rule overrides.

  resolves: [#3494](https://github.com/equinor/fusion-framework/issues/3494)
  resolves: [#3495](https://github.com/equinor/fusion-framework/issues/3495)

- [#3479](https://github.com/equinor/fusion-framework/pull/3479) [`11b5a00`](https://github.com/equinor/fusion-framework/commit/11b5a00047171f9969cabbcbbb53dd188ed8421e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump dotenv from 17.2.2 to 17.2.3 (TypeScript definition fix)

- [#3532](https://github.com/equinor/fusion-framework/pull/3532) [`63ecde5`](https://github.com/equinor/fusion-framework/commit/63ecde5c29e775b341c3fac0c1eeb7123db5e2db) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite from 7.1.8 to 7.1.9 across development tools and plugins.

  This patch update fixes bugs and improves stability in the vite dependency.

## 1.1.4

### Patch Changes

- [#3471](https://github.com/equinor/fusion-framework/pull/3471) [`1db21e2`](https://github.com/equinor/fusion-framework/commit/1db21e21410f37bd9a8c1d31ab4f68452578a51e) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add support for custom context path extraction and generation

## 1.1.3

### Patch Changes

- [#3446](https://github.com/equinor/fusion-framework/pull/3446) [`706c8a3`](https://github.com/equinor/fusion-framework/commit/706c8a3eebd7a4cb86cf457f50252a4a61520c15) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated @equinor/fusion-wc-person from 3.2.0 to 3.2.1.

## 1.1.2

### Patch Changes

- [#3432](https://github.com/equinor/fusion-framework/pull/3432) [`528d72c`](https://github.com/equinor/fusion-framework/commit/528d72c04066f93fca1fa6469f33ec8d5383dcdc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated vite from 7.1.5 to 7.1.7, including bug fixes for HMR, build system, and glob imports.

## 1.1.1

### Patch Changes

- [#3442](https://github.com/equinor/fusion-framework/pull/3442) [`3b614f8`](https://github.com/equinor/fusion-framework/commit/3b614f87138f5a52f8ccc50ca8c6598ef3db37d6) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update biome to latest version

## 1.1.0

### Minor Changes

- [#3349](https://github.com/equinor/fusion-framework/pull/3349) [`c511123`](https://github.com/equinor/fusion-framework/commit/c511123c835e24e9ddefcc4c47c2455f5df12087) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vite from 6.x to 7.1.5

  Major version update of Vite build tool across all packages. This update includes:
  - Enhanced build performance and caching
  - Better error reporting with code frames
  - Improved TypeScript integration
  - Updated plugin ecosystem compatibility
  - New development server features

  ### Links
  - [Vite 7.1.5 Release Notes](https://github.com/vitejs/vite/releases/tag/v7.1.5)
  - [Vite 7.x Migration Guide](https://vitejs.dev/guide/migration)

### Patch Changes

- [#3365](https://github.com/equinor/fusion-framework/pull/3365) [`6eeef2f`](https://github.com/equinor/fusion-framework/commit/6eeef2f2033dfacf7c972295c8c2cc2d4cd83976) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated @equinor/eds-tokens from 0.9.2 to 0.10.0
  - Added support for CSS custom properties via variables-static.css and variables-dynamic.css
  - Improved design token integration for better CSS compatibility
  - Updated dependencies and internal tooling (pnpm v10, node v22)

  This is a minor version update with new features and no breaking changes.

- [#3400](https://github.com/equinor/fusion-framework/pull/3400) [`aed6c53`](https://github.com/equinor/fusion-framework/commit/aed6c5385df496a86d06dc0af9dacafc255ea605) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @equinor/eds-core-react from 0.45.1 to 0.49.0

  ### New Features
  - ✨ Always show "add new option" in Autocomplete when onAddNewOption is provided
  - ✨ Tabs call onChange with provided value if present
  - ✨ Add disabled prop to Tooltip
  - ✨ Autocomplete allow option-label prop to be used without type of object
  - ✨ Add support for adding new options in Autocomplete

  ### Bug Fixes
  - 🐛 Autocomplete - Don't call onOptionsChange when clicking "Add new"
  - 🐛 Table - Fix Firefox table header wrapping issue
  - 🐛 Tabs documentation type mismatch - update onChange parameter from number to number | string
  - 🐛 DatePicker Disable back button in year range based on year, not month
  - 🐛 Tabs now allow 'null' value as child element 'Tabs.List' and 'Tabs.Panel'
  - 🐛 Autocomplete prevent onAddNewOption from being called twice in Strict Mode
  - 🐛 Table export table row with pascal case
  - 🐛 Autocomplete: Improvements to placeholder text
  - 🐛 Menu: Ensure onClose is called when a MenuItem without onClick is clicked

  ### Links
  - [GitHub releases](https://github.com/equinor/design-system/releases/tag/eds-core-react%400.49.0)
  - [npm changelog](https://www.npmjs.com/package/@equinor/eds-core-react?activeTab=versions)

- [#3366](https://github.com/equinor/fusion-framework/pull/3366) [`daa362e`](https://github.com/equinor/fusion-framework/commit/daa362e7d92ad362e46d666c434d0f09687abad5) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update @equinor/eds-core-react from 0.48.0 to 0.49.0

  ### Changes
  - Updated @equinor/eds-core-react dependency to latest version across all packages
  - Fixed peerDependencies version mismatch in bookmark package
  - Includes bug fixes for Autocomplete and Table components
  - Adds new Autocomplete features for "add new option" functionality

  ### Affected Packages
  - packages/dev-portal
  - packages/react/components/bookmark
  - cookbooks/app-react-feature-flag
  - cookbooks/app-react-people

  ### Links
  - [GitHub releases](https://github.com/equinor/design-system/releases)
  - [Full Changelog](https://github.com/equinor/design-system/compare/eds-core-react@0.48.0...eds-core-react@0.49.0)

## 1.0.3

### Patch Changes

- [#3381](https://github.com/equinor/fusion-framework/pull/3381) [`bae9c95`](https://github.com/equinor/fusion-framework/commit/bae9c9554f335d0384b864436874bded47d00ed8) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update rollup from 4.49.0 to 4.50.2
  - Updated rollup dependency via vite transitive dependency
  - Includes bug fixes for tree-shaking array destructuring patterns
  - Performance improvements and platform support updates
  - No breaking changes - backward compatible update

## 1.0.2

### Patch Changes

- [#3332](https://github.com/equinor/fusion-framework/pull/3332) [`8c88574`](https://github.com/equinor/fusion-framework/commit/8c885745ee345cd7ef219b2cc469fd19c8687467) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump dotenv from 16.6.1 to 17.2.2

## 1.0.1

### Patch Changes

- [#3298](https://github.com/equinor/fusion-framework/pull/3298) [`6480bf1`](https://github.com/equinor/fusion-framework/commit/6480bf197db9428fed80299c235f0608db0ca6a3) Thanks [@dependabot](https://github.com/apps/dependabot)! - bump @equinor/eds-core-react from 0.43.0 to 0.48.0

- [#3306](https://github.com/equinor/fusion-framework/pull/3306) [`113a9ac`](https://github.com/equinor/fusion-framework/commit/113a9ac9b11f4cdb09dad22cbea010a3f5097343) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @vitejs/plugin-react from 4.7.0 to 5.0.2.

## 1.0.0

### Major Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - This release introduces a new package, `@equinor/fusion-framework-dev-portal`, as part of a refactor of the `@equinor/fusion-framework-cli`.
  The refactor moves specific functionality and code related to the development portal into its own dedicated package to improve modularity and maintainability.

  **Features**
  - Development portal for the Fusion framework
  - Support for MSAL authentication
  - Integration with service discovery
  - Environment variable configuration

  This package is a small part of the refactoring of the `@equinor/fusion-framework-cli` and while it can be used standalone, it is recommended to use the `@equinor/fusion-framework-dev-server` package for a more complete development experience.

  **Read More**

  For more detailed information, usage examples, and advanced configuration, please refer to the [GitHub README](https://github.com/equinor/fusion-framework/tree/main/packages/dev-portal/README.md) for this package.

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - update Vite to 6.3.5

## 1.0.0-next.3

### Patch Changes

- [#3137](https://github.com/equinor/fusion-framework/pull/3137) [`7c58c78`](https://github.com/equinor/fusion-framework/commit/7c58c7868c66b1fc0f720b4ed13d39e0fe505461) Thanks [@odinr](https://github.com/odinr)! - updates from main

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`db34d90`](https://github.com/equinor/fusion-framework/commit/db34d9003d64e4c7cb46cf0c95f0c7a0e7587128) Thanks [@odinr](https://github.com/odinr)! - merge with main

## 1.0.0-next.2

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`ba060b7`](https://github.com/equinor/fusion-framework/commit/ba060b7a5fcc4f84891cb416b4d2f7fde231a368) Thanks [@odinr](https://github.com/odinr)! - migrate build system from Rollup to Vite

## 1.0.0-next.1

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`84c16d7`](https://github.com/equinor/fusion-framework/commit/84c16d74c3235f809ce4c3e75868be12010ed695) Thanks [@odinr](https://github.com/odinr)! - Add `prepack` script to `dev-portal` and `dev-server` packages
  - Added a `prepack` script to `@equinor/fusion-framework-dev-portal` and `@equinor/fusion-framework-dev-server` to ensure the build runs before packaging.
  - This helps guarantee that the latest build artifacts are included when publishing these packages.

## 1.0.0-next.0

### Major Changes

- [#3074](https://github.com/equinor/fusion-framework/pull/3074) [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13) Thanks [@odinr](https://github.com/odinr)! - This release introduces a new package, `@equinor/fusion-framework-dev-portal`, as part of a refactor of the `@equinor/fusion-framework-cli`.
  The refactor moves specific functionality and code related to the development portal into its own dedicated package to improve modularity and maintainability.

  Additionally, this update includes improved documentation and examples for better user guidance.

  This package is a small part of the refactoring of the `@equinor/fusion-framework-cli` and is not intended for direct use in production.
  The main purpose of this package is to provide a development portal for the Fusion framework, allowing developers to easily set up and test their applications in a local environment.

  Even though this package can be used as standalone, it is recommended to use the `@equinor/fusion-framework-dev-server` package for a more complete development experience.

### Patch Changes

- [#3074](https://github.com/equinor/fusion-framework/pull/3074) [`6b034e5`](https://github.com/equinor/fusion-framework/commit/6b034e5459094cea0c0f2490335eef3092390a13) Thanks [@odinr](https://github.com/odinr)! - update Vite to 6.3.5
