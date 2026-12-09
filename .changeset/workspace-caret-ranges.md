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

Replace exact `workspace:*` runtime dependency pins with `workspace:^` caret ranges so published packages resolve to a single shared framework instance when consumers upgrade (including on `next` pre-releases).

Fixes https://github.com/equinor/fusion-framework/issues/5910
