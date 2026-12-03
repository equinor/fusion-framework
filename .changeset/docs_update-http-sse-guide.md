---
"@equinor/fusion-framework-docs": patch
---

Update the HTTP Server-Sent Events guide to reflect `HttpClient.sse$()` routing through `fetch$()`, updated default headers (removing `Connection: keep-alive` and preserving caller `Accept`/`Content-Type`), and incremental chunked/CRLF/multi-line SSE parsing.

Fixes #6148
