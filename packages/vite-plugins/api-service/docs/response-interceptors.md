# Transform proxied JSON responses

`createResponseInterceptor` creates a proxy response listener that parses a
successful JSON response, passes the parsed value to a callback, and serializes
the callback result back to JSON.

```ts
import {
  createResponseInterceptor,
} from '@equinor/fusion-framework-vite-plugin-api-service';

const interceptor = createResponseInterceptor((data) => ({
  ...data,
  source: 'local-development',
}));
```

The callback can be asynchronous and may use generic input and output types
that extend the package's JSON data types.

## Use `transformResponse` on a proxy route

When defining a `ProxyRoute`, prefer its `proxy.transformResponse` option. The
route processor enables `selfHandleResponse` when a transform is present:

```ts
const routes = [{
  match: '/catalog/*path',
  proxy: {
    target: 'https://catalog.example.com',
    transformResponse: (data) => ({
      ...data,
      local: true,
    }),
  },
}];
```

`createProxyHandler` also enables response interception for the service
discovery payload it processes.

## Pass-through behavior

Responses with status `400` or higher and responses whose content type does
not include `application/json` are forwarded unchanged. Only successful
JSON-content responses are parsed and transformed. A malformed JSON response
cannot be transformed; keep the callback focused on the parsed payload rather
than using it as a general byte-stream interceptor.

> [!WARNING]
> `transformResponse` is not a general response hook: error statuses, non-JSON bodies, and
> malformed JSON are forwarded without transformation.

`PluginOptions.process.onProxyRes` is available for proxy response observation
such as logging. It does not replace the JSON transformation callback.

## Further reading

- [Proxy routes and service discovery](proxying.md)
- [Route matching](route-matching.md)
