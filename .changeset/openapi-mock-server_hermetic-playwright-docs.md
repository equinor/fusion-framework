---
"@equinor/fusion-openapi-mock-server": patch
---

Docs: the Playwright guide explains how to keep mock-mode runs on localhost.

- Set `FUSION_CLI_TELEMETRY_OPTOUT=1` on each `webServer` entry, because `ffc` sends telemetry by default, also in mock mode.
- Block browser egress, because the SPA page loads EDS fonts from a CDN. Use `context.route`, not `page.route`, since requests the Fusion service worker sends go through `context.route` only; or use a dead proxy.

Refs equinor/fusion-core-tasks#3302.
