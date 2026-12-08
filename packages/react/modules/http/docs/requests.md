# HTTP requests from React

`useHttpClient(name)` from `@equinor/fusion-framework-react-module-http` returns a client created
from the configured Fusion HTTP module. A missing HTTP module or client key is a setup error, not
an empty response.

## Choose Promise or Observable methods

| Method | Return style | Use |
| --- | --- | --- |
| `fetch(path, init?)` | `Promise<T>` | One request with promise-based UI state. |
| `json<T>(path, init?)` | `Promise<T>` | One request parsed as JSON. |
| `fetch$(path, init?)` | RxJS observable | Compose or cancel the request through subscription lifecycle. |
| `json$<T>(path, init?)` | RxJS observable | Observable JSON response. |
| `blob(path, init?)` | `Promise<T>` | Blob-oriented response. |

`fetchAsync` and `jsonAsync` are deprecated aliases. The observable methods do not start a request
until subscribed.

> [!TIP]
> **For newcomers:** Use Promise methods for a single request; choose the observable methods when subscription lifecycle or stream composition is useful.

## Handle request state and cancellation

Keep `loading`, result, and error state in the component or query layer that starts the request.
Pass an `AbortSignal` in the request init and abort it during effect cleanup; do not assume the hook
aborts requests automatically. Treat HTTP response errors and JSON parsing errors distinctly with
`HttpResponseError` and `HttpJsonResponseError` where appropriate.

Configure authentication, base URI, selectors, and request/response handlers in the underlying HTTP
module. The React hook only resolves the named client. Application code can use
`@equinor/fusion-framework-react-app/http` for the same hook.
