---
"@equinor/fusion-openapi-mock-server": patch
---

Docs: the Playwright guide explains how to keep mock-mode runs on localhost.

- Set `FUSION_CLI_TELEMETRY_OPTOUT=1` on each `webServer` entry, because `ffc` sends telemetry by default, also in mock mode.
- Block browser egress with `context.route`, not `page.route`. Requests the Fusion service worker sends go through `context.route` only. A dead proxy is optional.

Refs equinor/fusion-core-tasks#3302.
