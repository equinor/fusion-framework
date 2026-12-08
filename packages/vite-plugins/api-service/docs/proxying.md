# Proxy requests and service discovery

`@equinor/fusion-framework-vite-plugin-api-service` can proxy a service
discovery endpoint and derive service proxy routes from its response. Use
`createProxyHandler` for that flow; use explicit `ProxyRoute` definitions for
infrastructure endpoints that are not discoverable service mocks.

## Service-discovery proxy

```ts
import apiServicePlugin, {
  createProxyHandler,
} from '@equinor/fusion-framework-vite-plugin-api-service';

type Service = {
  key: string;
  uri: string;
  name: string;
  scopes?: string[];
};

const proxyHandler = createProxyHandler<Service[]>(
  'https://discovery.example.com/services',
  (services, { route }) => ({
    data: services.map((service) => ({
      ...service,
      uri: `${route}/${service.key}`,
    })),
    routes: services.map((service) => ({
      match: `/${service.key}/*path`,
      proxy: {
        target: service.uri,
        rewrite: (path) => path.replace(`/${service.key}`, ''),
      },
    })),
  }),
);

export default {
  plugins: [apiServicePlugin({ proxyHandler })],
};
```

`createProxyHandler` defaults its service-discovery route to
`/@fusion-services` and the generated API route prefix to `'/@fusion-api'`.
Its processor receives the raw JSON response and `{ route, request }`, then
returns the payload for the browser and optional routes for later requests.

Successful `GET` discovery responses are cached for 60 seconds; failed
statuses are replayed for 10 seconds. Cache keys include the request URL and a
hash of the `Authorization` header. The processor still runs for each cached
success so request-dependent output can be recalculated.

> [!NOTE]
> **For experts:** Discovery output is cached by request URL and authorization-header hash, but
> the processor still runs per request; keep request-dependent fields in that processor.

## Proxy route options

An `ApiRoute` is either a `MiddlewareRoute` (`match` plus `middleware`) or a
`ProxyRoute` (`match` plus `proxy`). Proxy configuration includes the target,
optional `rewrite`, optional `transformResponse`, and supported `http-proxy`
options such as `headers` and `changeOrigin`.

The plugin's top-level `headers` option is added to every upstream proxy
request. A route's own `proxy.headers` takes precedence for duplicate keys.
Use `PluginOptions.route` to change the base path where custom routes are
mounted; it defaults to `'/@fusion-api'`.

## Mock-token guard

The plugin blocks a request carrying an unsigned mock token before forwarding
it to a public upstream host. Local targets, including loopback and common
container-network hostnames, remain usable for local mocks. This boundary
prevents development mock credentials from being sent to a real public API.

> [!CAUTION]
> Keep mock-token traffic on local targets; never use development mock credentials against a
> real public API.

For normal application service mocks, prefer executable
`mocks/<service>.mock.ts` modules with `defineService` and the
`@equinor/fusion-framework-cli-plugin-mock-server` package.

## Further reading

- [Route matching](route-matching.md)
- [Response transformation](response-interceptors.md)
- [Develop with mock services](../../../dev-server/docs/mocking.md)
