# Context Provider Events, Errors, and Telemetry

## Provider events

The context module uses the framework event module when present. Events are scoped to the `ContextProvider` source.

| Event | When | Cancelable |
|---|---|---|
| `onCurrentContextChange` | Before the current context is updated. | Yes |
| `onCurrentContextChanged` | After the current context changes. | No |
| `onParentContextChanged` | Before a parent context change is mirrored locally. | Yes |
| `onSetContextResolve` | Before context resolution begins. | Yes |
| `onSetContextResolved` | After context resolution completes. | Yes |
| `onSetContextValidationFailed` | Validation fails without resolution. | No |
| `onSetContextResolveFailed` | Resolution fails with an error. | No |

```ts
modules.event.addEventListener('onCurrentContextChanged', (event) => {
  console.log('previous:', event.detail.previous);
  console.log('next:', event.detail.next);
});
```

## Search errors

`FusionContextSearchError` is exported from `@equinor/fusion-framework-module-context/errors.js` for search-related failures:

```ts
import { FusionContextSearchError } from '@equinor/fusion-framework-module-context/errors.js';

try {
  await modules.context.queryContextAsync('project');
} catch (error) {
  if (error instanceof FusionContextSearchError) {
    console.error(error.title, error.description);
  }
}
```

## Operational telemetry

When host telemetry is registered, each queued `setCurrentContext` task reports one `fusion.context.select.duration` outcome. Each resolution attempt reports `fusion.context.resolve.duration`, whether it comes from selection, a direct `resolveContext`/`resolveContextAsync` call, a configured item resolver, or the lookup behind `setCurrentContextById`.

Validation failure with resolution disabled reports a `failure` reason of `validation`. A listener veto reports `cancelled` with reason `listener`. Superseded tasks, caller unsubscription, and provider disposal are also cancelled. Re-setting the current item without validation is skipped and reports nothing.

Context ids, titles, and values are not exported. A synchronous resolver factory failure is recorded and rethrown without changing the error object. See [Operational telemetry](../../telemetry/docs/operational-telemetry.md).
