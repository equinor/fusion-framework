---
title: Test components with a router
description: Render a component with React Router context using a minimal test fixture.
category: Cookbook
tag:
  - testing
  - router
---

## Problem

Components that use router hooks or elements need router context even when a test does not
need the full application route tree. Rendering such a component alone can fail before the
behavior under test is reached.

> [!TIP]
> **For newcomers:** Keep the router fixture small. The component receives the router
> context, while the test remains responsible for its own assertions and cleanup.

## When to use this fixture

Use `testWithRouter` for components that need React Router APIs such as `useNavigate`,
`useLocation`, `Link`, `Form`, or `useSubmit`, but do not need loaders or real application
routes.

@[code](@cookbooks/app-react-router/src/__tests__/test-with-router.tsx)

The fixture wraps the rendered element in the Fusion Framework `Router` with a wildcard
route, so in-test navigation does not unmount the component. Use
[create route props](/cookbooks/react-app-router/create-route-props/) for a page that can be
rendered directly from loader data, or
[test with an API mock](/cookbooks/react-app-router/test-with-api-mock/) when a loader must run.

> [!NOTE]
> **For experts:** The wildcard route is deliberate: it keeps the test component mounted as
> the location changes. It does not validate production route matching or route loaders.

## FAQ

### Does this fixture test route loaders?

No. It only supplies router context. Use the API-mock fixture when the route loader is part
of the behavior being tested.

### Why is the test route `*`?

It allows navigation to arbitrary paths without replacing the component with a no-match
boundary during a focused component test.

## Related guides

- [Create route props](/cookbooks/react-app-router/create-route-props/)
- [Test with an API mock](/cookbooks/react-app-router/test-with-api-mock/)
- [React app router cookbook](/cookbooks/react-app-router/)