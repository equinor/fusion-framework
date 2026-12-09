# Interop entry point — `@equinor/fusion-framework-react-router/interop`

The `/interop` entry point re-exports a subset of React Router v8 not exposed by the Fusion router
root. These exports are a migration bridge and **will be removed in a future major version**.

> [!WARNING]
> **Do not use these in new code.** The `/interop` exports are a migration bridge and will be removed in a future major version.

```mermaid
flowchart LR
    Legacy["Legacy React Router API"] --> Interop["Router /interop entry point"]
    Interop --> Migration["Incremental migration"]
    Migration --> Main["Fusion router public entry point"]
```

## What is exported

Only a curated selection of `react-router` symbols is exposed here. If you need something that is missing, [open an issue](https://github.com/equinor/fusion/issues) describing your use case.

```ts
import {
  // Test and widget utilities
  MemoryRouter,
  RouterProvider,
  createMemoryRouter,

  // JSX-based route declarations
  Routes,
  Route,
} from '@equinor/fusion-framework-react-router/interop';
```

## When to use each

### `MemoryRouter`

An in-memory router that never touches browser history. Use it to wrap a single component in a unit test or to embed an isolated widget that must not affect the host page URL.

```tsx
import { render } from 'vitest-browser-react';
import { MemoryRouter } from '@equinor/fusion-framework-react-router/interop';
import { MyComponent } from './MyComponent';

await render(
  <MemoryRouter initialEntries={['/items/42']}>
    <MyComponent />
  </MemoryRouter>,
);
```

### `createMemoryRouter` + `RouterProvider`

Use when your component depends on loaders, actions, or nested routes. `createMemoryRouter` builds a full router instance backed by in-memory history; `RouterProvider` mounts it.

```tsx
import { render } from 'vitest-browser-react';
import {
  createMemoryRouter,
  RouterProvider,
} from '@equinor/fusion-framework-react-router/interop';

const router = createMemoryRouter(
  [
    {
      path: '/items/:id',
      Component: MyComponent,
      loader: () => ({ name: 'Item 42' }),
    },
  ],
  { initialEntries: ['/items/42'] },
);

await render(<RouterProvider router={router} />);
```

### `Routes` and `Route`

These are React Router's JSX-based route components. Existing JSX routes do not need to be rewritten
to upgrade to v8.

```tsx
import { Routes, Route } from '@equinor/fusion-framework-react-router/interop';

// Wrap with MemoryRouter or a real router
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/products/:id" element={<ProductPage />} />
</Routes>
```

If you adopt Fusion's data router, pass `RouteObject[]` or use the optional Fusion DSL from `/routes`.

## Why are these deprecated?

These utilities belong to `react-router` and are intentionally not part of the Fusion router's main public API surface. Exposing them here avoids teams adding `react-router` as a separate dependency — which would risk bundling two copies of the router — while they complete their migration to the Fusion patterns.

For upstream APIs, use a compatible direct dependency on `react-router`. Do not rely on the Fusion
router's transitive dependency for direct imports. See the [v7 to v8 migration checklist](./migration.md).
