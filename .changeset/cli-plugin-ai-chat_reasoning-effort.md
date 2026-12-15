---
"@equinor/fusion-framework-cli-plugin-ai-chat": minor
---

`ffc ai chat` passes `--reasoning-effort` to the chat model, so you can tune reasoning models, for example `ffc ai chat --chat-model gpt-6.1-sol --reasoning-effort high`. Supported values depend on the deployment; `gpt-6.1-sol` rejects `none`.
