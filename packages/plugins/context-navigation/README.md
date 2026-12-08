# `@equinor/fusion-framework-plugin-context-navigation`

Portal plugin that keeps the active Fusion context and browser URL synchronized. It resolves a URL adapter from the active app's manifest and context module, then reconciles context changes, app switches, and external navigation.

Use this package in a portal host that owns app switching and navigation. Individual apps should declare their URL strategy in the manifest; they should not install this plugin.

```mermaid
flowchart LR
  app["Active app and manifest"] --> source["Reconciler source"]
  context["Active context"] --> source
  source --> adapter["Resolve URL adapter"]
  adapter --> target["Compute target URL"]
  target --> event["Cancelable navigate event"]
  event --> navigation["Navigation module"]
  navigation --> confirmed["Navigated event"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-plugin-context-navigation
```

## Quick start

For a typical app-portal, enable the plugin and use its default `appFirstSource()` and built-in adapters:

```ts
import { enableContextNavigation } from '@equinor/fusion-framework-plugin-context-navigation';

export const configure = (configurator) => {
  enableContextNavigation(configurator, (builder) => {
    builder.setPortalName('app-portal');
  });
};
```

For a context-portal where context selection drives navigation, use `contextFirstSource()` and set the landing URL for clearing context:

```ts
import { enableContextNavigation } from '@equinor/fusion-framework-plugin-context-navigation';
import { contextFirstSource } from '@equinor/fusion-framework-plugin-context-navigation/sources';

enableContextNavigation(configurator, (builder) => {
  builder.setSourceFactory(contextFirstSource());
  builder.setNullContextUrl('/');
});
```

> [!TIP]
> **For newcomers:** Enable the plugin in the portal with `enableContextNavigation`; the default source and adapters handle the common app-portal and path-routing setup.

## Important defaults

| Setting | Default | Effect |
|---|---|---|
| Source factory | `appFirstSource()` | App switches lead; context changes are reconciled inside the active app. |
| Adapter set | Custom, query, then path | First adapter that handles the active app and URL is used. |
| URL guard | Enabled | External navigation that drops context can be reconciled. |
| Navigation options | `{ replace: true }` | URL updates replace history unless configured otherwise. |
| Context validation | Disabled | Set `setRequireValidContext(true)` to skip navigation for invalid context. |

## App routing strategy

Apps declare `contextRouting` in their manifest's `build.options`. Use `'path'` or omit the setting for the default context path segment; use `'query'` when app routes conflict with a path segment. Custom URL layouts use the app context module's path extractor and generator hooks.

| Strategy | Example |
|---|---|
| `'path'` | `/apps/{appKey}/{contextId}/sub-route` |
| `'query'` | `/apps/{appKey}/route?$contextId={id}` |

See [App context URL routing](./docs/app-routing.md) for custom routes and URL-guard behavior.

## Reconciliation behavior

The configured source watches app and context state. For each emission, the plugin resolves the first adapter that can handle the current app, encodes the context into a target URL, and navigates only when that URL differs from the current URL. The `onContextNavigationNavigate` event fires before navigation and can cancel the transition; `onContextNavigationNavigated` confirms a completed transition.

The optional URL guard observes external navigation that may remove context. For app-owned custom routes it treats the URL as the source of truth, so it leaves routes without context unchanged and applies a context found in a route even when there is no active context yet.

## Package exports

| Import path | Exports |
|---|---|
| `@equinor/fusion-framework-plugin-context-navigation` | `enableContextNavigation`, `ContextNavigationConfigurator`, plugin factory, root types, and `legacyAppNavigationFix` |
| `/adapters` | `createPathAdapter`, `createQueryAdapter`, `createCustomAdapter`, adapter types |
| `/sources` | `appFirstSource`, `contextFirstSource`, reconciler types |
| `/utils` | URL parsing, construction, context extraction, and route utilities |

## Portal prerequisites

The plugin depends on the portal's app, context, navigation, and event modules. The context module supplies active context state; the app module provides the current app and its manifest; navigation performs URL changes; the event module exposes cancelable lifecycle events. See [Portal configuration](./docs/portal-configuration.md) for the peer package names and setup details.

> [!NOTE]
> **For experts:** The portal owns reconciliation and navigation. Adapter selection and reconciler source are independent: adapters encode URL shape, while sources determine whether app or context changes lead.

## FAQ

### Should an application enable the plugin?

No. The portal enables it. Apps declare their URL shape in the manifest or context hooks.

### What source factory should a portal use?

`appFirstSource()` is the default for an app-portal. Use `contextFirstSource()` when context changes should drive navigation across the active app.

### Does a custom adapter replace only one built-in adapter?

No. Registering any adapter disables the entire built-in set. Register every adapter the portal needs.

### What happens if a navigation listener rejects an update?

`onContextNavigationNavigate` is cancelable. A listener calling `preventDefault()` prevents navigation and reports the `canceled` skip reason.

### Can the URL guard restore context after every navigation?

It depends on the adapter and route. App-owned custom routes treat the URL as the source of truth; routes without a context remain context-free.

## Further reading

- [Portal configuration, adapters, and events](./docs/portal-configuration.md)
- [App context URL routing](./docs/app-routing.md)
- [Context module](../../modules/context/README.md)
- [App module](../../modules/app/README.md)
