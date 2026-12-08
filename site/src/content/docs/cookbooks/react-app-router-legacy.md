---
title: Legacy Router
description: Maintain manual React Router route objects in a Fusion Framework app.
category: Cookbook
tag:
  - cookbook
  - react
  - routing
  - error-handling
---

# Legacy Router cookbook

## Problem

Some applications need to keep an explicit React Router route tree rather than adopting
the route DSL. This cookbook shows how to configure manual `RouteObject[]` routes with
`@equinor/fusion-framework-react-router`.

## When to use this approach

Use the manual route-object approach when maintaining an existing route tree or when
dynamic route construction is a better fit than the file-route DSL. The example covers
nested routes, `errorElement`, React Router v7 `ErrorBoundary`, and loader failures.

```mermaid
flowchart LR
  AppConfig["App configuration"] --> Routes["RouteObject[]"]
  Routes --> Router["@equinor/fusion-framework-react-router"]
  Router --> Outlet["Matched route component"]
  Router --> Boundary["Route error boundary"]
```

> [!TIP]
> **For newcomers:** Read `routes.tsx` first to see the route tree, then inspect the app
> entry point to understand how the router is mounted.

## Source walkthrough

- [Route configuration](https://github.com/equinor/fusion-framework/blob/main/cookbooks/app-react-router-legacy/src/routes.tsx) — route objects, nested pages, and error handling.
- [Application entry point](https://github.com/equinor/fusion-framework/blob/main/cookbooks/app-react-router-legacy/src/index.ts) — application render and router integration.

For route component tests, see the focused recipes for
[creating route props](/cookbooks/react-app-router/create-route-props/),
[testing with a router](/cookbooks/react-app-router/test-with-router/), and
[testing with an API mock](/cookbooks/react-app-router/test-with-api-mock/).

> [!NOTE]
> **For experts:** Manual route objects are an alternative to the route DSL, not a legacy
> Fusion host adapter. Use the `errorElement` boundary to make loader and render failures
> explicit.

## FAQ

### Is this the same as the deprecated `createLegacyApp` adapter?

No. This cookbook uses the current framework router with explicit route objects. The
deprecated app adapter is a separate migration boundary.

### Should new applications use the route DSL?

Use the routing style that matches the app's needs. The route DSL is suitable for
file-organized routes; manual route objects remain useful for explicit or dynamic route
trees.

### Does this cookbook cover the app router's loader APIs?

It demonstrates route loaders and errors in the legacy route-object configuration. For
focused testing patterns, use the linked router test recipes.

- [Route configuration](https://github.com/equinor/fusion-framework/blob/main/cookbooks/app-react-router-legacy/src/routes.tsx)
- [Application entry point](https://github.com/equinor/fusion-framework/blob/main/cookbooks/app-react-router-legacy/src/index.ts)
