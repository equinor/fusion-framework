---
title: Create route props for component tests
description: Supply typed loader data when testing a route component without running its loader.
category: Cookbook
tag:
  - testing
  - router
  - route props
---

## Problem

Route page components often expect props produced by a React Router loader. A focused
component test may need to render the page with known data without creating the router,
running the loader, or exercising its API dependencies.

> [!TIP]
> **For newcomers:** Pass the data your page would receive from its loader, then spread the
> returned props onto the page component.

## When to use this helper

Use `createRouteProps` from the React app router cookbook when the component only reads
`loaderData` or `actionData`. It constructs the typed `RouteComponentProps` object so the
test can render the page directly.

@[code](@cookbooks/app-react-router/src/__tests__/create-route-props.ts)

The helper intentionally does not run route loaders or actions. If the behavior under test
depends on navigation, route matching, or router hooks, use the
[router test helper](/cookbooks/react-app-router/test-with-router/) instead. If a loader
makes HTTP requests, use the
[API-mocked test helper](/cookbooks/react-app-router/test-with-api-mock/).

> [!NOTE]
> **For experts:** The cookbook's page components do not read the `fusion` context directly;
> loader/action code owns that boundary. Do not use this shortcut to test loader behavior.

## FAQ

### Does `createRouteProps` execute a loader?

No. It only creates component props from the supplied data.

### What if the component uses `useNavigate` or `Link`?

Render it under a router using the
[router test helper](/cookbooks/react-app-router/test-with-router/).

## Related guides

- [Test with a router](/cookbooks/react-app-router/test-with-router/)
- [Test with an API mock](/cookbooks/react-app-router/test-with-api-mock/)
- [React app router cookbook](/cookbooks/react-app-router/)