# Bookmark Provider API

`BookmarkProvider` is the runtime API exposed by `@equinor/fusion-framework-module-bookmark`. Configure it with `enableBookmark`, then use its observables or async convenience methods to manage saved application state.

## Configure the module

```ts
enableBookmark(configurator, (builder) => {
  builder.setSourceSystem({ identifier: 'my-app-id', name: 'My Application' });
  builder.setFilter('application', true);
  builder.setFilter('context', true);
});
```

The configurator can also set a custom `IBookmarkClient`, parent provider, context resolver, and application resolver. With no explicit values, it resolves those from the parent framework where available.

## Create, update, and delete

The provider's operations return observable inputs. The concrete `BookmarkProvider` also exposes promise convenience methods such as `createBookmarkAsync`.

```ts
const created = await bookmarkProvider.createBookmarkAsync({
  name: 'My Bookmark',
  payload: { filters: { status: 'active' } },
});

await bookmarkProvider.updateBookmarkAsync(created.id, {
  name: 'Updated Bookmark',
});
await bookmarkProvider.deleteBookmarkAsync(created.id);
```

`BookmarkCreateArgs` omits `contextId` and `sourceSystem`, which the provider resolves, while allowing an explicit `appKey`. `BookmarkUpdateOptions.excludePayloadGeneration` skips registered payload generators when the caller already supplies the full payload.

## Payload generators

`addPayloadGenerator` registers a callback that runs sequentially during create and update. The callback receives the accumulated Immer draft and the original payload; mutate the draft in place. Its returned teardown function unregisters the generator. `canCreateBookmarks` is true only when at least one generator is registered.

```ts
const unregister = bookmarkProvider.addPayloadGenerator((payload, initial) => {
  payload.savedAt = new Date().toISOString();
  payload.counter = (initial?.counter ?? 0) + 1;
});
```

> [!NOTE]
> **For experts:** Call the returned `unregister` function when a payload generator should stop contributing before the provider is disposed.

## Current bookmark and favourites

`currentBookmark` and `currentBookmark$` expose the active bookmark. `setCurrentBookmark` accepts a bookmark object, bookmark id, or `null` to clear it. The provider also supports `addBookmarkToFavorites`, `removeBookmarkAsFavorite`, and `isBookmarkInFavorites`.

## Provider events

`on(eventName, callback)` returns an unsubscribe function. The provider emits before/after events for current-bookmark changes, create, update, delete, and favourite changes. Before-events are cancelable; the `onBookmarkPayloadCreatorAdded` event reports generator registration. See `BookmarkProviderEvents` for the event map.

## Custom client and errors

Implement `IBookmarkClient` and pass it to `BookmarkModuleConfigurator.setClient` to use another backend. `BookmarkProviderError` represents high-level provider failures. `BookmarkFlowError` identifies failures inside store flows and retains the originating request action. Provider errors are also available through `errors$`.

The client contract includes `getAllBookmarks`, `getBookmarkById`, `getBookmarkData`, `setBookmarkData`, `createBookmark`, `updateBookmark`, `deleteBookmark`, `addBookmarkToFavorites`, `removeBookmarkFromFavorites`, and `isBookmarkFavorite`. Client methods return `ObservableInput` values; the provider owns state updates and event handling around those requests.
