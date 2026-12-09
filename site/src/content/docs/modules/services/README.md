---
title: Services module
description: Create typed clients for Fusion platform APIs using the services module.
category: Module
tag:
  - services
  - API
  - HTTP
---

<ModuleBadge module="modules/services" package="@equinor/fusion-framework-module-services" />

`@equinor/fusion-framework-module-services` provides typed clients for Fusion platform
services. It uses the HTTP module for requests and can resolve named clients through
service discovery.

```mermaid
flowchart LR
  App["Application"] --> Services["@equinor/fusion-framework-module-services"]
  Services --> Http["@equinor/fusion-framework-module-http"]
  Http --> Discovery["Optional service discovery"]
  Http --> Api["Fusion service endpoint"]
  Services --> Types["Typed versioned API methods"]
```

## Services module reference

<!-- @include: @repo/packages/modules/services/README.md -->

> [!TIP]
> **For newcomers:** Create the service-specific API client from the services provider,
> then call its typed methods. You normally do not construct raw endpoint URLs yourself.

## Focused service guides

- [Bookmarks service API](./bookmarks.md) — bookmark metadata, payloads, and favourites.
- [Context service API](./context.md) — retrieve and query context records.

> [!NOTE]
> **For experts:** The module's client resolution and service discovery are separate
> concerns. The package README documents precedence, versions, response validation, and
> error behavior.

## FAQ

### Do I need to enable service discovery?

Not if the host already supplies a matching named HTTP client. Service discovery is an
optional fallback for resolving services by name.

### Does the module return promises or observables?

The client method determines the result shape. The package supports promise-based methods
such as `json` and observable methods such as `json$`; see the included reference for
specific factory signatures.

### Where are endpoint versions documented?

The canonical package README and service-specific API references describe available
versions and typed request/response shapes.
