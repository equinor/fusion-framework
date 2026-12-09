# @equinor/fusion-framework-react-app

`@equinor/fusion-framework-react-app` is the React host integration for Fusion applications. It
configures app modules, mounts a React component with the Fusion and app module contexts, and exposes
app-scoped hooks through subpath entry points. Use it for an application loaded by a Fusion host;
portals and framework hosts bootstrap with `@equinor/fusion-framework-react`, while lower-level
module bindings live in `@equinor/fusion-framework-react-module-*`.

```mermaid
flowchart TD
    Host["Fusion host supplies Fusion instance and app environment"] --> Render["renderApp"]
    Render --> Configure["configure app modules"]
    Configure --> Make["makeComponent initializes modules"]
    Make --> Providers["FrameworkProvider and app ModuleProvider"]
    Providers --> Hooks["App-scoped React hooks"]
    Hooks --> UI["Application component tree"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-app
```

The package supports React and React DOM 18 or 19 and declares peer dependencies for the Fusion
modules and React integrations used by its optional entry points. Install and configure the modules
your application actually uses.

## Bootstrap an application

`renderApp` creates the mount function expected by the Fusion app host. Its optional configuration
callback receives the app configurator; the rendered application is provided with the framework and
initialized app modules.

```tsx
// App.tsx
import { renderApp } from '@equinor/fusion-framework-react-app';

function App() {
  return <h1>My Fusion application</h1>;
}

export const render = renderApp(App);
export default render;
```

Use `useAppModule` to access one initialized module and `useAppModules` to access the module map.
Application configuration and module availability are owned by the host/app bootstrap; a React hook
does not register a module.

> [!TIP]
> **For newcomers:** Start with `renderApp`, then add only the module configuration and app subpaths
> needed by the feature. For asynchronous hooks, render explicit loading and error states.

## Handle asynchronous app environment

`useAppEnvironmentVariables` returns observable state with `value`, `complete`, and `error`. Render
the loading and error states before using environment data.

```tsx
import { useAppEnvironmentVariables } from '@equinor/fusion-framework-react-app';

export function EnvironmentSummary() {
  const environment = useAppEnvironmentVariables();
  if (!environment.complete) return <p>Loading application configuration…</p>;
  if (environment.error) return <p role="alert">Could not load application configuration.</p>;
  return <pre>{JSON.stringify(environment.value, null, 2)}</pre>;
}
```

## Public exports and subpaths

The paths below match the package's public `exports` map.

| Import path | Main exports |
| --- | --- |
| `@equinor/fusion-framework-react-app` | `renderApp`, `renderComponent`, `makeComponent`, `useAppModule`, `useAppModules`, `useAppEnvironmentVariables`, `AppManifest`, app types. |
| `/analytics` | `useTrackFeature`. |
| `/apploader` | `Apploader`, `ApploaderProps`, `useApploader`. |
| `/bookmark` | `enableBookmark`, `useCurrentBookmark`, `useBookmark`, bookmark types. |
| `/context` | Context hooks and module exports, `useContextProvider`, `useFrameworkCurrentContext`. |
| `/feature-flag` | `enableFeatureFlag`, `useFeature`. |
| `/framework` | Framework-level hooks, including `useFramework`, `useCurrentUser`, `useFrameworkHttpClient`. |
| `/help-center` | `useHelpCenter`, `HelpCenterOpenEventDetail`. |
| `/http` and `/http/selectors` | HTTP hook and response selector utilities. |
| `/msal` | `useCurrentAccount`, `useAccessToken`, `useToken`. |
| `/navigation` | `useNavigationModule`, `useRouter`. |
| `/roles` | `useAccessRole`, `useHasAccessRole`, and the optional `requireRoles` route guard. |
| `/routing` | React Router v8 integration, `createMiddleware`, and route schema types. |
| `/settings` | `useAppSetting`, `useAppSettings`, `AppSettings`. |
| `/state` | `enableAppState`, `useAppState`, `useStateSyncEvents`. |
| `/ag-grid`, `/ag-grid/community`, `/ag-grid/enterprise`, `/ag-grid/theme`, `/ag-grid/testing` | App-facing AG Grid exports, types, theme, and testing utilities. |

`createComponent` and `createLegacyApp` remain exported for compatibility but are deprecated. Testing
helpers such as `renderAppComponent`, `renderAppHook`, and `testApp` are in
`@equinor/fusion-framework-vitest-plugin-react-app`, not in this package.

## Choose the right layer

- **React app host:** use this package to mount app UI and read app-scoped modules.
- **Portal or framework host:** use `@equinor/fusion-framework-react` to initialize and provide the
  framework.
- **Reusable module UI:** use the relevant `@equinor/fusion-framework-react-module-*` package when
  explicit module-scope access is appropriate.
- **Shared domain behavior:** use `@equinor/fusion-framework-module-*` for module configuration and
  non-React behavior.

Deep state and Roles V2 guidance is split into [state management](./docs/state-management.md) and
[Roles V2 hooks](./docs/roles.md). Other feature-specific references are in `./docs/`.
The app's `/routing` path re-exports the router integration; use the standalone router package
directly when configuring a portal or host rather than an application.

> [!NOTE]
> **For experts:** `makeComponent` initializes app modules lazily and provides both framework and
> app module contexts. Keep module configuration at the host boundary; do not treat a hook's type
> parameter as registration.

## FAQ

### Does this package initialize the Fusion framework?

No. The host supplies the Fusion instance and app environment. Use `@equinor/fusion-framework-react`
to bootstrap a framework-level host.

### Where do loading and errors for app configuration appear?

`useAppEnvironmentVariables` exposes `complete` and `error`. Module initialization failures are
reported through the app render lifecycle; hosts should provide a suitable error boundary/reporting
path.

### How do I add an app-level module?

Configure it through the app configurator passed to `renderApp` (or `makeComponent`) and install the
corresponding module package.

### Are test render helpers exported here?

No. Use `@equinor/fusion-framework-vitest-plugin-react-app` for app-scoped test helpers.

### Should new code use `createComponent`?

Prefer `renderApp` or `makeComponent`; `createComponent` and `createLegacyApp` are deprecated.

## Further reading

- [Root entry point and app rendering](./docs/app.md)
- [State management and `useAppState`](./docs/state-management.md)
- [Roles V2 app hooks](./docs/roles.md)
- [HTTP](./docs/http.md) · [MSAL](./docs/msal.md) · [Context](./docs/context.md)
- [Routing](./docs/routing.md) · [Bookmarks](./docs/bookmark.md) · [Settings](./docs/settings.md)
- [Feature flags](./docs/feature-flag.md) · [Analytics](./docs/analytics.md)
