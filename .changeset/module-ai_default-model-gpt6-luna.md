---
"@equinor/fusion-framework-module-ai": minor
---

Change the default chat model of `useModel()` from `gpt-5.1-chat` to `gpt-6-luna`, and add a `reasoningEffort` option to `useModel()`.

`gpt-5.1-chat` is being retired from the Fusion AI service. Calls to `useModel()` without a model name now use `gpt-6-luna`. To keep a specific model, pass it explicitly, for example `useModel('gpt-6.1-sol')`.

GPT-6 deployments reject function tools on Chat Completions unless `reasoning_effort` is `none`, and LangChain drops reasoning call options for these deployment names. If you bind tools to `gpt-6-luna`, create the model with the new option:

```ts
const model = ai.useModel('gpt-6-luna', { reasoningEffort: 'none' });
const withTools = model.bindTools(tools);
```

`reasoningEffort` is sent as `reasoning_effort` on every request made by that model client. `ModelStrategy.createModel` accepts the same options as an optional second argument.
