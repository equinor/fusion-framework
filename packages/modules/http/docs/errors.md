# HTTP Module Errors

The HTTP module exports its error classes from `@equinor/fusion-framework-module-http/errors`.

| Error | Meaning |
|---|---|
| `HttpException` | Shared base class for HTTP module errors. |
| `ClientNotFoundException` | `createClient(name)` received an unknown name that is not an absolute HTTP(S) URL. |
| `MissingAccessTokenException` | A scoped request could not acquire an access token. |
| `HttpResponseError` | Generic response or selector failure. |
| `HttpJsonResponseError` | JSON parsing failure or non-OK JSON response. |
| `ServerSentEventResponseError` | Invalid SSE response, such as a non-OK status, unreadable body, or incorrect content type. |

Native fetch errors may also surface, including abort and network errors.

## Cross-bundle error handling

Each HTTP module error class exposes an `.is(error)` structural guard. Prefer these guards to `instanceof` when a portal and application may bundle separate copies:

```ts
import {
  HttpException,
  MissingAccessTokenException,
} from '@equinor/fusion-framework-module-http/errors';

try {
  await client.json('/items', { scopes: ['api.read'] });
} catch (error) {
  if (MissingAccessTokenException.is(error)) {
    console.error('Sign in before retrying the scoped request.', error.scopes);
  } else if (HttpException.is(error)) {
    console.error(error.message);
  }
  throw error;
}
```

`HttpException.is` checks the stable `type: 'HttpException'` discriminator and standard error fields. `HttpResponseError.is` matches any `HttpException` with a `response` field, including JSON, SSE, and custom response subclasses across bundles.

Concrete guards such as `ClientNotFoundException.is`, `MissingAccessTokenException.is`, `HttpJsonResponseError.is`, and `ServerSentEventResponseError.is` narrow by their `Name` constant. `MissingAccessTokenException.is` also validates optional `scopes` as a string array.

> [!WARNING]
> These guards check error structure, not authenticity or payload validity. Validate `response` and JSON `data` separately; SSE errors expose no `data` field.

## Migration note

`ClientNotFoundException`, `MissingAccessTokenException`, and `HttpResponseError` extend `HttpException` and remain `Error` instances. JSON and SSE errors still extend `HttpResponseError`. Constructors, messages, causes, response identity, and JSON data are unchanged.

`ClientNotFoundException.name` and `HttpResponseError.name` identify their concrete classes rather than inheriting `'Error'`. Replace checks for `error.name === 'Error'` or exact prototype equality with the appropriate `.is(error)` guard. Older bundle copies without the discriminator do not pass cross-bundle guards; upgrade both host and application copies.
