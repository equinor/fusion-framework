# @equinor/fusion-framework-module-state

## 2.1.4-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0

## 2.1.3

### Patch Changes

- Updated dependencies [0e01ec4]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 2.1.2

### Patch Changes

- 7226074: Resolve replicated app-state conflicts by preserving the winning revision, removing losing leaves, and tombstoning every live leaf during deletion. Fixes #6093.

## 2.1.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 2.1.0

### Minor Changes

- e5180fc: Report state persistence and synchronization health through host telemetry. Each
  `getItem`, `getAllItems`, `storeItem(s)`, `removeItem(s)` and `clear` call records one
  `fusion.state.<operation>.duration` outcome (`get`, `list`, `store`, `remove`,
  `clear`) with an item count. Error results returned by storage are failures with
  reason `storage-error` and a `failed` count. Synchronization is summarized in
  one-minute reporting windows: the first `sync-status` transition into each status, the
  first `sync-error` of each type, and one aggregated `sync-activity` summary per window,
  so replication polling never emits per pull. Disconnecting telemetry releases the sync
  observer, and reconnecting starts a fresh period. Keys, values, arguments and error messages are never included.
  
  Returned promises settle exactly as before, and synchronous storage errors still throw
  synchronously. The module now has a `dispose` hook that releases the provider's own
  telemetry observers; storage itself is not disposed. Custom providers opt in through the
  optional `IStateProvider.connectTelemetry` method.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency. It is loaded only when host telemetry connects, so the module still imports and runs without it; `connectTelemetry` returns a promise that resolves once the connection applies.
  
  Refs #5805, #5837.

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module@6.2.0

## 2.1.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 2.1.0-next.0

### Minor Changes

- d8b1f10: Report state persistence and synchronization health through host telemetry. Each
  `getItem`, `getAllItems`, `storeItem(s)`, `removeItem(s)` and `clear` call records one
  `fusion.state.<operation>.duration` outcome (`get`, `list`, `store`, `remove`,
  `clear`) with an item count. Error results returned by storage are failures with
  reason `storage-error` and a `failed` count. Synchronization is summarized in
  one-minute reporting windows: the first `sync-status` transition into each status, the
  first `sync-error` of each type, and one aggregated `sync-activity` summary per window,
  so replication polling never emits per pull. Disconnecting telemetry releases the sync
  observer, and reconnecting starts a fresh period. Keys, values, arguments and error messages are never included.
  
  Returned promises settle exactly as before, and synchronous storage errors still throw
  synchronously. The module now has a `dispose` hook that releases the provider's own
  telemetry observers; storage itself is not disposed. Custom providers opt in through the
  optional `IStateProvider.connectTelemetry` method.
  
  `@equinor/fusion-framework-module-telemetry` is a new optional peer dependency. It is loaded only when host telemetry connects, so the module still imports and runs without it; `connectTelemetry` returns a promise that resolves once the connection applies.
  
  Ref: #5805.

### Patch Changes

- ef9d5f3: Internal: standardize optional telemetry wiring on `TelemetryConnectable` and replace
  module-specific operational reporters with the shared telemetry handle where applicable.
  Preserve record names, outcomes, summary properties, volume budgets and navigation's
  explicit telemetry precedence. Optional peers remain lazily loaded, and disposed providers
  cannot report late outcomes.
  
  Cold app/widget loads, context resolution and bookmark requests resolve telemetry when
  subscribed, including observables created before the first telemetry connection.
  
  Refs #5837.
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0

## 2.0.8

### Patch Changes

- 84f07b7: Internal: bump the resolved `happy-dom` test dependency from `20.14.6` to `21.0.3`.

## 2.0.7

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 2.0.6

### Patch Changes

