# @equinor/fusion-framework-react-router

## 3.0.0-next.2

### Patch Changes

- @equinor/fusion-framework-module-navigation@8.0.2-next.0

## 3.0.0-next.1

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.

## 3.0.0-next.0

### Major Changes

- 841a209: Upgrade to React Router v8 (`react-router` and `@react-router/dev` `^8.4.0`).
  
  **Breaking changes and required actions**
  
  - **React 19.2.7 or later is required.** The `react` and `react-dom` peer dependencies are now `^19.2.7`, and `react-dom` is no longer optional. React 18 is no longer supported by this package; apps on React 18 get a peer dependency warning on install and must upgrade `react` and `react-dom` first.
  - **ESM only, Node.js 22.22.0 or later.** React Router v8 ships ESM only and requires Node.js 22.22.0 or later. CommonJS-only build or test setups may fail to load the router.
  - **`react-router-dom` is removed upstream.** Import from `@equinor/fusion-framework-react-router`, `react-router` or `react-router/dom` instead.
  - v7 future-flag behaviour is now the default in React Router v8. See the upstream [React Router v8 release notes](https://github.com/remix-run/react-router/releases).
  
  Fusion route definitions, page exports, the `Router` component and the interop bridge keep working. Internally, `Router` no longer sets the removed `hasErrorBoundary` route property; `errorElement` and `ErrorBoundary` behave as before.
  
  The npm package includes the router guides, including the minimal upgrade checklist linked from the README.
  
  Migration guide: [`packages/react/router/docs/migration.md`](https://github.com/equinor/fusion-framework/blob/main/packages/react/router/docs/migration.md) (updated separately). Tracking: equinor/fusion-core-tasks#1626.

### Minor Changes

- b1b2c06: Add `createMiddleware` for typed middleware definitions. The factory infers router arguments and the continuation, supports specialized route parameters, application context and downstream results, and preserves the original callback's signature and execution. React App's routing entry point re-exports the same factory.
- 29a3609: Add the Node-only `resolveSitemap` API at `@equinor/fusion-framework-react-router/build`.
  It reads an explicit `src/routes.ts` DSL registry and page `handle.route` metadata
  without executing registry or page code, returning the existing flat manifest
  route-schema format. Missing files and non-static definitions fail explicitly.
  Filesystem route discovery is intentionally deferred.
  
  Ref: equinor/fusion-core-tasks#2350
- 9af4697: Add route middleware on the React Router v8 client Data Mode pipeline.
  
  - Route objects and route modules can declare `middleware: MiddlewareFunction[]`. `Router` passes each middleware `request`, `url`, `pattern`, typed `params`, the per-execution `context`, `signal` (the request abort signal) and `fusion` (Fusion modules and the `<Router context>` value).
  - React Router owns the order (parent before child, declaration order, reverse after `await next()`), redirects, error boundaries and cancellation. The whole matched chain runs before loaders and actions, including for component-only routes, fetchers and revalidations.
  - `lazy` accepts `middleware` in its object form.
  - Typed context flows from middleware to handlers. `LoaderFunctionArgs`, `ActionFunctionArgs` and `MiddlewareFunctionArgs` now declare `context: RouteContextProvider`, which is React Router v8's `Readonly<RouterContextProvider>`. They also declare upstream `url` and `pattern`. A value set with `context.set(createContext<T>(), value)` in middleware is read as `T` with `context.get(key)` in the loader or action of the same execution, without casts.
  - `RouteObject.loader` and `RouteObject.action` are typed with Fusion's `LoaderFunction` and `ActionFunction`, so typed Fusion handlers no longer need casts on route objects. Loaders and actions typed with React Router's own types remain assignable. The generic `<TParams, TContext>` signatures are unchanged.
  - Compatibility: existing loaders and actions keep compiling. Code that builds handler arguments by hand, such as unit tests calling a loader directly, must now also pass `url`, `pattern` and `context` (for example `new RouterContextProvider()`).
  - New type exports: `MiddlewareFunction`, `MiddlewareFunctionArgs`, `MiddlewareNextFunction`, `RouteContextProvider` and `RouteObjectLazy`. `createContext` and `RouterContextProvider` are re-exported from `react-router` for passing typed values from middleware to loaders and actions.
  - Fix: route wrappers are no longer applied twice when React Router re-maps a route after a lazy property loads. Before this, a route with a static `errorElement` and a lazy property failed to render its error boundary.
  
  Guide: [`packages/react/router/docs/middleware.md`](https://github.com/equinor/fusion-framework/blob/main/packages/react/router/docs/middleware.md). Ref equinor/fusion-core-tasks#2352.

### Patch Changes

- c0335a0: Reject source-only sitemap metadata whose property reads, destructuring or spreads may invoke getters and mutate selected values, including getters on anonymous inline receivers. Match reads to their actual receivers so unrelated uninvoked getters do not reject safe nested reads or data spreads. Preserve primitive metadata copied into unrelated UI accessor receivers while still rejecting reassignment of the original binding. Retain paired getters when a setter is declared later, while respecting data-property overrides.
- Updated dependencies [9af4697]
- Updated dependencies [c0335a0]
  - @equinor/fusion-framework-vite-plugin-react-router@0.2.0-next.0

## 2.4.10

### Patch Changes

- 01c0f2e: Raise the minimum `react-router` version to include security fixes.

## 2.4.9

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 2.4.8

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-navigation@8.0.0

## 2.4.8-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-framework-vite-plugin-react-router@0.1.6-next.0
  - @equinor/fusion-imports@2.0.8-next.0

## 2.4.8-next.0

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-navigation@8.0.0-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 2.4.7

### Patch Changes

- 84f07b7: Internal: bump the resolved `happy-dom` test dependency from `20.14.6` to `21.0.3`.

## 2.4.6

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 2.4.5

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.

## 2.4.4

### Patch Changes

- f7fceec: Preserve the `/vite-plugin` entry point as a compatibility re-export from the dedicated React Router Vite plugin package.
- Updated dependencies [f7fceec]
  - @equinor/fusion-framework-vite-plugin-react-router@0.1.0

## 2.4.3

### Patch Changes

- 6a66611: Fix DSL route transformation on Windows when Vite module IDs and the configured project root use different path separators.

## 2.4.2

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 2.4.1

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 2.4.0

### Minor Changes

- 7dfc60e: Re-export `useBlocker` and `useBeforeUnload` from `react-router` so consumers migrating from `react-router-dom` don't need a direct dependency on `react-router` for these hooks.

  Thanks @edmondbaloku

  Closes: https://github.com/equinor/fusion/issues/888

### Patch Changes

- ceaf26a: Bump `react-router` (and `@react-router/dev`) from `^7.13.1` to `^7.18.0` to pick up several upstream security fixes, including a denial-of-service via inefficient route matching and open-redirect/protocol-validation issues. No API changes required for consumers.

## 2.3.1

### Patch Changes

- 80c3e4a: Internal: align router source filenames with their exports while preserving existing public entrypoints; no public API changes.
- 80c3e4a: Fix a regression from the `routes/index.ts` filename-alignment refactor where the `IndexRoute` class was no longer re-exported from `@equinor/fusion-framework-react-router/routes`.
- 80c3e4a: Internal: added intent comments to all control-flow constructs (if/while/for,
  break/continue) in the react-router Vite plugin, satisfying the
  `require-intent-comment` lint rule. No behavior change.
- 80c3e4a: Internal: add intent comment to the `BaseFileRoute.isFileRoute` and `useRouterContext` control-flow statements to satisfy the `require-intent-comment/flow` lint rule. No functional change.
- 80c3e4a: Internal: add intent comments to control-flow statements in `Router.tsx` to satisfy the `require-intent-comment/flow` lint rule. No functional change.
- 80c3e4a: Internal: added intent comments to control-flow constructs (if/for, `.every()`)
  in `to-route-schema.ts`, satisfying the `require-intent-comment` lint rule. No
  behavior change.
- 80c3e4a: Internal: add missing `@returns` tag to the `Router` component's TSDoc to satisfy the `require-tsdoc` lint rule. No functional change.
- 80c3e4a: Internal: add missing TSDoc comments to the router test-mock page components (`AboutPage`, `DashboardPage`, `HomePage`, `MainLayout`, `PostsPage`, `ProductPage`, `ProductsPage`, `UserPage`, `UsersPage`, `UserDetailPage`, `clientLoader`, `ErrorElement`, `HydrateFallback`, `shouldRevalidate`) to satisfy the `require-component-tsdoc` lint rule. No functional change.
- 80c3e4a: Internal: Remove dead `src/routes/route-factories.ts` barrel file left over from the fusion-lint filename-convention cleanup. It had zero importers and was never wired into the package's public entry point. No change to the public API.
- 80c3e4a: Internal: add missing intent comments for `as`/`as unknown as` type assertions and inline separate re-exports at their definition site, per `fusion-lint`'s `require-intent-comment/type-assertion` and `no-separate-export` rules. No behavior changes.
- 80c3e4a: Internal: split multi-export files into one export per file and convert pure interop re-exports to `export { X } from 'y'` syntax, per `fusion-lint`'s `single-export-per-file` rule. Also removed `modules/event/src/EventProvider.tsx`, a fully dead duplicate of `eventContext.ts`/`useEventProvider.ts`/`useModulesEventProvider.ts` with no remaining consumers. No behavior changes.

## 2.3.0

### Minor Changes

- 6a338f1: Expand re-exports so consumers don't need a direct `react-router` or `react-dom` import.

  **New exports from `react-router`:**
  - `BrowserRouter`
  - `createSearchParams`
  - `generatePath`
  - `isRouteErrorResponse`
  - `type PathParam`
  - `type SetURLSearchParams`

  **New `Router` prop:**
  - `useTransitions?: boolean` — forwarded to `RouterProvider`. Set to `false` to disable React transition wrapping on navigation state updates (workaround for route-change UI flashing).

  ```tsx
  // Disable transitions to suppress route-change flash
  <Router routes={routes} useTransitions={false} />
  ```

  Fixes: https://github.com/equinor/fusion/issues/880
  Thanks: @edmondbaloku for the report.

- bc05307: Fix `errorElement` typing and add `ErrorBoundary` support in `RouteObject`.

  **`errorElement`**: The type was incorrectly inherited from React Router as `ReactNode`, but the Fusion router has always required a `ComponentType` so it can inject `error` and `fusion` context as props. Passing a rendered element (`<MyError />`) compiled but failed at runtime. The type now correctly reflects the implementation.

  ```tsx
  // Before — compiled but crashed at runtime
  const routes = [
    { path: "/", element: <Home />, errorElement: <MyError /> },
  ] satisfies RouteObject[];

  // After — pass the component directly (no cast needed)
  const routes = [
    { path: "/", element: <Home />, errorElement: MyError },
  ] satisfies RouteObject[];
  ```

  **`ErrorBoundary`**: Previously silently ignored at runtime — the Fusion router replaced react-router's default `mapRouteProperties` entirely but never converted `ErrorBoundary` to `errorElement` or set `hasErrorBoundary`, so react-router never registered the boundary. Now works correctly: the component is wrapped to inject `error` and `fusion` as props and then converted to `errorElement` internally, matching react-router's own default behaviour.

  ```tsx
  const routes = [
    { path: "/", element: <Home />, ErrorBoundary: MyError },
  ] satisfies RouteObject[];
  ```

  **`ErrorElementProps` / `ErrorElement`**: The default `TError` type changed from `Error` to `unknown`, which is more accurate since React Router can throw any value (strings, response objects, etc.). Narrow the error type in your component if needed.

  ```tsx
  // Explicit type param still works as before
  function MyError({ error }: ErrorElementProps<Error>) {
    return <p>{error.message}</p>;
  }
  ```

  Fixes: https://github.com/equinor/fusion/issues/863
  Thanks @AndreasPresthammer for the detailed repro.

### Patch Changes

- 739adc9: Add `shouldRevalidate` support to the file-route Vite plugin.

  The Vite plugin now detects and wires a `shouldRevalidate` named export from route files into the generated React Router data route. This allows apps to control whether a route re-runs its loader after a navigation or action — for example to prevent revalidation on search-parameter-only changes.

  ```ts
  // src/pages/ProductsPage.tsx
  import type { ShouldRevalidateFunctionArgs } from 'react-router';

  export function shouldRevalidate({ currentUrl, nextUrl }: ShouldRevalidateFunctionArgs) {
    // Only revalidate when the path segment changes, not on search param updates
    return currentUrl.pathname !== nextUrl.pathname;
  }

  export default function ProductsPage() { ... }
  ```

  Reported by: @yusijs in equinor/fusion#870
  Closes: https://github.com/equinor/fusion-core-tasks/issues/1631

- 6694431: Document all supported file-route exports for the React Router Vite plugin.

  The `README.md`, `BaseFileRoute` class, and `getAvailableExports` in the Vite plugin now carry a complete reference table of the six named exports the plugin recognises and wires into the generated React Router data route:

  | Export            | Mapped to         |
  | ----------------- | ----------------- |
  | `default`         | `Component`       |
  | `clientLoader`    | `loader`          |
  | `action`          | `action`          |
  | `handle`          | `handle`          |
  | `ErrorElement`    | `errorElement`    |
  | `HydrateFallback` | `HydrateFallback` |

  The README was also updated to fix incorrect prerequisites (Fusion packages are bundled dependencies, not peer dependencies), clarify the `/context` entry point, and add GFM alert callouts for common gotchas (navigation module configuration, file-path resolution, Vite plugin being required for code-splitting).

  Reported by: @yusijs in https://github.com/equinor/fusion/issues/870
  Closes: https://github.com/equinor/fusion-core-tasks/issues/1630

## 2.2.0

### Minor Changes

- e4969db: Add `./interop` entry point with curated deprecated re-exports of `react-router` symbols.

  Teams that are mid-migration from `react-router` to `@equinor/fusion-framework-react-router`, or
  that need `MemoryRouter` for testing and widget scenarios, can now import these symbols without
  adding `react-router` as a direct dependency — which risks dual-bundling when the Fusion router is
  also present.

  **Exported symbols** (all marked `@deprecated` — interop only, will be removed in a future major):

  ```ts
  import {
    MemoryRouter,
    RouterProvider,
    createMemoryRouter,
    Routes,
    Route,
  } from "@equinor/fusion-framework-react-router/interop";
  ```

  **Typical use cases:**

  ```tsx
  // Testing with a memory router
  import { MemoryRouter } from "@equinor/fusion-framework-react-router/interop";

  render(
    <MemoryRouter initialEntries={["/products/42"]}>
      <ProductPage />
    </MemoryRouter>,
  );

  // Widget / SSR — no window available
  import {
    createMemoryRouter,
    RouterProvider,
  } from "@equinor/fusion-framework-react-router/interop";

  const router = createMemoryRouter(routes, { initialEntries: ["/"] });
  root.render(<RouterProvider router={router} />);
  ```

  These exports are a temporary bridge. Migrate to `@equinor/fusion-framework-react-router` fully
  and remove the `/interop` import once your team is ready.

### Patch Changes

- f3bf74b: Fix blank page and broken back/forward navigation under React StrictMode.

  `router.initialize()` was previously called during render (inside `useMemo`), which creates history listener side effects before React's commit phase. In StrictMode, React intentionally mounts, unmounts, and remounts components in development, which left stale initialized router instances with dangling history subscriptions. This caused `navigation.navigate()` to update the URL without the app router reacting, and browser back/forward to produce a blank page.

  The router is now initialized and disposed inside a `useEffect`, matching React's expected side-effect lifecycle. A `loader` prop (already accepted by `RouterProps`) is rendered as a fallback during the brief initialization window.

  Readiness is tied to the active router instance identity so a newly recreated router is never rendered before its own initialization effect has completed.

  Fixes: https://github.com/equinor/fusion/issues/848

## 2.1.0

### Minor Changes

- a5dc246: Expose `Routes` and `Route` as public exports from `@equinor/fusion-framework-react-router` for compatibility, and mark them as deprecated in favor of the Fusion route DSL or `RouteObject`-based routing.

## 2.0.2

### Patch Changes

- 51e6e50: Internal: bump `react-router` from `7.13.2` to `7.14.2`.

## 2.0.1

### Patch Changes

- d2ff4fd: Export `useResolvedPath` from `react-router`

## 2.0.0

### Major Changes

- 8aa1eb0: Remove exports from `react-router` that users should not use in implementation.

  Breaking Changes: Removes `RouterProvider`, users should use `Router` instead.

## 1.2.3

### Patch Changes

- 538725c: External: re-export additional React Router symbols that apps may require to operate without needing `react-router` installed.

  Internal: sort barrel exports in the router package index for deterministic ordering; this sorting change does not change runtime behavior or the public API.

## 1.2.2

### Patch Changes

- 90313fa: Internal: Bump `@react-router/dev` from 7.13.2 to 7.14.1 (adds Vite 8 and TypeScript 6 support).
- 4f71408: Internal: Bump `react-router` from 7.13.2 to 7.14.1.

## 1.2.1

### Patch Changes

- b733f91: Export `RouterProviderProps` type from `react-router` for consumer use.

## 1.2.0

### Minor Changes

- 46cea46: Export `LinkProps` from the package root so consumers can type link wrappers and related helpers without importing directly from `react-router`.

## 1.1.0

### Minor Changes

- 88a5455: Export `Navigate` from the package root so consumers can import router primitives directly from `@equinor/fusion-framework-react-router`.

## 1.0.2

### Patch Changes

- 3c284b4: Fix blank page caused by route object mutation and stale router context.
  - **Route mutation**: `mapRouteProperties` now shallow-clones each route before wrapping loaders, actions, and components. Previously it mutated the original objects, causing double-wrapping on router recreation.
  - **Stale context**: The Fusion router context is now stored in a ref and read lazily via `getContext()`, so context updates no longer destroy and recreate the entire router instance (which lost navigation state).
  - **Router cleanup**: The router is now disposed on unmount or recreation, preventing leaked history listeners from routing into a stale instance.
  - **Single-route input**: A single `RouteNode` passed as the `routes` prop is now correctly normalized into an array.

## 1.0.1

### Patch Changes

- 93377c5: Fix white screen when using `clientLoader` by adding `HydrateFallback` support.

  The Vite plugin now recognizes the `HydrateFallback` export from route files and wires it as the `HydrateFallback` component on the route object. Previously, even if a route file exported `HydrateFallback`, the plugin ignored it, causing React Router v7 to render nothing while loaders ran.

  Closes #4242

## 1.0.0

### Major Changes

- abffa53: Major version bump for Fusion Framework React 19 release.

  All packages are bumped to the next major version as part of the React 19 upgrade. This release drops support for React versions below 18 and includes breaking changes across the framework.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React Router upgraded from v6 to v7
  - Navigation module refactored with new history API
  - `renderComponent` and `renderApp` now use `createRoot` API

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading
  - Replace `NavigationProvider.createRouter()` with `@equinor/fusion-framework-react-router`
  - See individual package changelogs for package-specific migration steps

- abffa53: Upgrade to React 19 and remove support for React versions lower than 18.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React 16 and 17 are no longer supported
  - Dev dependencies upgraded to React 19.2.1 and @types/react 19.2.7

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading these packages
  - If using React 16 or 17, upgrade to React 18 or 19 first

  Closes https://github.com/equinor/fusion-framework/issues/3504

- abffa53: Add new React Router package with DSL API for React Router v7 routes.

  This package provides a thin layer on top of React Router v7 that integrates with Fusion Framework:
  - Integrates with Fusion navigation module for history and basename
  - Uses a DSL (`layout`, `index`, `route`, `prefix`) to define routes in a file-based style
  - Injects Fusion context into loaders, actions, and components via a `fusion` object
  - Supports lazy loading with automatic code splitting
  - Supports route schema generation for documentation and manifests

  ```typescript
  import { Router } from '@equinor/fusion-framework-react-router';
  import { layout, index, route, prefix } from '@equinor/fusion-framework-react-router/routes';

  export const pages = layout(import.meta.resolve('./MainLayout.tsx'), [
    index(import.meta.resolve('./HomePage.tsx')),
    prefix('products', [
      index(import.meta.resolve('./ProductsPage.tsx')),
      route(':id', import.meta.resolve('./ProductPage.tsx')),
    ]),
  ]);

  export default function AppRouter() {
    return <Router routes={pages} />;
  }
  ```

  Use this package when building Fusion apps that should use the Fusion navigation module, share services across routes via router context, and describe routes with schemas for manifests or documentation.

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module-navigation@7.0.0
  - @equinor/fusion-framework-react-module@4.0.0
  - @equinor/fusion-imports@2.0.0
