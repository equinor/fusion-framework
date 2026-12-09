# @equinor/fusion-framework-react

`@equinor/fusion-framework-react` provides the React bootstrap and context APIs for a Fusion
Framework instance. Use it to initialize a framework in a portal or host, then use its providers and
hooks to read the framework and its modules. App-level UI belongs in
`@equinor/fusion-framework-react-app`; individual module integrations are available from the
`@equinor/fusion-framework-react-module-*` packages.

```mermaid
flowchart TD
    Host["Portal or host component"] --> Bootstrap["Framework or createFrameworkProvider"]
    Bootstrap --> Providers["FrameworkProvider and ModuleProvider"]
    Providers --> Hook["useFramework or useFrameworkModule"]
    Hook --> Modules["Configured Fusion modules"]
    Modules --> UI["Descendant React components"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react
```

Peer dependencies are React and React DOM 18 or 19, `@types/react` 18 or 19, the feature-flag
module, and `@equinor/fusion-framework-react-module-signalr`.

## Initialize a framework

`Framework` initializes the Fusion instance and provides its framework and module contexts. Its
`configure` and `fallback` props are required; the fallback is shown while the lazy initialization
suspends. Put an error boundary around the host tree to handle initialization failures.

```tsx
import { Framework } from '@equinor/fusion-framework-react';

export function PortalRoot() {
  return (
    <Framework configure={() => undefined} fallback={<p>Initializing Fusion…</p>}>
      <Portal />
    </Framework>
  );
}
```

Use `createFrameworkProvider` when you need to place the lazy provider inside your own
`<Suspense>` boundary. Create and memoize the returned provider outside repeated render work; it must
be rendered beneath `<Suspense>`.

> [!TIP]
> **For newcomers:** Start with `<Framework>` and `useFrameworkModule`. Add module-specific React
> packages only for the features the host actually uses.

## Load app manifests with explicit states

The `/app` entry point's `useApps` hook reports `apps`, `isLoading`, and `error`. Render loading and
error states before consuming its asynchronously loaded data.

```tsx
import { useApps } from '@equinor/fusion-framework-react/app';

export function AppCatalog() {
  const { apps, isLoading, error } = useApps({ filterByCurrentUser: true });
  if (isLoading) return <p>Loading applications…</p>;
  if (error) return <p role="alert">Could not load applications.</p>;
  return <p>{apps?.length ?? 0} applications available.</p>;
}
```

`useFramework` reads the `Fusion` instance from `FrameworkProvider`, with the documented
`window.Fusion` fallback. `useFrameworkModule<T>(name)` retrieves a registered module by key; the
module may be `undefined` if it is not configured.

## Public exports

| Entry point | Key exports |
| --- | --- |
| `@equinor/fusion-framework-react` | `Framework`, `FrameworkProvider`, `createFrameworkProvider`, `useFramework`, `useFrameworkModule`, `Fusion`, `FusionConfigurator`. |
| `@equinor/fusion-framework-react/app` | App hooks including `useApps`, `useCurrentApp`, `useCurrentAppModule`, `useCurrentAppModules`, and `useAppProvider`. |
| `@equinor/fusion-framework-react/context` | Context hooks and exports from `@equinor/fusion-framework-react-module-context`. |
| `@equinor/fusion-framework-react/feature-flag` | `useFeature`, `useFeatures`, `useCurrentAppFeatures`, `useFrameworkFeature`, `useFrameworkFeatures`, and feature-flag types. |
| `@equinor/fusion-framework-react/hooks` | `useCurrentUser` and `useHttpClient`. |
| `@equinor/fusion-framework-react/http` | `useFrameworkHttpClient` and exports from the React HTTP module package. |
| `@equinor/fusion-framework-react/signalr` | `useSignalR`. |

## Architecture and lifecycle

The framework package owns framework-level bootstrap and access. It does not replace the app host:
use `@equinor/fusion-framework-react-app` for a React application rendered by Fusion, and module
packages for module-specific configuration or React behavior. Framework initialization is lazy;
Suspense handles pending initialization, while an error boundary handles rejected initialization.
Provider identity should remain stable to avoid reinitializing the framework subtree.

> [!NOTE]
> **For experts:** `useFrameworkModule<T>('key')` narrows the module type but does not register it.
> Configure modules before descendants consume them.

## FAQ

### Is the framework already available during the first render?

Not necessarily. `Framework` uses a lazy provider and Suspense; render a fallback while initialization
is pending.

### Where do initialization errors go?

They are not loading fallbacks. Place a React error boundary around the host to render an error state.

### What if `useFrameworkModule` returns `undefined`?

The requested module key is not available on the current framework instance. Register it in the
configurator before using the hook.

### Should I initialize the framework inside every page?

No. Initialize once at the host boundary and share the provider with descendants.

## Further reading

- [Framework provider lifecycle and boundaries](./docs/provider-lifecycle.md)
- [React app host package](../app/README.md)