- 7b91501: Let the default app-state sync use PouchDB's standard CouchDB setup and the App State backend's server identity.
  
  - First-time users no longer get `404 Database does not exist` on every pull until their first write. PouchDB's existence check (`GET` → `404` → `PUT`) now runs, and the backend provisions the per-user database.
  - The server-root lookup (`GET {app-state}/sync/`) is forwarded, so the replication checkpoint ID uses the backend's pinned server `uuid`. Existing clients re-scan each app database once after upgrading. No data is lost.
  
  Requires an App State backend with equinor/fusion-core-services#2459 deployed. Older backends answer the setup `PUT` with `400`, which stops sync.
  
  Fixes: https://github.com/equinor/fusion/issues/984
  Ref: https://github.com/equinor/fusion-core-tasks/issues/2221

## 2.0.5

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.

## 2.0.4

### Patch Changes

- d91fde3: Internal: bump `zod` from 4.4.3 to 4.5.4.

## 2.0.3

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 2.0.2

### Patch Changes

- f663b46: Remove monorepo-level license and contribution boilerplate from the state module README.

## 2.0.1

### Patch Changes

- a5c3c40: Internal: bump `immer` from `9.0.21` to `11.1.17`. The dependency is unused in this package's source, so there is no consumer-facing behavior change.

## 2.0.0

### Major Changes

- 46f53ca: Add a `pull` option to `PouchDbSyncStorage` for controlling how remote changes are pulled during sync, switch the default storage created by `createDefaultStorage()` to use it, and expose `createDefaultStorage` itself so callers can reuse it with custom overrides.

  Previously, `PouchDbSyncStorage` always used a single bidirectional `db.sync()` connection, meaning every client kept a live `_changes` longpoll open for both push and pull. At production user counts this is a large number of concurrently open connections for a direction (pull) that's rarely needed in real time.

  The new `pull` option lets push stay live (so local writes are never delayed) while pull is scheduled instead of continuous:

  ```typescript
  new PouchDbSyncStorage({
    localDb,
    remoteDb,
    syncOptions,
    // Push stays live; pull runs once now, then every 60s, and again whenever the tab regains focus.
    pull: { mode: "interval", intervalMs: 60000, refreshOnFocus: true },
  });
  ```

  - `mode: 'live'` (default, unchanged): behaves exactly as before, via `db.sync()`.
  - `mode: 'interval'`: keeps push live via `db.replicate.to`, and replaces the live pull with one-shot `db.replicate.from` calls run on `intervalMs` (default `60000`) and, unless `refreshOnFocus: false`, whenever the document becomes visible again - regardless of whether the tab is currently visible.
  - `mode: 'visible-interval'`: the same as `'interval'`, except the timer tick is skipped entirely while the tab is hidden (via the Page Visibility API) - a backgrounded tab has no user waiting on fresh data, so there's no reason to hold a connection open or make a request for it.

  `createDefaultStorage()` now uses `pull: { mode: 'visible-interval', refreshOnFocus: true }` by default (a 60s `intervalMs`), so apps using the framework's default state storage no longer keep a continuous pull connection open per idle tab, and pause polling entirely while a tab is backgrounded.

  `createDefaultStorage` is now also exported from `@equinor/fusion-framework-module-state/default-storage`, so a caller who wants the framework's default remote-resolution behavior (service discovery, auth, the per-user CouchDB proxy) but with different `pull` scheduling can call it directly instead of reimplementing that resolution:

  ```typescript
  import { createDefaultStorage } from "@equinor/fusion-framework-module-state/default-storage";

  config.setStorage((args) =>
    createDefaultStorage(appKey, args, { intervalMs: 10000 }),
  );
  ```

  **Breaking change:** the scheduled pull dispatches a new `onStateSync.poll` event, added to the
  exported `StateSyncEventType`/`StateSyncEvent` union. Consumers with an exhaustive `switch`/`if`
  chain over `StateSyncEventType` (e.g. a `default: assertNever(event)` branch) need a new case for
  `StateSyncEvent.Poll`/`event.type === 'onStateSync.poll'`, or that check will fail to compile
  after upgrading:

  ```typescript
  // Before: exhaustive over 4 members
  switch (event.type) {
    case "onStateSync.change":
      /* ... */ break;
    case "onStateSync.complete":
      /* ... */ break;
    case "onStateSync.error":
      /* ... */ break;
    case "onStateSync.status":
      /* ... */ break;
    default:
      assertNever(event);
  }

  // After: add the new member
  switch (event.type) {
    case "onStateSync.change":
      /* ... */ break;
    case "onStateSync.complete":
      /* ... */ break;
    case "onStateSync.error":
      /* ... */ break;
    case "onStateSync.status":
      /* ... */ break;
    case "onStateSync.poll":
      /* ... */ break;
    default:
      assertNever(event);
  }
  ```

  Consumers that switch over a narrower type, or that only inspect specific event kinds (e.g. via
  `StateSyncEvent.Change.is(event)`), are unaffected.

