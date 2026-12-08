# @equinor/fusion-framework-react-components-bookmark

`@equinor/fusion-framework-react-components-bookmark` supplies ready-made bookmark UI for a Fusion
React application: a bookmark list with filtering/grouping and create, edit, import, and share
interactions. Use it when the application wants the provided interface; use the React app bookmark
hooks or `@equinor/fusion-framework-react-module-bookmark` for custom UI and lower-level access.

```mermaid
flowchart TD
    Module["Configured bookmark provider"] --> Provider["BookmarkProvider"]
    App["Current app and user identity"] --> Provider
    Provider --> Modals["Create, edit, and import dialogs"]
    Provider --> List["Bookmark list, filtering, and grouping"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-components-bookmark
```

Peer dependencies include React 18 or 19, `styled-components` 6, and the EDS core, icons, and
utilities packages.

## Render the bookmark panel

The application supplies the bookmark provider and identity from its configured Fusion context.
`Bookmark` shows its loading and empty states. `BookmarkProvider` accepts optional props for
compatibility, but a live `provider` is needed for bookmark operations.

```tsx
import {
  Bookmark,
  BookmarkProvider,
} from '@equinor/fusion-framework-react-components-bookmark';
import type { IBookmarkProvider } from '@equinor/fusion-framework-module-bookmark';

type BookmarkPanelProps = {
  provider?: IBookmarkProvider;
  currentApp?: { appKey: string; name?: string };
  currentUser?: { id: string; name?: string };
};

export function BookmarkPanel({ provider, currentApp, currentUser }: BookmarkPanelProps) {
  if (!provider) return <p role="alert">Bookmark service is not available.</p>;
  return (
    <BookmarkProvider provider={provider} currentApp={currentApp} currentUser={currentUser}>
      <Bookmark />
    </BookmarkProvider>
  );
}
```

The component does not expose a separate error prop for bookmark reads. If the underlying provider
can fail, the application must own the relevant error reporting; do not treat a loading fallback as
an error state.

> [!TIP]
> **For newcomers:** Use `BookmarkProvider` around `Bookmark`; pass the provider that belongs to
> the current app and user.

## Common UI actions

Descendants can use `useBookmarkComponentContext` to open the create dialog, select a bookmark for
editing, or copy a bookmark URL. The hook is intended for code under `BookmarkProvider`; its context
type is not a separate public export.

| Action | Context method |
| --- | --- |
| Open the create flow | `showCreateBookmark()` |
| Open edit for a bookmark | `showEditBookmark(bookmarkId)` |
| Copy a URL containing the bookmark ID | `addBookmarkToClipboard(bookmarkId)` |

`BookmarkProvider` owns the create, edit, and import modal state. Keep it around the whole panel so
the list and any action controls share one context.

The built-in list filters bookmark names and groups bookmarks for display. It does not expose a
public grouping hook or a public prop for supplying custom list groups; use module hooks when the
application needs a fully custom list.

## Exports and common patterns

| Export | Purpose |
| --- | --- |
| `Bookmark` | Renders bookmark groups, search/filter controls, loading, and empty content. |
| `BookmarkProvider` | Supplies bookmark component context and create/edit/import modals. |
| `useBookmarkComponentContext` | Reads the component context from a descendant of `BookmarkProvider`. |

Use the module package or app `/bookmark` subpath to configure and access bookmark state. This
package focuses on presentation and does not enable the bookmark module itself.

> [!NOTE]
> **For experts:** Keep the component provider in the same React tree as its consumers. Its clipboard
> action adds a `bookmarkId` query parameter to the current URL.

## FAQ

### Does `BookmarkProvider` configure the bookmark module?

No. Enable and configure the underlying module in the Fusion app or host. This provider supplies UI
context and modal state.

### Does the list show loading and empty states?

Yes. `Bookmark` renders loading while fetching and a no-bookmarks message for an empty result.

### How are provider errors rendered?

This component's public API has no error prop. Keep error reporting in the application or provider
layer rather than assuming an error state is included in the list.

### Can I use the hooks without this UI?

Yes. Use `@equinor/fusion-framework-react-app/bookmark` for app-scoped hooks or
`@equinor/fusion-framework-react-module-bookmark` for module-level hooks.

## Further reading

- [Bookmark UI context and customization](./docs/customization.md)
- [React bookmark module](../../modules/bookmark/README.md)
- [React app bookmark hooks](../../app/docs/bookmark.md)
