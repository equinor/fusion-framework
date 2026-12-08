# Bookmark portal hooks

The `/portal` subpath of `@equinor/fusion-framework-react-module-bookmark` exports
`useBookmarkNavigate` and `useHasBookmark`. These hooks target a host or portal with bookmark,
navigation, and context modules in its Fusion framework.

## Navigate when the current bookmark changes

`useBookmarkNavigate({ resolveAppPath })` listens for current-bookmark changes. The callback maps an
`appKey` to a pathname; the hook navigates there and synchronizes the bookmark's context. It removes
the `bookmarkId` query parameter from the preserved search string.

```tsx
const resolveAppPath = useCallback((appKey: string) => `/apps/${appKey}`, []);
useBookmarkNavigate({ resolveAppPath });
```

Keep both the callback and its containing options object stable. The hook installs a listener in a
layout effect whose dependencies include the options object and the module providers.

> [!WARNING]
> Recreating `resolveAppPath` or its options object on each render tears down and reinstalls the bookmark listener. Memoize both values to avoid unnecessary subscription churn.

## Check whether bookmark creation is available

`useHasBookmark({ provider? })` reports whether a payload creator has been registered. Without an
explicit provider, it reads the `bookmark` module from `useFrameworkModule`. The value becomes true
after `onBookmarkPayloadCreatorAdded` is observed and the provider reports `canCreateBookmarks`.

The hook is a capability indicator, not a loading/error result. It starts as `false`; make sure the
module provider is in the same framework context and use other module-level status/error reporting
for configuration failures.