### Patch Changes

- 55c95fa: Internal: bump `@types/uuid` from `^10.0.0` to `^11.0.0`. Type-only dependency, not re-exported from this package's public API — no consumer-facing impact.

## 1.0.0

### Major Changes

- b92698d: **🚀 Introducing the Fusion Framework State Module**

  **@equinor/fusion-framework-module-state** is a new reactive state management module with built-in synchronization capabilities and comprehensive event system for enterprise-grade applications.

  **🗄️ Synchronization Features**
  - **PouchDbSyncStorage**: Bidirectional synchronization with remote databases
  - **Real-time sync events**: Monitor sync progress, errors, and status changes
  - **Conflict resolution**: Automatic handling of concurrent data modifications
  - **Live sync options**: Configurable heartbeat, retry, and timeout settings

  **📡 Event System**
  Comprehensive event architecture for type-safe state management:

  **Event Classes:**
  - `StateEntryCreatedEvent` - Item creation tracking
  - `StateEntryUpdatedEvent` - Item modification events
  - `StateEntryDeletedEvent` - Item removal notifications
  - `StateSyncChangeEvent` - Sync data changes
  - `StateSyncCompleteEvent` - Sync operation completion
  - `StateSyncErrorEvent` - Sync failure handling
  - `StateSyncStatusEvent` - Sync status monitoring
  - `StateOperationSuccessEvent` - Successful operations
  - `StateOperationFailureEvent` - Operation failure tracking

  **Event Organization:**
  - `StateChangeEvent` - CRUD operation events
  - `StateSyncEvent` - Synchronization events
  - `StateOperationEvent` - Operation result events

  **🏗️ Core Architecture**
  - **StateProvider**: Reactive state management with observable patterns
  - **Storage Interface**: Extensible storage backends with sync capabilities
  - **Type Safety**: Comprehensive TypeScript definitions
  - **Memory Management**: Proper cleanup and disposal patterns
  - Storage and sync events are dispatched through the app's `event` module, so `onStateSync.*`
    listeners registered via `useAppModule('event').addEventListener(...)` actually fire.

### Patch Changes

- 0d6ef3a: Internal: bump `happy-dom` from `18.0.1` to `20.8.9` (dev dependency, test environment only). Resolves Dependabot security alerts for Happy DOM VM context escape / RCE, ECMAScriptModuleCompiler code injection, and fetch cross-origin cookie disclosure.
- 020d9e5: Internal: bump `uuid` from `^11.1.1` to `^14.0.1`, matching the version already used across the rest of the monorepo. Not directly imported by this package's source, so no breaking impact.
- 0d9d876: Internal: bump `uuid` from `^11.0.3` to `^11.1.1`. Resolves Dependabot security alert for a missing buffer bounds check in `uuid` v3/v5/v6 when a buffer is provided (`< 11.1.1`).
- 05586e7: Internal: bump `vitest` from `^2.0.5` to `^4.1.0` (dev dependency, test runner only), matching the version already used across the rest of the monorepo. Resolves Dependabot security alerts for the Vitest UI server arbitrary file read/execute vulnerability (`< 3.2.6`).
