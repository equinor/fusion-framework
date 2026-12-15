---
"@equinor/fusion-framework-cli-plugin-ai-base": minor
---

Add a `--reasoning-effort <effort>` option (`FUSION_AI_REASONING_EFFORT`) to commands that use `includeChat`. It accepts `none`, `minimal`, `low`, `medium`, `high` or `xhigh` and has no default, so the deployment's own default applies when it's omitted. `AiOptions` and `AiOptionsSchema` gain an optional `reasoningEffort` field.
