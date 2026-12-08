# State module operational telemetry

This guide describes the bounded operational records emitted by `@equinor/fusion-framework-module-state` when host telemetry is available.

## Provider lifecycle and operations

`IStateProvider` extends `TelemetryConnectable`. `StateProvider` uses a child scope labeled `state` and closes it during provider disposal. Older custom telemetry providers without `scope()` use a lazily loaded operational-record fallback.

Each public storage operation emits one duration metric:

| Provider calls | Operation label |
|---|---|
| `getItem` | `get` |
| `getAllItems` | `list` |
| `storeItem`, `storeItems` | `store` |
| `removeItem`, `removeItems` | `remove` |
| `clear` | `clear` |

Records use names such as `fusion.state.store.duration` and include an item `count` for bulk operations. Storage results containing per-item errors count as failures with reason `storage-error`. The state method still returns its normal `StorageResult`; telemetry does not replace the storage contract.

## Synchronization health windows

The PouchDB sync observer keeps local counters and emits bounded summaries rather than forwarding every replication event:

```mermaid
flowchart LR
  A["PouchDB sync events"] --> B["One-minute local window"]
  B --> C["First status transition"]
  B --> D["First error of each type"]
  B --> E["Activity counters"]
  E --> F["Emit summary when window closes"]
```

- `fusion.state.sync-status` reports the first transition into each status during a window.
- `fusion.state.sync-error` reports the first error of each type during a window.
- `fusion.state.sync-activity` summarizes status changes, changes, polls, skipped polls, completions, errors, and current status.

Activity is emitted when a later event arrives after the window ends, and on disconnect or disposal. Quiet windows emit nothing.

## Privacy boundary

State keys, values, operation arguments, and error messages are not exported. Synchronization is summarized without per-document or per-revision records. Use the `@equinor/fusion-framework-module-telemetry` operational telemetry guide for shared lifecycle records and export configuration.
