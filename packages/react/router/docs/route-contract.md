# Route modules, Fusion context, and route schemas

The file-route DSL in `@equinor/fusion-framework-react-router` points to route modules. The Vite
plugin resolves their file paths and wires supported React Router exports into data routes.

```mermaid
flowchart TD
    File["Route module exports"] --> Plugin["Vite route transform"]
    Plugin --> Router["Fusion Router data route"]
    Router --> Loader["Loader or action with fusion context"]
    Router --> Error["Hydration fallback and error element"]
    Router --> Middleware["Client middleware before loaders and actions"]
    Route["handle.route metadata"] --> Schema["CLI static sitemap"]
```

## Supported route module exports

| Export | Purpose |
| --- | --- |
| `default` | Route component, when the module renders UI. |
| `clientLoader` | Loads route data before rendering; receives `fusion`. |
| `action` | Handles route mutations and form submissions. |
| `handle` | Route metadata, including optional `handle.route` schema details. |
| `ErrorElement` | Renders route loader or rendering errors. |
| `HydrateFallback` | Renders while route hydration data is pending. |
| `shouldRevalidate` | Controls loader revalidation after navigation or an action. |
| `middleware` | Typed client middleware for the matched route. See [execution and cancellation](./middleware.md). |

Named exports can be declared inline, aliased, or explicitly re-exported. Other names are ignored.
Use `action`, not `clientAction`, and `middleware`, not `clientMiddleware`. A file route
contains only a file path until the Vite transform runs; without the plugin the DSL's component and
loader fields are not wired.

> [!IMPORTANT]
> Configure the Vite route plugin when using the file-route DSL; otherwise the route component and loader exports are not connected to the router.

## Fusion router context

Loaders, actions, route components, and typed middleware receive Fusion modules through
`fusion.modules`. Extend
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

`toRouteSchema` reads `handle.route` metadata from a route tree and can import referenced page
modules. Use the `/schema` entry point when that is acceptable:

```ts
import { toRouteSchema } from '@equinor/fusion-framework-react-router/schema';

const schema = await toRouteSchema(routes);
```

For packaging, the CLI uses a separate [static sitemap resolver](./route-sitemap.md). It does not
execute registry or page code, and validates the sitemap before including it as `routes.json`.

See [Getting started](./getting-started.md) for navigation module setup, route DSL basics, and the
Vite plugin configuration.
