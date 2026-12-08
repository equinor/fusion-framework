# `@equinor/fusion-framework-module-state`

`@equinor/fusion-framework-module-state` provides typed key-value state with asynchronous reads and writes, RxJS observation, and pluggable storage. Use it for app-owned state that should persist beyond a component's lifetime. Do not use it as a replacement for server-side authorization or as an unbounded cache for large datasets.

## State data flow

```mermaid
flowchart LR
  A["Application"] --> B["StateProvider"]
  B --> C["IStorage"]
  C --> D["PouchDB local database"]
  D --> E["observeItem / observeItems"]
  E --> A
  D -. "optional replication" .-> F["Fusion App State backend"]
```

`storeItem` and `getItem` are promise-based operations. `observeItem` and `observeItems` expose changes as observables. Storage is configured at module setup and owned by the provider lifecycle.

## Install

```sh
pnpm add @equinor/fusion-framework-module-state
```

## Configure and use default storage

```ts
import { enableStateModule } from '@equinor/fusion-framework-module-state';

enableStateModule(configurator, (builder) => {
  builder.setName('my-app');
});

const modules = await configurator.initialize();
await modules.state.storeItem({ key: 'theme', value: 'dark' });
const item = await modules.state.getItem('theme');
console.log(item?.value);
```

`setName` is required for constructing the default storage so local keys and any remote sync path are scoped to this caller. Without a name, configure an explicit storage backend with `setStorage`.

> [!TIP]
> **For newcomers:** Set a stable name to use the module's default PouchDB storage, then store a `{ key, value }` item and read it by key.

## Observe updates

```ts
const subscription = modules.state.observeItem('theme').subscribe((item) => {
  renderTheme(item?.value);
});

// Unsubscribe with the component or service that owns this observer.
subscription.unsubscribe();
```

## Storage and subpaths

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-state` | `enableStateModule`, `StateProvider`, `StateModuleConfigurator`, `StateModuleConfig`, `StateItem`, `AllowedValue`, state events, sync observers | Module setup and state API |
| `@equinor/fusion-framework-module-state/storage` | `PouchDbStorage`, `PouchDbSyncStorage`, `IStorage`, storage result and query types | Configure or implement storage |
| `@equinor/fusion-framework-module-state/default-storage` | `createDefaultStorage` | Advanced default-backend integration |
| `@equinor/fusion-framework-module-state/events` | State change, operation, error, and sync event types | Observe or handle state lifecycle events |

`PouchDbStorage` is the included general-purpose implementation. `PouchDbSyncStorage` adds replication controls; use the storage guide before customizing remote synchronization.

## State API summary

| Method | Behavior |
|---|---|
| `storeItem(item)` / `storeItems(items)` | Write one or many `{ key, value }` items |
| `getItem(key)` / `getAllItems(options?)` | Read one item or a filtered/paginated collection |
| `removeItem(keyOrItem)` / `removeItems(items)` | Delete by key |
| `clear()` | Remove all items |
| `observeItem(key, options?)` / `observeItems()` | Observe the initial value and later storage changes |

Write and delete calls return `StorageResult` values so callers can inspect per-item storage outcomes. Values must match the exported `AllowedValue` union.
Bulk operations use native storage batching when available and otherwise fall back to item-by-item operations.
`PouchDbSyncStorage` can keep pull replication live or schedule it on an interval; `visible-interval` skips pulls while the browser tab is hidden. Push remains live in these scheduled-pull modes.

| Pull mode | Behavior |
|---|---|
| `live` | Continuous bidirectional sync |
| `interval` | Live push plus scheduled pulls |
| `visible-interval` | Live push plus pulls only while the tab is visible |

> [!NOTE]
> **For experts:** With `setName`, the default creates a local namespaced PouchDB database and uses service discovery for optional App State synchronization. Supply `setStorage` to own the backend and sync policy explicitly.

## FAQ

### Does the module default to in-memory storage?

No. Provide a name to construct the default PouchDB storage, or provide an explicit `IStorage` implementation with `setStorage`.

### How do I avoid sharing state across apps?

Give each app or widget a stable, distinct name when using default storage. For custom storage, apply equivalent key or database namespacing.

### Who owns observable subscriptions and storage cleanup?

The subscriber owns its `observeItem` or `observeItems` subscription and should unsubscribe during teardown. `StateProvider` initializes storage but does not dispose it; the owner of a supplied storage backend remains responsible for its resource lifetime.

### Does synchronization require service discovery?

The default storage falls back to local-only PouchDB when the App State service cannot be resolved. Configure explicit storage to control this behavior.

### How do I test storage behavior?

Use a test storage implementation or the documented PouchDB test setup. Do not assume a shared remote backend is reset between tests.

## Further reading

- [CRUD usage, errors, and testing](./docs/usage.md)
- [Storage adapters and synchronization](./docs/storage.md)
- [State events](./docs/events.md)
- [Operational telemetry](./docs/operational-telemetry.md)
- [API reference](./docs/api-reference.md)
- [Performance guidance](./docs/performance.md)
