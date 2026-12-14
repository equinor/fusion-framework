---
"@equinor/fusion-framework-module-ai": patch
---

Change the default chat model of `useModel()` from `gpt-5.1-chat` to `gpt-6-luna`.

`gpt-5.1-chat` is being retired from the Fusion AI service. Calls to `useModel()` without a model name now use `gpt-6-luna`. To keep a specific model, pass it explicitly, for example `useModel('gpt-6.1-sol')`. GPT-6 deployments reject function tools on Chat Completions unless `reasoning_effort` is `none`; if you bind tools to the default model, set reasoning to `none` in your call options.
