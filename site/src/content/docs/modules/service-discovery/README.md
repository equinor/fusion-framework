---
title: Service discovery module
description: Resolve Fusion service endpoints and scopes at runtime without hard-coded URLs.
category: Module
tag:
  - service discovery
  - HTTP
  - module
---

<ModuleBadge module="modules/service-discovery" package="@equinor/fusion-framework-module-service-discovery" />

`@equinor/fusion-framework-module-service-discovery` resolves service endpoints and their
OAuth scopes from a service registry. It gives applications a stable service key while
environment-specific URLs remain in the host configuration or registry.

```mermaid
flowchart LR
  App["Application"] --> Discovery["@equinor/fusion-framework-module-service-discovery"]
  Discovery --> Registry["Service discovery API"]
  Registry --> Endpoint["Service URI and scopes"]
  Endpoint --> Http["@equinor/fusion-framework-module-http"]
  Http --> Api["Backend service"]
```

## Service discovery module reference

<!-- @include: @repo/packages/modules/service-discovery/README.md -->

> [!TIP]
> **For newcomers:** Ask for a named service rather than hard-coding environment URLs.
> The portal may already provide service discovery to a hosted app.

## Service registry example

The local service registry example is maintained as a separate JSON file:

@[code](./services.json)

> [!NOTE]
> **For experts:** Service discovery depends on HTTP transport and can inherit the host's
> client, cache, and session overrides. Avoid duplicating registry clients in child scopes.

## FAQ

### Do I need to configure service discovery in every app?

No. A portal host can configure the registry and child apps can inherit its provider.
Configure it locally only when running a standalone host or when the app needs an explicit
override.

### Does service discovery perform the API request?

It resolves the service definition. The HTTP module creates or supplies the client used to
call the resolved endpoint.

### What happens during a registry outage?

The included package reference documents caching, backoff, and stale fallback behavior.
Review its current limits before making availability assumptions.
