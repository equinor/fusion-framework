---
"@equinor/fusion-framework-module-http": patch
---

Fix Server-Sent Events (SSE) authentication, headers, interface typing, and chunked stream parsing:

- Route `HttpClient.sse$()` through `fetch$()` so `HttpClientMsal` merges `defaultScopes` and subclass `fetch$()` overrides apply.
- Only set `Accept: text/event-stream` and `Cache-Control: no-cache` when not already provided by the caller, and stop sending `Content-Type: text/event-stream` and the forbidden `Connection: keep-alive` header.
- Declare `sse$` on the `IHttpClient` interface.
- Buffer incomplete frames and multi-byte UTF-8 sequences across `ReadableStream` chunks in `createSseSelector()`, flush trailing buffered frames at end-of-stream, support both `\r\n` and `\n` line endings, and concatenate multi-line `data:` fields with `\n` before invoking `dataParser`.

Fixes #6148
