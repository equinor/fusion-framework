---
title: Context service API
description: Retrieve and query Fusion contexts through the typed services module.
category: Module
tag:
  - context
  - service API
  - HTTP
---

# Context service API

`@equinor/fusion-framework-module-services` exposes a typed context client for retrieving
and searching context records. Use the [context module](/modules/context/) for context
selection and provider behavior; use the services client for direct API operations.

```mermaid
flowchart LR
  App["Application"] --> Services["@equinor/fusion-framework-module-services"]
  Services --> Client["Context API client"]
  Client --> Api["Context service"]
  Api --> Results["Typed context records"]
```

> [!TIP]
> **For newcomers:** The context module owns the selected context in a framework host. The
> services client is for explicit API queries such as retrieving or searching records.

## Create and use a context client

The services provider exposes `createContextClient`. The package README documents its
configuration and available response methods:

```ts
const contextClient = await provider.services.createContextClient('json');
const context = await contextClient.get('v1', { id: 'context-id' });
const results = await contextClient.query('v1', { query: 'my search' });
```

See the [services module reference](/modules/services/) for client creation, HTTP resolution, and
versioned API behavior.

> [!NOTE]
> **For experts:** Prefer object parameters and the typed service methods over manually
> assembling OData URLs. The service may support only a subset of OData expressions.

## FAQ

### Should I use the context module or context service client?

Use the context module to manage the currently selected context in the framework. Use the
services client to call the Context API directly.

### Can I pass any OData query?

Do not assume full OData support. Use the typed query shape supported by the client and the
service contract.

### Where is the `ContextApiClient` defined?

It is a domain client exported by `@equinor/fusion-framework-module-services`; the package
README lists its methods and supported response modes.
