# Bookmark Module Testing

Import `enableBookmarkMock` from `@equinor/fusion-framework-module-bookmark/mock` to replace the external `IBookmarkClient` with an in-memory implementation. The real configurator, provider, and store flows still run.

```ts
import { enableBookmarkMock } from '@equinor/fusion-framework-module-bookmark/mock';

enableBookmarkMock(configurator, (builder) => {
  builder.setBookmarks([
    {
      id: 'bookmark-1',
      name: 'My Bookmark',
      appKey: 'my-app',
      payload: {},
      created: new Date(),
      createdBy: { id: 'mock-user', name: 'Mock User' },
    },
  ]);
  builder.setCurrentBookmark('bookmark-1');
  builder.setFavorite('bookmark-1', true);
});
```

The mock starts with no bookmarks or favourites and no current bookmark. `setBookmarks` seeds items, `setCurrentBookmark` selects a seeded bookmark for initialization, and `setFavorite` seeds favourite state. CRUD and favourite operations continue through the real provider flows.

The builder's `setClient` remains available; an explicit call replaces the in-memory client. If the `app` or `context` modules are absent, deterministic fallback resolvers satisfy the bookmark config schema. A real app or context module takes precedence when present.
