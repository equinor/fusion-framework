# Route modules, Fusion context, and route schemas

The file-route DSL in `@equinor/fusion-framework-react-router` points to route modules. The Vite
plugin resolves their file paths and wires supported React Router exports into data routes.

```mermaid
flowchart TD
    File["Route module exports"] --> Plugin["Vite route transform"]
    Plugin --> Router["Fusion Router data route"]
    Router --> Loader["Loader or action with fusion context"]
    Router --> Error["Hydration fallback and error element"]
    Route["handle.route metadata"] --> Schema["toRouteSchema"]
```

## Supported route module exports

| Export | Purpose |
| --- | --- |
| `default` | Required route component. |
| `clientLoader` | Loads route data before rendering; receives `fusion`. |
| `action` | Handles route mutations and form submissions. |
| `handle` | Route metadata, including optional `handle.route` schema details. |
| `ErrorElement` | Renders route loader or rendering errors. |
| `HydrateFallback` | Renders while route hydration data is pending. |
| `shouldRevalidate` | Controls loader revalidation after navigation or an action. |

Other named exports are ignored by the plugin and can be co-located as utilities. A file route
contains only a file path until the Vite transform runs; without the plugin the DSL's component and
loader fields are not wired.

> [!IMPORTANT]
> Configure the Vite route plugin when using the file-route DSL; otherwise the route component and loader exports are not connected to the router.

## Fusion router context

Every loader, action, and route component receives Fusion modules through `fusion.modules`. Extend
the public `RouterContext` interface through TypeScript module augmentation to type additional
host-owned values passed with the `context` prop:

```ts
declare module '@equinor/fusion-framework-react-router' {
  interface RouterContext {
    queryClient: import('@tanstack/react-query').QueryClient;
  }
}
```

```tsx
<Router routes={routes} context={{ queryClient }} />
```

The host owns the lifetime of those custom dependencies. The router does not create or dispose a
query client supplied through `context`.

> [!NOTE]
> **For experts:** A dependency passed through `RouterContext` is shared with route loaders and components; keep it alive for those consumers and dispose it through the host-owned lifecycle.

## Generate a route schema

`toRouteSchema` reads `handle.route` metadata from the route tree and returns a flat schema that
portals and documentation tools can consume. It does not infer a manifest from arbitrary React
component exports. Use the `/schema` entry point:

```ts
import { toRouteSchema } from '@equinor/fusion-framework-react-router/schema';

const schema = await toRouteSchema(routes);
```

See [Getting started](./getting-started.md) for navigation module setup, route DSL basics, and the
Vite plugin configuration.
