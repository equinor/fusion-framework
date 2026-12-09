# Getting started with `@equinor/fusion-framework-react-router`

This guide walks through setting up routing in any Fusion Framework React consumer — apps, portals, widgets, or any other Fusion-enabled context.

```mermaid
flowchart TD
    Host["Fusion host"] --> Navigation["Enable navigation module"]
    Navigation --> Routes["Define route tree"]
    Routes --> Plugin["Vite transforms file-route DSL"]
    Plugin --> Router["Mount Router"]
    Router --> Pages["Load route components with Fusion context"]
```

## Prerequisites

- React and React DOM `^19.2.7`, Node.js 22.22.0 or later, and ESM-compatible tooling for React Router v8
- A Fusion Framework React consumer (app, portal, widget, etc.) with access to the Fusion module system
- `@equinor/fusion-framework-module-navigation` enabled in your configurator (bundled with the framework)

> [!IMPORTANT]
> Enable the navigation module before mounting `<Router>`; it supplies the `history` and `basename` that connect routes to the host URL.

## Installation

```bash
pnpm add @equinor/fusion-framework-react-router
```

## Step 1 — Enable navigation in your configurator

The router reads `history` and `basename` from the Fusion navigation module. Enable it in your configurator:

```ts
// src/config.ts
import { enableNavigation } from '@equinor/fusion-framework-module-navigation';
import type { IConfigurator } from '@equinor/fusion-framework';

export const configure = (configurator: IConfigurator) => {
  enableNavigation(configurator, {
    configure: (config) => {
      // Set the basename to scope routing to a sub-path.
      // For apps this is typically the app's assigned path segment;
      // for portals it may be '/' or a portal-specific prefix.
      config.setBasename('/');
    },
  });
};

export default configure;
```

> **App consumers** can read `basename` from the app environment:
> ```ts
> import type { IAppConfigurator, AppEnv, Fusion } from '@equinor/fusion-framework-react-app';
> export const configure = (configurator: IAppConfigurator, args: { fusion: Fusion; env: AppEnv }) => {
>   enableNavigation(configurator, { configure: (c) => c.setBasename(args.env.basename) });
> };
> ```

## Step 2 — Define your routes

Use the Fusion route DSL to declare the URL tree. The Vite plugin resolves each referenced page
module at build time; filenames do not define URLs.

```ts
// src/routes.ts
import { layout, index, route, prefix } from '@equinor/fusion-framework-react-router/routes';

export default layout('./Layout.tsx', [
  index('./pages/HomePage.tsx'),
  prefix('products', [
    index('./pages/ProductsPage.tsx'),
    route(':id', './pages/ProductPage.tsx'),
  ]),
]);
```

Alternatively, pass a plain `RouteObject[]` array if you prefer not to use the DSL:

```ts
import type { RouteObject } from '@equinor/fusion-framework-react-router';

const routes: RouteObject[] = [
  { path: '/', Component: HomePage },
  { path: '/products/:id', Component: ProductPage },
];

export default routes;
```

> [!TIP]
> **For newcomers:** A plain `RouteObject[]` is a valid starting point. If you keep a non-DSL registry
> at `src/routes.ts` in a CLI-managed app, set `routes: null` in the manifest to opt out of static
> sitemap extraction without changing runtime routing.

## Step 3 — Mount the Router

```tsx
// src/Router.tsx
import { Router } from '@equinor/fusion-framework-react-router';
import routes from './routes';

export default function AppRouter() {
  return <Router routes={routes} />;
}
```

`<Router>` wires up `history` and `basename` from the navigation module automatically. No manual `createBrowserRouter` or `RouterProvider` setup required.

## Step 4 — Write page components

Page components receive `loaderData`, `actionData`, and `fusion` as props:

```tsx
// src/pages/ProductPage.tsx
import type { LoaderFunctionArgs, RouteComponentProps } from '@equinor/fusion-framework-react-router';

export async function clientLoader({ params, fusion }: LoaderFunctionArgs<{ id: string }>) {
  const client = fusion.modules.http.createHttpClient('products');
  return client.json<{ name: string }>(`/products/${params.id}`);
}

export default function ProductPage({ loaderData }: RouteComponentProps<{ name: string }>) {
  return <h1>{loaderData.name}</h1>;
}
```

## Step 5 — Use navigation hooks

The Fusion router re-exports commonly used React Router hooks and components:

```tsx
import { useNavigate, useParams, useLocation, Link } from '@equinor/fusion-framework-react-router';
```

No direct `react-router` import needed in your app code.

## Step 6 — (Optional) Pass custom context

If you need to share state (e.g. a query client or API class) across all loaders and components, extend `RouterContext` and pass the value to `<Router>`:

```ts
// src/router-context.d.ts
declare module '@equinor/fusion-framework-react-router' {
  interface RouterContext {
    queryClient: import('@tanstack/react-query').QueryClient;
  }
}
```

```tsx
// src/Router.tsx
import { Router } from '@equinor/fusion-framework-react-router';
import { QueryClient } from '@tanstack/react-query';
import routes from './routes';

const queryClient = new QueryClient();

export default function AppRouter() {
  return <Router routes={routes} context={{ queryClient }} />;
}
```

Access it in loaders and components via `fusion.context.queryClient`.

## Step 7 — Enable the Vite plugin

Fusion Framework CLI applications enable the route DSL plugin automatically. If you configure Vite yourself, install `@equinor/fusion-framework-vite-plugin-react-router` as a development dependency. The plugin transforms DSL calls into optimised React Router `RouteObject` code at build time, enabling proper code splitting for lazy routes:

> [!IMPORTANT]
> The file-route DSL depends on this Vite transform. Without it, route modules are not wired into the router.

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { reactRouterPlugin } from '@equinor/fusion-framework-vite-plugin-react-router';

export default defineConfig({
  plugins: [react(), reactRouterPlugin()],
});
```

The legacy `@equinor/fusion-framework-react-router/vite-plugin` entry point remains available as a compatibility re-export.

## Next steps

- [Migration guide](/modules/react/router/migration) — moving from a plain `react-router` setup
- [Interop entry point](/modules/react/router/interop) — `MemoryRouter`, `createMemoryRouter`, and JSX-based routing for testing and mid-migration scenarios
- [Route module contract](./route-contract.md) — supported exports, Fusion context, and schema generation
- [Manifest sitemaps](./route-sitemap.md) — how the CLI reads a registry and includes `routes.json` in an app bundle
- [End-to-end cookbook](/cookbooks/react-app-router) — full working example
