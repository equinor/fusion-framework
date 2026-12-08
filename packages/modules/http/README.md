# `@equinor/fusion-framework-module-http`

Fusion Framework's HTTP module provides a client factory with named configuration, request/response handlers, response selectors, promise methods, and RxJS observable methods.

Use it when framework modules or applications need consistent HTTP transport, auth scopes, headers, or response handling. Do not retain one mutable client as a global singleton: create a client from the provider for the operation or owner that needs it.

```mermaid
flowchart LR
  setup["Configure named client"] --> provider["HTTP provider"]
  provider --> create["createClient(name)"]
  create --> request["Request handlers"]
  request --> fetch["Fetch transport"]
  fetch --> response["Response handlers"]
  response --> selector["Optional selector"]
  selector --> result["Promise or Observable result"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-http
```

## Quick start

```ts
import { FrameworkConfigurator } from '@equinor/fusion-framework';

const configurator = new FrameworkConfigurator();
configurator.configureHttpClient('catalog', {
  baseUri: '/api/catalog',
  defaultScopes: ['api://catalog-api/.default'],
  onCreate: (client) => {
    client.requestHandler.setHeader('X-App-Name', 'portal');
  },
});
```

After initialization, create a client and make a typed JSON request:

```ts
import { init } from '@equinor/fusion-framework';

type CatalogItem = { id: string; title: string };

const framework = await init(configurator);
const client = framework.modules.http.createClient('catalog');
const items = await client.json<CatalogItem[]>('/items');
```

The named configuration is reusable; the client returned by `createClient` is a fresh instance. Its requests run through the configured request and response pipeline.

> [!TIP]
> **For newcomers:** Configure a named client once, call `createClient(name)` after initialization, and use `json()` for a regular JSON API request.

## Client configuration boundaries

Use a named client for a stable backend URL, default auth scopes, headers, or shared policies. Per-request scopes are appended to the configured default scopes. `onCreate` configures each fresh client; `configureHttp` applies low-level settings to the HTTP module. Use an ad-hoc client only when a named configuration is unnecessary.

`json` and `json$` stringify object request bodies and append JSON request headers. `fetch` and `fetch$` preserve the response unless a selector is supplied. See [Client configuration](./docs/client-configuration.md) for the full options and precedence.

The built-in request pipeline normalizes the HTTP method and validates outgoing request values before transport. Response handlers run before selectors parse or transform the result. Add reusable transport policy in handlers; keep payload conversion in selectors.

## Choose a request method

| Need | Method |
|---|---|
| Parsed JSON response | `json(path, init?)` or `json$(path, init?)` |
| Raw response or custom selector | `fetch(path, init?)` or `fetch$(path, init?)` |
| Blob or file response | `blob(path, init?)` or `blob$(path, init?)` |
| `text/event-stream` | `sse$(path, init?, options?)` |
| Select a request operation dynamically | `execute(method, path, init?)` |
| Abort in-flight requests from one client | `abort()` |

Promise methods suit a single request. Observable methods are cold and support RxJS composition and cancellation by unsubscribing. `request$` and `response$` expose per-client request and response activity.

`execute` supports `fetch`, `fetch$`, `json`, and `json$`; use a direct method for blob or SSE responses. `hasClient(name)` checks whether a named client configuration exists before creating it.

## Package entry points

| Import path | Contents |
|---|---|
| Package root | Module, configurator/provider helpers, errors, `IHttpClient`, and `FetchResponse`. |
| `/client` | `HttpClient`, `HttpClientMsal`, and client types. |
| `/operators` | Request/response handlers, process operators, and SSE mapping helpers. |
| `/selectors` | `jsonSelector`, `blobSelector`, `createSseSelector`, and selector types. |
| `/errors` | HTTP exception classes and cross-bundle error guards. |
| `/mock` | `createOpenApiMockMiddleware` and HTTP test helpers. |

For named clients, ad-hoc URLs, default scopes, and configuration priority, see [Client configuration](./docs/client-configuration.md). For the distinction between handlers and selectors, see [Selectors and handlers](./docs/selectors-and-handlers.md).

## Errors and testing

Scoped requests acquire a token only when the auth module is available and the final scope list is non-empty. If a scoped request cannot acquire a token, it rejects with `MissingAccessTokenException` before fetch; unscoped requests are unchanged.

For cross-bundle error handling use the exported `.is(error)` guards rather than relying only on `instanceof`; see [HTTP errors](./docs/errors.md). For local tests, register short-circuiting middleware through `configurator.http.addMiddleware(...)`; see [Testing](./docs/testing.md).

> [!NOTE]
> **For experts:** Each `createClient` call returns a fresh instance with its own handler state. Shared transport policy belongs in client configuration; response shape belongs in selectors.

## FAQ

### When should I use a promise or an observable?

Use `json()` or `fetch()` for a single request result. Use `json$()` or `fetch$()` when composing with streams, needing RxJS operators, or cancelling by unsubscribe.

### Does every request need an auth scope?

No. Token acquisition occurs only when auth is available and the merged scope list is non-empty. A scoped request without an access token fails before fetch.

### Does `createClient(name)` return the same instance every time?

No. Each call creates a fresh client with independent handler state and the configured base URI, scopes, and `onCreate` behavior.

### How do I customize response parsing?

Pass a selector to `fetch`/`fetch$`, or use the built-in selectors. Request and response handlers address transport behavior instead; see [Selectors and handlers](./docs/selectors-and-handlers.md).

### How do I stream server-sent events?

Use `sse$()` for parsed event objects; see [Server-Sent Events](./docs/server-sent-events.md) for parsing, heartbeat, abort, and error behavior.

## Further reading

- [Client configuration](./docs/client-configuration.md)
- [Observable patterns](./docs/observable-patterns.md)
- [Selectors and handlers](./docs/selectors-and-handlers.md)
- [Server-sent events](./docs/server-sent-events.md)
- [HTTP errors](./docs/errors.md)
- [Testing](./docs/testing.md)
