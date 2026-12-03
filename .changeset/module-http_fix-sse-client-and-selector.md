---
"@equinor/fusion-framework-module-http": patch
---

Fix Server-Sent Events (SSE) authentication, headers, interface typing, and chunked stream parsing:

- Route `HttpClient.sse$()` through `fetch$()` so `HttpClientMsal` merges `defaultScopes` and subclass `fetch$()` overrides apply, while restricting automatic `defaultScopes` attachment in `HttpClientMsal.fetch$()` to requests that resolve to the client's configured origin.
- Only set `Accept: text/event-stream` and `Cache-Control: no-cache` when not already provided by the caller, and stop sending `Content-Type: text/event-stream` and the forbidden `Connection: keep-alive` header.
- Declare `sse$` on the `IHttpClient` interface (already implemented on `HttpClient`; standalone custom mocks implementing `IHttpClient` directly without extending `HttpClient` should include `sse$`).
- Parse SSE lines incrementally in `createSseSelector()` across `ReadableStream` chunks (including split multi-byte UTF-8 sequences, `\n`, `\r\n`, and bare `\r` line endings), discard comment lines without unbounded buffering, flush trailing buffered events at end-of-stream, and concatenate multi-line `data:` fields with `\n` before invoking `dataParser`.

Fixes #6148
