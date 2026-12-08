---
title: Test routes with an API mock
description: Exercise client loaders with the cookbook's OpenAPI-backed HTTP mock.
category: Cookbook
tag:
  - testing
  - router
  - API mock
---

## Problem

Route loaders may fetch backend data before rendering a page. A test that mounts the route
without configuring its HTTP boundary can land in the router error boundary instead of
testing the successful page state.

> [!TIP]
> **For newcomers:** Import `testWithApiMock` from the cookbook fixture and use its
> `render` helper to mount the app. The mocked HTTP client is installed before rendering.

## When to use this fixture

Use `testWithApiMock` when a route or app needs realistic API-shaped responses. It extends
the Fusion React app Vitest `test` fixture, keeps the app's normal configuration, and adds
the cookbook's OpenAPI mock middleware to the HTTP module.

@[code](@cookbooks/app-react-router/src/__tests__/test-with-api-mock.ts)

The mock responses are seeded in the cookbook's `api-mock` fixture. This is useful for
integration-style app tests that exercise route loading and rendering without making
network requests. For components that need router context but no API loading, use
[test with a router](/cookbooks/react-app-router/test-with-router/).

> [!NOTE]
> **For experts:** This fixture composes `configureApp` rather than replacing application
> configuration, so the real app module graph and route loader behavior remain in the test.

## FAQ

### Does the fixture call the real API?

No. `createOpenApiMockMiddleware` responds in-process using the cookbook's seeded API mock.

### Should I use it for every component test?

No. Prefer a focused component test for purely presentational behavior. Use this fixture
when the route's loading path and its UI need to be tested together.

## Related guides

- [Create route props](/cookbooks/react-app-router/create-route-props/)
- [Test with a router](/cookbooks/react-app-router/test-with-router/)
- [React app router cookbook](/cookbooks/react-app-router/)