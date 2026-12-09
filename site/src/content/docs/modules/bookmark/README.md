---
title: Bookmark module
description: Save and restore application state through Fusion Framework bookmarks.
category: Module
tag:
  - bookmarks
  - app state
  - module
---

<ModuleBadge module="modules/bookmark" package="@equinor/fusion-framework-module-bookmark" />

<ModuleBadge module="react/modules/bookmark" package="@equinor/fusion-framework-react-module-bookmark" />

The bookmark module coordinates bookmark metadata, application payloads, and the active
bookmark. A portal host typically resolves the bookmark and selects the target app/context;
the application contributes the state it wants to save and restore.

```mermaid
sequenceDiagram
  participant Portal as "Portal host"
  participant Module as "Bookmark module"
  participant Service as "Bookmarks service"
  participant App as "Application"
  Portal->>Module: Resolve bookmark
  Module->>Service: Fetch metadata and payload
  Service-->>Module: Bookmark data
  Module-->>Portal: Current bookmark
  Portal->>App: Navigate to target app and context
  App->>Module: Contribute application state
  Module->>Service: Persist bookmark changes
```

## Bookmark module reference

The package README below is the canonical guide for `enableBookmark`, the
`BookmarkProvider`, payload generators, client configuration, events, and test mocks.

<!-- @include: @repo/packages/modules/bookmark/README.md -->

> [!TIP]
> **For newcomers:** A bookmark is not just a URL. The host resolves its app/context
> routing, while the app contributes the page-specific state that should be restored.

## React integration

The app and framework React packages expose bookmark hooks. See the package's
[React bookmark entry point](https://github.com/equinor/fusion-framework/tree/main/packages/react/app/src/bookmark)
and the [bookmark cookbook](/cookbooks/react-app-bookmark/) for runnable usage.

> [!NOTE]
> **For experts:** The module uses a provider and payload generators; configure host
> resolvers and source-system identity at the boundary. Avoid storing secrets or
> authorization decisions in bookmark payloads.

## FAQ

### Which layer creates a bookmark?

The application registers a payload generator for app-specific state; the provider
coordinates persistence and current-bookmark state. The portal may also supply host-level
resolvers.

### Does the module automatically persist all React state?

No. Register only the state the application intends to save in a bookmark.

### Where are CRUD methods and options documented?

See the included package README above for current provider methods, configuration, and
failure behavior.
