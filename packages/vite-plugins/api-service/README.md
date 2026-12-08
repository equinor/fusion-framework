# @equinor/fusion-framework-vite-plugin-api-service

`@equinor/fusion-framework-vite-plugin-api-service` adds local middleware and
API proxy routes to a Vite development server. Use it to proxy Fusion service
discovery, forward service requests to upstream APIs, or serve host-owned
development endpoints. For ordinary application mocks, prefer executable
`mocks/<service>.mock.ts` modules with `defineService`.

## Request pipeline

```mermaid
flowchart LR
  Browser["Browser request"] --> Match["Route matching"]
  Match -->|"middleware route"| Handler["Local middleware"]
  Match -->|"proxy route"| Upstream["Upstream service"]
  Match -->|"discovery request"| Discovery["Service discovery proxy"]
  Discovery --> Process["Transform service list and register routes"]
  Process --> Browser
  Handler --> Browser
  Upstream --> Interceptor["Optional JSON response transform"]
  Interceptor --> Browser
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-api-service
```

Use it in a Vite development server configuration.

## Quick start

This example adds a local health endpoint:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import apiServicePlugin from
  '@equinor/fusion-framework-vite-plugin-api-service';

export default defineConfig({
  plugins: [
    apiServicePlugin({
      routes: [{
        match: '/health',
        middleware: (_req, res) => {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('ok');
        },
      }],
    }),
  ],
});
```

Custom routes are mounted at `'/@fusion-api'` by default. To proxy service
discovery and derive API routes from its response, use
`createProxyHandler`; see [Proxy requests and service discovery](docs/proxying.md).

> [!TIP]
> **For newcomers:** add the optional mock-server CLI plugin for app service
> mocks. Use this Vite plugin directly when building a development host or
> custom Vite integration.

## Options and exports

| Export or option | Purpose |
| --- | --- |
| `plugin` / default | Create the Vite plugin |
| `PluginArguments` | Provide `routes`, `proxyHandler`, or both |
| `routes` | `ApiRoute[]` | Middleware and proxy routes mounted by the plugin |
| `proxyHandler` | `ApiProxyHandler` | Service-discovery proxy handler |
| `PluginOptions.route` | Custom-route mount path; defaults to `'/@fusion-api'` |
| `PluginOptions.process.onProxyRes` | Observe proxy responses |
| `PluginOptions.logger` | Logger with `debug`, `info`, `warn`, and `error` |
| `PluginOptions.headers` | Headers added to upstream requests; route headers override duplicates |
| `createProxyHandler` | Proxy service discovery and generate API routes |
| `createRouteMatcher` | Create a route matcher |
| `createResponseInterceptor` | Transform successful JSON responses |
| `DEFAULT_VALUES` | Defaults `API_PATH` and `SERVICES_PATH` |

`PluginArguments` requires at least one of `routes` or `proxyHandler`.
`createProxyHandler` defaults its service-discovery path to
`'/@fusion-services'` and generated API prefix to `'/@fusion-api'`.

## Common tasks

| Task | Start with |
| --- | --- |
| Route matching and path params | [`createRouteMatcher`](docs/route-matching.md) |
| Proxy services from discovery | [`createProxyHandler`](docs/proxying.md) |
| Add host-owned API routes | `routes` with `MiddlewareRoute` or `ProxyRoute` |
| Transform JSON from an upstream API | `transformResponse` or `createResponseInterceptor` |
| Mock application services | [`mock-server` plugin](../../cli-plugins/mock-server/README.md) |

The first matching route handles a request. Route-specific proxy headers
override duplicate values from the plugin-wide `headers` option. The plugin
also blocks unsigned mock tokens from reaching public upstream hosts.

When a `proxyHandler` is configured, Vite proxies the service-discovery route
to its `target`; the processor returns the browser payload and any proxy
routes for later requests. Successful GET discovery results are cached for
60 seconds and failed statuses for 10 seconds, with cache entries isolated by
the authorization-header hash.

> [!NOTE]
> **For experts:** `createProxyHandler` owns service-discovery proxy setup and
> dynamic route registration; `routes` contains direct middleware or proxy
> routes evaluated beneath the API route prefix.

## FAQ

### What are the default proxy paths?

`DEFAULT_VALUES.API_PATH` is `'/@fusion-api'`;
`DEFAULT_VALUES.SERVICES_PATH` is `'/@fusion-services'`.

### How do I add an endpoint that does not proxy?

Add a `MiddlewareRoute` with `match` and `middleware`. The handler receives
the Connect request, response, and `next` callback.

### Are error responses transformed?

No. Response interceptors pass through status codes `400` and higher, and
responses whose content type does not include `application/json`.

### Where should app API mocks live?

Use the mock-server's service modules for discoverable application services.
Reserve direct Vite routes for development-host endpoints and infrastructure.

### Do custom middleware routes run before proxy routes?

Yes. The plugin registers the provided `routes` middleware before the
generated proxy routes, so a matching custom route handles the request first.

## Further reading

- [Route matching](docs/route-matching.md)
- [Proxying and service discovery](docs/proxying.md)
- [Response interceptors](docs/response-interceptors.md)
- [Develop with mock services](../../dev-server/docs/mocking.md)
