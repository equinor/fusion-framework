---
"@equinor/fusion-framework-cookbook-app-react-mock-playwright": patch
---

Run the Playwright suite in parallel and keep it on localhost.

- Runtime overrides now use `?scope=session` through `context.request`, after a mock user is selected.
- Both `webServer` entries set `FUSION_CLI_TELEMETRY_OPTOUT=1`, and the browser uses a dead proxy for non-loopback hosts such as the EDS font CDN.
- A new spec checks that one browser context's override does not reach another context.
