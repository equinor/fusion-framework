# @equinor/fusion-framework-react-module-bookmark

`@equinor/fusion-framework-react-module-bookmark` provides React hooks for the Fusion bookmark
module. Use it when a component needs the current bookmark or module provider; application code can
also use the app-facing `@equinor/fusion-framework-react-app/bookmark` entry point. The underlying
`@equinor/fusion-framework-module-bookmark` owns bookmark configuration and persistence.

```mermaid
flowchart TD
    Host["Fusion app or module host"] --> Module["Configured bookmark module"]
    Module --> Hook["useBookmarkProvider or useCurrentBookmark"]
    Hook --> State["Current bookmark and provider operations"]
    State --> Component["React component"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-module-bookmark
```

React 18 or 19 and `@types/react` 18 or 19 are peer dependencies. The package also expects the
Fusion module and React module-context packages as peers.

## Read and select the current bookmark

The bookmark module must be enabled in the host and available in the current React module context.
`useCurrentBookmark` observes the current value and provides a setter for an ID, bookmark object, or
`null`.

```tsx
import { useCurrentBookmark } from '@equinor/fusion-framework-react-module-bookmark';

export function CurrentBookmarkLabel() {
  const { currentBookmark, setCurrentBookmark } = useCurrentBookmark();
  return (
    <section>
      <p>{currentBookmark?.name ?? 'No bookmark selected'}</p>
      <button type="button" onClick={() => setCurrentBookmark(null)}>Clear</button>
    </section>
  );
}
```

The hook's result has no loading or error fields. Handle asynchronous provider operations in the
component that starts them, and do not infer a read error from a missing current bookmark.

> [!TIP]
> **For newcomers:** Use `useCurrentBookmark` for the selected bookmark. Reach for `useBookmark`
> only when maintaining code that still needs its legacy collection operations.

## Public exports

| Export | Purpose |
| --- | --- |
| `useCurrentBookmark` | Observe or set the current bookmark; accepts a payload generator or options with `payloadGenerator` and `provider`. |
| `useBookmarkProvider` | Return the current `IBookmarkProvider`, or `undefined` if the bookmark module is unavailable. |
| `useBookmark` | Legacy hook exposing current bookmark, bookmark list, and provider operations. It is deprecated. |
| `enableBookmark` | Configure/enable the underlying module from this entry point. |
| `bookmarkWithDataSchema` | Bookmark module schema helper. |
| `Bookmark`, `Bookmarks`, `BookmarkData`, `BookmarkModule`, `BookmarkProvider`, `BookmarkPayloadGenerator` | Types re-exported from the module package. |

The `/portal` entry point exports `useBookmarkNavigate` and `useHasBookmark`. `useBookmarkNavigate`
requires a `resolveAppPath(appKey)` callback and reacts to current-bookmark changes by navigating
and applying the bookmark context. Keep that callback stable to avoid resubscribing on each render.

## Select a provider explicitly

Reusable UI can use `useCurrentBookmark({ provider })` when it is given an `IBookmarkProvider`
instead of resolving the provider from the module context. The same options object accepts
`payloadGenerator`; the hook registers it for the provider and cleans it up with the React lifecycle.
If the provider is optional, check it before performing provider operations.

The legacy `useBookmark` includes the `bookmarks` collection and promise-based operations such as
`getAllBookmarks`, `getBookmarkById`, `createBookmark`, and `deleteBookmarkById`. Those helpers are
deprecated; prefer the module provider's current API for new code.

The hook's `setCurrentBookmark` accepts a bookmark object, bookmark ID, or `null` to clear the
selection. `useCurrentBookmark` can also receive a payload generator directly as its first argument
or through the `{ payloadGenerator, provider }` options object.

`useBookmarkProvider()` resolves the `bookmark` module key and may return `undefined` if the module
is unavailable in the current React scope. Do not call provider methods until this capability has
been established.

## Hook and subscription lifecycle

`useCurrentBookmark` registers its optional payload generator in a layout effect and removes it when
the provider or generator changes or the component unmounts. Pass a stable callback (for example
with `useCallback`) so renders do not repeatedly replace the generator. `useBookmark` also registers
and cleans up its optional generator, but its broader imperative API is deprecated.

> [!NOTE]
> **For experts:** `useBookmarkProvider` can return `undefined`; the current bookmark setter requires
> a provider. The `/portal` navigation hook also needs a stable `resolveAppPath` function.

## FAQ

### Does this package configure bookmark storage?

It re-exports `enableBookmark`, but storage and lifecycle are owned by the underlying bookmark
module and host configuration.

### How do I represent loading or errors?

`useCurrentBookmark` does not expose loading or error state. For async operations, use local state
around the returned promise and catch failures at the call site.

### Are payload generators cleaned up?

Yes. The hook registers them through a React layout effect and returns the provider cleanup.

### Should new code use `useBookmark`?

Prefer `useCurrentBookmark` for application code. `useBookmark` is marked deprecated in source.

## Further reading

- [Portal navigation and bookmark presence](./docs/portal.md)
- [Bookmark module configuration](../../../modules/bookmark/README.md)
- [App bookmark hooks](../../app/docs/bookmark.md)
