# @equinor/fusion-framework-react-router

`@equinor/fusion-framework-react-router` integrates React Router v8 client Data Mode with Fusion Framework
navigation. Its `Router` reads `history` and `basename` from the configured navigation module and
provides Fusion module/context data to route loaders, actions, and components. Use it in a Fusion
host; it does not replace enabling the navigation module.

```mermaid
flowchart TD
    Config["Fusion configurator"] --> Navigation["enableNavigation"]
    Navigation --> Router["Router with routes"]
    Router --> Loader["Route loader or action"]
    Loader --> Fusion["fusion.modules and fusion.context"]
    Router --> Page["Route component and error UI"]
```

## Install and configure

```sh
pnpm add @equinor/fusion-framework-react-router
```

React and React DOM `^19.2.7` are required peers. Use Node.js 22.22.0 or later and an
ESM-compatible build and test setup. Enable `@equinor/fusion-framework-module-navigation`
in the host configurator before rendering `<Router>`.
Without it, the router cannot obtain the host's `history` and `basename`.

> [!TIP]
> **For newcomers:** Read [Getting started](./docs/getting-started.md) for a complete navigation,
> Vite, route, and host setup.

## Define and mount routes

The route DSL is available from `/routes`. The Vite plugin transforms its file references into
React Router data routes; a plain `RouteObject[]` can instead be passed directly.

```ts
// routes.ts
import { index, layout, route } from '@equinor/fusion-framework-react-router/routes';

export default layout('./Layout.tsx', [
  index('./HomePage.tsx'),
  route('products/:id', './ProductPage.tsx'),
]);
```

```tsx
import { Router } from '@equinor/fusion-framework-react-router';
import routes from './routes';

export function AppRouter() {
  return <Router routes={routes} />;
}
```

File-route modules can export `default`, `clientLoader`, `action`, `handle`, `ErrorElement`,
`HydrateFallback`, `shouldRevalidate`, and `middleware`. The Vite plugin ignores other named
exports. Loaders and actions receive the Fusion context; render loading and error UI through route-level React Router
conventions rather than assuming data is already available.

```tsx
import type {
  ErrorElementProps,
  LoaderFunctionArgs,
  RouteComponentProps,
} from '@equinor/fusion-framework-react-router';

export async function clientLoader({ params, fusion }: LoaderFunctionArgs<{ id: string }>) {
  const client = fusion.modules.http.createHttpClient('products');
  return client.json(`/products/${params.id}`);
}

export function HydrateFallback() {
  return <p>Loading product…</p>;
}

export function ErrorElement({ error }: ErrorElementProps) {
  return <p role="alert">
    {error instanceof Error ? error.message : 'Could not load this product.'}
  </p>;
}

export default function ProductPage({ loaderData }: RouteComponentProps<{ name: string }>) {
  return <h1>{loaderData.name}</h1>;
}
```

`HydrateFallback` covers route hydration; use React Router's navigation state for pending
client-side navigations. `ErrorElement` receives route loader/render errors.

If configuring Vite yourself, add `@equinor/fusion-framework-vite-plugin-react-router` and
`reactRouterPlugin()` to the Vite config when using the DSL. Fusion CLI apps enable it automatically.
Without that transform, the DSL's file paths are not executable route components.

## Public entry points

| Import | Purpose |
| --- | --- |
| `@equinor/fusion-framework-react-router` | `Router`, `createMiddleware`, context APIs, route types, and commonly used React Router exports. |
| `@equinor/fusion-framework-react-router/routes` | `layout`, `index`, `route`, `prefix` and route DSL types. |
| `@equinor/fusion-framework-react-router/schema` | `toRouteSchema` and route schema generation. |
| `@equinor/fusion-framework-react-router/context` | `routerContext`, `FusionRouterContextProvider`, and `useRouterContext`. |
| `@equinor/fusion-framework-react-router/interop` | React Router interoperability exports for tests and migrations. |
| `@equinor/fusion-framework-react-router/build` | Node-only `resolveSitemap` for source-only manifest sitemap generation. |
| `@equinor/fusion-framework-react-router/vite-plugin` | Compatibility re-export of the Vite plugin. |

`toRouteSchema` converts `handle.route` metadata in the route tree to a flat schema. Extend
`RouterContext` through TypeScript module augmentation and pass values with the `context` prop when
route loaders or components need host-owned dependencies.

```ts
import { toRouteSchema } from '@equinor/fusion-framework-react-router/schema';

const routeSchema = await toRouteSchema(routes);
```

For app packaging without executing route modules, use the CLI's
[static manifest sitemap](./docs/route-sitemap.md) instead.

## Architecture and tradeoffs

The package centralizes Fusion navigation and typed route context while preserving React Router's
data-router model. The host owns navigation module configuration, Vite owns file-route transformation,
and route modules own data loading and route error presentation. Import React Router hooks such as
`useNavigate` from this package to stay on the same React Router dependency.

> [!NOTE]
> **For experts:** File paths in `layout`, `index`, `route`, and `prefix` are resolved relative to
> the calling file. Use `prefix` for URL grouping without an extra layout component.

## FAQ

### Why does `<Router>` fail when navigation is installed?

Installing the module is not enough; the host must call `enableNavigation` in its configurator.

### How should a route show loading and error states?

Use the React Router loader and error-element mechanisms. The route component receives `loaderData`
after its loader resolves; errors should be rendered by the route's error UI.

### Do I need the Vite plugin?

Only when using the file-route DSL. A hand-written `RouteObject[]` does not need the DSL transform.

### Can I use `MemoryRouter` during migration or tests?

Use the `/interop` entry point for supported interoperability cases. See
[Interop](./docs/interop.md).

## Further reading

- [Getting started](./docs/getting-started.md)
- [Route module exports, context, and schema generation](./docs/route-contract.md)
- [React Router v7 to v8 migration](./docs/migration.md)
- [Typed client middleware](./docs/middleware.md)
- [Role-gated routes with `requireRoles`](./docs/require-roles.md)
- [Static manifest sitemaps and `routes.json`](./docs/route-sitemap.md)
- [Interop entry point](./docs/interop.md)
- [React Router cookbook](../../../cookbooks/app-react-router/README.md)
