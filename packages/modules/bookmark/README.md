# `@equinor/fusion-framework-module-bookmark`

Bookmark module for saving and restoring application state in Fusion Framework. It provides bookmark creation, updates, deletion, favourites, an active bookmark, and payload generation.

Use this package when an application needs user-managed, server-backed snapshots of its state. Do not use it as a general-purpose application store or for state that should remain private to a single component.

```mermaid
flowchart LR
  setup["enableBookmark"] --> config["BookmarkModuleConfigurator"]
  config --> provider["BookmarkProvider"]
  provider --> client["IBookmarkClient"]
  provider --> state["Current bookmark and bookmark list"]
  provider --> events["Provider lifecycle events"]
  state --> app["Application state"]
  app --> payload["Payload generators"]
  payload --> provider
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-bookmark
```

## Quick start

Enable the module in an application or framework configurator:

```ts
import { enableBookmark } from '@equinor/fusion-framework-module-bookmark';

export const configure = (configurator) => {
  enableBookmark(configurator);
};
```

After initialization, create a bookmark and observe the active one:

```ts
const bookmark = await modules.bookmark.createBookmarkAsync({
  name: 'My Bookmark',
  payload: { filters: { status: 'active' } },
});

await modules.bookmark.setCurrentBookmarkAsync(bookmark.id);
modules.bookmark.currentBookmark$.subscribe((current) => {
  console.log('Active bookmark:', current?.id ?? null);
});
```

> [!TIP]
> **For newcomers:** Enable the module first. Use `createBookmarkAsync` for a simple promise-based create, or `createBookmark` when you want to compose the operation as an observable.

## Core concepts

| Concept | Meaning |
|---|---|
| `BookmarkProvider` | Runtime API for bookmark operations, active bookmark state, and provider events. |
| `BookmarkModuleConfigurator` | Builder for the client, source system, filters, parent, and resolvers. |
| `BookmarkPayloadGenerator` | Callback that adds or transforms payload fields during create and update. |
| Source system | Identifies the system that owns or creates a bookmark. |
| Filters | Optional application and context filters for bookmark queries. |

`BookmarkProvider` exposes `currentBookmark$`, `bookmarks$`, `status$`, and `errors$`. Its operation methods provide observable inputs; the concrete provider also has async convenience methods such as `createBookmarkAsync` and `setCurrentBookmarkAsync`.

| Task | Provider operation |
|---|---|
| Fetch one or all bookmarks | `getBookmark(id)`, `getAllBookmarks()` |
| Create, update, or delete | `createBookmark(args)`, `updateBookmark(id, updates)`, `deleteBookmark(id)` |
| Select or clear the active bookmark | `setCurrentBookmark(bookmarkOrIdOrNull)` |
| Manage favourites | `addBookmarkToFavorites(id)`, `removeBookmarkAsFavorite(id)`, `isBookmarkInFavorites(id)` |

## Add application state to a bookmark

Register a payload generator during the owning component or module's setup. The generator receives an Immer draft; mutate it in place. Call the returned teardown function when the owner is disposed.

```ts
const removeGenerator = modules.bookmark.addPayloadGenerator((payload, initial) => {
  payload.savedAt = new Date().toISOString();
  payload.counter = (initial?.counter ?? 0) + 1;
});
```

The provider reports `canCreateBookmarks` as true only when at least one payload generator is registered. See [Provider API](./docs/provider-api.md) for update options, client customization, events, and errors.

## Package exports

| Import path | Contents |
|---|---|
| `@equinor/fusion-framework-module-bookmark` | Configurator, provider, module, types, and `enableBookmark` |
| `@equinor/fusion-framework-module-bookmark/mock` | `enableBookmarkMock` and in-memory test configuration |

> [!NOTE]
> **For experts:** The provider owns API-backed bookmark state and parent/context resolution. Register payload generators only for state that belongs in a persisted bookmark, and unregister them with their owner.

## FAQ

### Does this package persist arbitrary application state automatically?

No. The application supplies payload data, commonly through a `BookmarkPayloadGenerator`, and the provider sends it through the configured bookmark client.

### How do I clear the current bookmark?

Call `setCurrentBookmark(null)`. Its async counterpart is `setCurrentBookmarkAsync(null)`.

### What happens if a payload generator is removed?

The returned teardown removes that generator. Tie it to the lifecycle of the component or module that registered it.

### Can I use a different bookmark backend?

Yes. Implement `IBookmarkClient` and pass it through `BookmarkModuleConfigurator.setClient`; see [Provider API](./docs/provider-api.md).

### How can I test without calling the bookmark service?

Use `enableBookmarkMock` from the `/mock` subpath. The mock replaces the client while preserving real provider flows; see [Testing](./docs/testing.md).

## Further reading

- [Provider API and configuration](./docs/provider-api.md)
- [Testing with the in-memory client](./docs/testing.md)
- [Operational telemetry](./docs/telemetry.md)
