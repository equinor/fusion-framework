---
"@equinor/fusion-framework-cli-plugin-ai-base": patch
---

Change the default `--chat-model` (`FUSION_AI_CHAT_MODEL`) from `gpt-5.1-chat` to `gpt-6-luna`, because `gpt-5.1-chat` is being retired from the Fusion AI service. Pass `--chat-model` to use another deployment.
