# Bookmark component context and customization

`@equinor/fusion-framework-react-components-bookmark` provides a ready-made bookmark panel and
context. It does not configure bookmark persistence; the host supplies an
`IBookmarkProvider` from the configured module.

> [!IMPORTANT]
> `BookmarkProvider` does not enable persistence. The host supplies the configured `IBookmarkProvider`; without it, descendants render but bookmark actions have no live provider.

## `BookmarkProvider` props

The component accepts optional `provider`, `currentApp` (`{ appKey, name? }`), and
`currentUser` (`{ id, name? }`) props, plus children. A provider enables the create, edit, import,
and share UI. Without one, children still render, but no live bookmark provider is available.

## Read component context

`useBookmarkComponentContext()` is exported for descendants that need the supplied UI actions. Its
context contains the optional provider and current identities, `showCreateBookmark()`,
`showEditBookmark(bookmarkId)`, and `addBookmarkToClipboard(bookmarkId)`. Call the hook only below
`BookmarkProvider`.

The provider mounts the create and import dialogs, mounts an edit dialog for the selected bookmark,
and shows a temporary snackbar after a URL is copied. The share action adds `bookmarkId` to the
current URL.

## Loading and errors

`Bookmark` derives a loading state from the provider's `status$`, then renders the grouped list or a
no-bookmarks message. It does not expose a public error prop or a separate read-error state. Keep
provider failure reporting in the app/module layer; do not represent a failed request as an empty
bookmark collection.

For custom presentation, use `@equinor/fusion-framework-react-app/bookmark` or
`@equinor/fusion-framework-react-module-bookmark` instead of depending on unexported component
internals.
