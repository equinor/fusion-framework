---
"@equinor/fusion-framework": patch
"@equinor/fusion-framework-app": patch
"@equinor/fusion-framework-cli": patch
"@equinor/fusion-framework-cli-plugin-ai-base": patch
"@equinor/fusion-framework-cli-plugin-ai-chat": patch
"@equinor/fusion-framework-cli-plugin-ai-index": patch
"@equinor/fusion-framework-dev-server": patch
"@equinor/fusion-framework-module-analytics": patch
"@equinor/fusion-framework-module-telemetry": patch
"@equinor/fusion-framework-module-widget": patch
"@equinor/fusion-framework-react-ag-grid": patch
"@equinor/fusion-framework-react-app": patch
"@equinor/fusion-framework-vite-plugin-spa": patch
"@equinor/fusion-framework-vitest-plugin-react-app": patch
---

Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published manifests allow package managers to deduplicate compatible versions when consumers upgrade (caret ranges let compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` dedupe, rather than guaranteeing a single instance across different prerelease tuples like `9.2.0-next.0` or across stable-only ranges that do not admit prereleases by default).

Fixes https://github.com/equinor/fusion-framework/issues/5910
