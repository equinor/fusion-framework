---
"@equinor/fusion-framework-module-http": patch
---

Fix streaming response abort propagation and Fetch-standard request option validation in `HttpClient`.

- Keep caller `AbortSignal` and `client.abort()` wired to unread streaming `Response.body` reads after `client.fetch()` resolves on response headers, while still aborting pre-header requests when `fetch$()` is unsubscribed.
- Extend `requestInitSchema` so `requestValidationOperator` accepts standard Fetch `HeadersInit` tuples (`[string, string][]`), `body: null`, `ArrayBufferView` bodies (such as `Uint8Array`), empty `referrerPolicy`, and nullable `signal` without logging `Invalid request options`.

Ref #6150
