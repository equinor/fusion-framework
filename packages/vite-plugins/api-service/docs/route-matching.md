# Match API service routes

The API service plugin matches incoming request paths against ordered route
definitions. It removes the query string before matching, selects the first
matching route, and attaches captured parameters to `req.params`.

## String and array patterns

`match` accepts a string pattern or an array of patterns. String patterns use
`path-to-regexp`:

```ts
const routes = [
  {
    match: '/users/:userId',
    middleware: (req, res) => {
      res.end(JSON.stringify({ userId: req.params?.userId }));
    },
  },
  {
    match: ['/health', '/status'],
    middleware: (_req, res) => {
      res.end('ok');
    },
  },
];
```

Wildcards and parameters are available as `req.params`; their shape follows
the installed `path-to-regexp` version. Because this package uses
`path-to-regexp` v9, test patterns with multiple parameters in one segment and
explicit trailing slashes when migrating from older versions.

> [!WARNING]
> Route patterns accepted by earlier `path-to-regexp` versions may not behave the same under
> v9; verify parameter and trailing-slash patterns during migration.

## Custom matchers

For method-aware or otherwise custom matching, provide a function that returns
`false` or a match result:

```ts
import type { IncomingRequest } from
  '@equinor/fusion-framework-vite-plugin-api-service';

const route = {
  match: (path: string, req: IncomingRequest) =>
    path === '/health' && req.method === 'GET'
      ? { params: {} }
      : false,
  middleware: (_req, res) => res.end('ok'),
};
```

The function receives the request pathname without its query string and the
incoming Connect request. A returned `{ params }` object becomes `req.params`.

## Route selection

Routes are evaluated in array order. The first match owns the request; later
routes are not checked. A middleware route calls its handler, while a proxy
route forwards the request to its configured `target`. If no route matches,
the request continues through the Vite/Connect middleware chain.

## Further reading

- [Proxy routes and service discovery](proxying.md)
- [Response transformation](response-interceptors.md)
