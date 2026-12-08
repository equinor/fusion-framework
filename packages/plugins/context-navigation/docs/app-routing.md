# App Context URL Routing

The context-navigation plugin is a portal concern. App developers declare how context appears in the app URL through `build.options.contextRouting` or context path hooks; the portal reads the manifest and applies the matching adapter.

> [!TIP]
> **For newcomers:** Declare the app's URL strategy in its manifest; the portal owns installing the context-navigation plugin and applying that strategy.

## Declare a routing strategy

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
| `'path'` or omitted | `/apps/{appKey}/{contextId}/sub-route` | Default when app routes can include a context segment. |
| `'query'` | `/apps/{appKey}/route?$contextId={id}` | Nested app routes that conflict with a context segment. |

When no strategy is declared, the path adapter is selected. App-defined context path hooks take priority over the default path adapter. An explicit `contextRouting: 'query'` selects the query adapter even when custom path hooks exist.

## Custom URL shapes

For a route such as `/route-a/{contextId}`, register context path extractor and generator hooks in the app's context configuration:

```ts
builder.setContextPathExtractor((pathname) => {
  const segments = pathname.split('/').filter(Boolean);
  return segments[1];
});

builder.setContextPathGenerator((context, pathname) => {
  const route = pathname.split('/').filter(Boolean)[0] ?? '';
  return `/${route}/${context.id}`;
});
```

The app's URL shape is authoritative for the URL guard:

- If extraction finds no context (for example `/categories`), the route remains context-free.
- If extraction finds a context different from the active one, that context is applied, including when no context is active.
- Clearing context on a context-free route keeps the user there; clearing it on a route with context returns to the app root.
- Selecting a context on a context-free route navigates to the path returned by the generator.

The extracted value can be a key or slug rather than a context id, as long as the generator writes the same value for the active context. If navigation changes before an asynchronous lookup completes, the guard cancels the stale lookup so it cannot change context or redirect the user.
