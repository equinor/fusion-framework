# `@equinor/fusion-framework-module-navigation`

`@equinor/fusion-framework-module-navigation` provides a framework navigation provider with observable history state and basename localization. Use it when a Fusion host needs a shared navigation history. For new React applications, prefer `@equinor/fusion-framework-react-router` for route definition and rendering.

## Navigation data flow

```mermaid
flowchart LR
  A["Application path"] --> B["NavigationProvider"]
  B --> C["Remove basename"]
  C --> D["state$ and path"]
  B --> E["History implementation"]
  E --> F["Browser URL or memory state"]
  F --> B
```

The public provider presents localized paths, while the history implementation works with the full location including the basename.

## Install

```sh
pnpm add @equinor/fusion-framework-module-navigation
```

## Enable navigation

```ts
import { enableNavigation } from '@equinor/fusion-framework-module-navigation';

enableNavigation(configurator, '/apps/my-app');
```

Use the callback form to supply a history implementation:

```ts
import {
  createHistory,
  enableNavigation,
} from '@equinor/fusion-framework-module-navigation';

enableNavigation(configurator, {
  configure: (builder) => {
    builder.setBasename('/apps/my-app');
    builder.setHistory(createHistory('memory'));
  },
});
```

> [!TIP]
> **For newcomers:** Configure the app's basename once. Call `navigation.push('/reports')` with app-relative paths; the provider adds the basename to browser URLs.

## Navigate and observe

```ts
const navigation = modules.navigation;

navigation.push('/reports');
console.log(navigation.path.pathname); // '/reports'

const subscription = navigation.state$.subscribe(({ action, location }) => {
  console.log(action, location.pathname);
});

// Release the subscription when its owner is finished.
subscription.unsubscribe();
```

`state$` emits navigation updates, and `path` returns the current localized path. Use `createHref()` when a link needs the basename-prefixed URL. `createRouter(routes)` remains available for legacy integrations but is deprecated in favor of `@equinor/fusion-framework-react-router`.

## History choices

| `createHistory` argument | Behavior | Typical use |
|---|---|---|
| `'browser'` | Pathname history | Browser-hosted app |
| `'hash'` | Hash-fragment history | Hosting without path fallback configuration |
| `'memory'` | In-memory history | Tests, widgets, or server rendering |

If no history is configured, the module chooses browser history when `window` exists and memory history otherwise.

`NavigationProvider` dispatches `NavigateEvent` before navigation and `NavigatedEvent` after it when the event module is available. The provider can also connect to host telemetry after initialization; routing does not wait for telemetry during startup.
Use `createHref(to?)` to build a basename-prefixed link string and `createURL(to?)` when a `URL` object is needed.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-navigation` | `enableNavigation`, `createHistory`, `NavigationProvider`, `NavigationConfigurator`, `NavigationModule`, `NavigateEvent`, `NavigatedEvent`, `Path`, `To`, `Location`, `History` | Module setup and provider API |
| `@equinor/fusion-framework-module-navigation/lib` | `BaseHistory`, `BrowserHistory`, `MemoryHistory`, `ProxyHistory`, history stacks, `Action`, `NavigationUpdate`, and history types | Low-level history implementations |
| `@equinor/fusion-framework-module-navigation/utils` | `pathToString`, `pathToUrl`, `resolvePath`, `resolveWindowLocation`, `resolveHashLocation` | Path and browser-location utilities |

> [!NOTE]
> **For experts:** The provider owns its configured history wrapper and subscriptions. Browser history is selected when a DOM is available; server-side initialization falls back to memory history.

## FAQ

### Should paths include the basename?

No. Pass app-relative paths such as `/reports`; `NavigationProvider` applies the configured basename to the underlying history.

### Which history should be used in tests or SSR?

Use `createHistory('memory')`. It does not read or update the browser URL.

### How do I guard unsaved changes?

Use the configured `history` blocker API and release the blocker when the guarded flow ends. See the lifecycle guide for cancellation and retry details.

### Who disposes the history?

The navigation module disposes its owned history and subscriptions when its framework module set is disposed. Unsubscribe consumer-owned `state$` subscriptions when their components or services are torn down.

### Which subpath should I mock?

There is no `/mock` export. Provide a `History` implementation or use memory history; use the `/lib` entry point only when tests need its lower-level history types.

## Further reading

- [Navigation lifecycle and blockers](./docs/lifecycle.md)
- [React Router integration cookbook](https://github.com/equinor/fusion-framework/tree/main/cookbooks/app-react-router)
- [`@equinor/fusion-framework-react-router`](../../react/router/README.md)
