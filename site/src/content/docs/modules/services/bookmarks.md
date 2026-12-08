---
title: Bookmarks service API
description: Use the typed BookmarksApiClient exposed by the Fusion services module.
category: Module
tag:
  - bookmarks
  - service API
  - HTTP
---

# Bookmarks service API

The bookmarks service client is part of `@equinor/fusion-framework-module-services`.
It handles bookmark metadata, payloads, updates, deletion, and favourites. This service API
is distinct from the [bookmark module](/modules/bookmark/), which coordinates application
state and active-bookmark behavior.

```mermaid
flowchart LR
  App["Application"] --> Services["@equinor/fusion-framework-module-services"]
  Services --> Client["BookmarksApiClient"]
  Client --> Api["Bookmarks service"]
  BookmarkModule["Bookmark module"] --> Client
```

> [!TIP]
> **For newcomers:** Use the bookmark module when saving app state. Use
> `BookmarksApiClient` for direct, typed access to the underlying bookmark service API.

## API client reference

<!-- @include: @repo/packages/modules/services/src/bookmarks/README.md -->

> [!NOTE]
> **For experts:** Prefer the module's provider and configured client in a framework app.
> Construct a low-level client only when you own the `IHttpClient` boundary.

## FAQ

### Is this the same as `@equinor/fusion-framework-module-bookmark`?

No. The services package exposes API operations. The bookmark module manages app payload
generators, active bookmark state, host resolvers, and lifecycle events.

### Which API version does the included example use?

The canonical service README shows the supported API version and method signatures for the
bookmarks service.
