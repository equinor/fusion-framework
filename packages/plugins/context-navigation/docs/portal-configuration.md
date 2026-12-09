# Context Navigation Portal Configuration

`enableContextNavigation` registers the context-to-URL reconciler plugin for a portal. The portal needs the app, context, navigation, and event modules. Apps do not install this plugin themselves.

## Select the reconciliation source

The default `appFirstSource()` makes app switches the primary signal and then follows context changes within the active app. Use `contextFirstSource()` when selecting a context should navigate regardless of the active app.

```ts
import { enableContextNavigation } from '@equinor/fusion-framework-plugin-context-navigation';
import { contextFirstSource } from '@equinor/fusion-framework-plugin-context-navigation/sources';

enableContextNavigation(configurator, (builder) => {
  builder.setSourceFactory(contextFirstSource());
  builder.setNullContextUrl('/');
});
```

## Built-in adapters

When no adapters are registered, the plugin evaluates the built-in adapters in order: custom hooks, query strategy, then path fallback. The first adapter that can handle the current app/URL is selected.

| Adapter | Selection |
|---|---|
| Custom | The app supplies context path hooks and does not explicitly request query routing. |
| Query | The manifest declares `contextRouting: 'query'`. |
| Path | Fallback for `'path'`, `null`, or omitted routing strategy. |

## Configurator methods

| Method | Default | Purpose |
|---|---|---|
| `registerAdapter(adapter)` | Built-in adapter set | Register an adapter or factory. Registering any adapter disables all built-in defaults; register the full set you need. |
| `setPortalName(name)` | `'Portal'` | Name in debug output. |
| `setOrigin(origin)` | Browser origin, otherwise `http://localhost` | Origin for absolute URL construction. |
| `setUrlGuard(enabled)` | `true` | Reconcile external navigation that drops context. |
| `setDebug(enabled)` | `false` | Enable verbose debug output. |
| `setNullContextUrl(urlOrFn)` | unset | URL used when context is cleared. |
| `setNavigationOptions(options)` | `{ replace: true }` | Options passed to `navigation.navigate`; `{ replace: false }` creates history entries. |
| `setOnTransition(fn)` | unset | Side effect after successful navigation. |
| `setSourceFactory(factory)` | `appFirstSource()` | Source that drives the reconciler. |
| `setRequireValidContext(enabled)` | `false` | Validate context before navigation; invalid context skips navigation. |

## Custom adapters

The `/adapters` subpath exports `ContextNavigationAdapter` and the built-in factories `createPathAdapter`, `createQueryAdapter`, and `createCustomAdapter`. An adapter implements `id`, `canHandle(ctx)`, `encode({ context, currentURL })`, and `decode(url)`. `encode` returns a target `URL` or `null`; `decode` returns a context id or `null`.

Adapters must be pure: they compute URLs but do not navigate. Registering one custom adapter disables the entire built-in adapter set.

> [!WARNING]
> Registering any custom adapter replaces all built-in adapters. Register every adapter the portal needs, or URLs that rely on the omitted defaults will have no matching handler.

## Events

The plugin dispatches events through the Framework event module:

| Event | When | Cancelable |
|---|---|---|
| `onContextNavigationNavigate` | Before navigation, after adapter resolution and URL computation. | Yes |
| `onContextNavigationNavigated` | After navigation completes. | No |
| `onContextNavigationAdapterResolved` | An adapter is selected for an app. | No |
| `onContextNavigationSkipped` | Reconciliation decides not to navigate. | No |

Skip reasons include `url-matches`, `no-context`, `no-adapter`, `invalid-app-context`, `encode-returned-null`, and `canceled`. A listener can prevent navigation by calling `preventDefault()` on `onContextNavigationNavigate`.

## Exports and peers

| Import path | Exports |
|---|---|
| Package root | Plugin, configurator, enable helper, root configuration/event types, and `legacyAppNavigationFix`. |
| `/adapters` | `createPathAdapter`, `createQueryAdapter`, `createCustomAdapter`, and adapter types. |
| `/sources` | `appFirstSource`, `contextFirstSource`, and reconciler types. |
| `/utils` | URL parsing, construction, context extraction, and route-tail utilities. |

Peer modules are `@equinor/fusion-framework-module`, `@equinor/fusion-framework-module-app`, `@equinor/fusion-framework-module-context`, `@equinor/fusion-framework-module-navigation`, `@equinor/fusion-framework-module-event`, and `rxjs`.
