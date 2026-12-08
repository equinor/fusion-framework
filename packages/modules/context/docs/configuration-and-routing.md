# Context Module Configuration and URL Routing

Configure context with `enableContext` and `ContextModuleConfigurator`. The default context client uses the services module; the event and navigation modules are used when present.

## Configure context behavior

```ts
enableContext(configurator, (builder) => {
  builder.setContextType(['ProjectMaster', 'Facility']);
  builder.setContextFilter((items) => items.filter((item) => item.isActive));
  builder.setContextParameterFn(({ search, type }) => ({
    search,
    filter: { type },
  }));
  builder.setValidateContext(function (item) {
    return item !== null && this.validateContext(item);
  });
  builder.setResolveContext(function (item) {
    return this.relatedContexts({ item, filter: { type: ['ProjectMaster'] } });
  });
  builder.connectParentContext(false);
});
```

| Builder method | Purpose |
|---|---|
| `setContextType(types)` | Allowed context type IDs for validation. |
| `setContextFilter(fn)` | Filter query results after retrieval. |
| `setContextParameterFn(fn)` | Map search and type values to service query parameters. |
| `setValidateContext(fn)` | Customize validation; `this` is the provider. |
| `setResolveContext(fn)` | Customize related-context resolution; `this` is the provider. |
| `connectParentContext(bool)` | Enable or disable parent context synchronization. |
| `setContextPathExtractor(fn)` | Extract a context key from the URL path. |
| `setContextPathGenerator(fn)` | Generate a URL path from a context item. |
| `setResolveInitialContext(fn)` | Replace default initial path and parent resolution. |
| `setContextClient(client)` | Supply custom `get`, `query`, and related-context operations. |

## Select context routing

The portal's `@equinor/fusion-framework-plugin-context-navigation` reads `contextRouting` from the app manifest. Most apps do not install or configure that plugin directly.

```jsonc
{
  "build": {
    "options": {
      "contextRouting": "query"
    }
  }
}
```

| Value | URL shape | Use |
|---|---|---|
| `'path'` or omitted | `/apps/{appKey}/{contextId}/sub-route` | Default for apps whose routes can include a context segment. |
| `'query'` | `/apps/{appKey}/route?$contextId={id}` | Apps whose nested paths conflict with a context segment. |

When no strategy is declared, the path adapter is the default. App-defined context path hooks select the custom adapter unless the manifest explicitly requests `'query'`.

## Custom URL shapes

For a route such as `/route-a/{contextId}`, provide both extraction and generation hooks:

```ts
enableContext(configurator, (builder) => {
  builder.setContextType(['ProjectMaster']);
  builder.setContextPathExtractor((path) => {
    const segments = path.split('/').filter(Boolean);
    return segments[1];
  });
  builder.setContextPathGenerator((context, path) => {
    const route = path.split('/').filter(Boolean)[0] ?? '';
    return `/${route}/${context.id}`;
  });
});
```

The portal uses these hooks automatically for custom path routing. The URL is authoritative: a route without an extracted context remains context-free; a route containing a different context applies that context. If navigation changes before an asynchronous lookup finishes, the navigation plugin cancels the stale lookup.

## Context utilities

The `@equinor/fusion-framework-module-context/utils` subpath exports `enableContext`, `resolveInitialContext`, `extractContextIdFromPath`, `resolveContextFromPath`, and `parseContextItem`. Use `resolveInitialContext` for the default initial path/parent fallback; use the path helpers for custom context URL integration.
