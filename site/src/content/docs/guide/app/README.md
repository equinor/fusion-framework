---
title: App development
description: Understand how Fusion applications are configured, hosted, and composed from framework modules.
category: Guide
tag:
  - app
  - React
  - modules
---

# App development

Fusion Framework applications are independently built features loaded by a portal host.
The host provides shared framework services such as authentication and service discovery;
the application registers only the modules and behavior it needs.

```mermaid
flowchart LR
  Host["Portal or development host"] --> AppAdapter["@equinor/fusion-framework-react-app"]
  AppAdapter --> Config["Application config callback"]
  Config --> Modules["Opt-in framework modules"]
  AppAdapter --> ReactApp["React application"]
  ReactApp --> Hooks["App-scoped hooks"]
```

> [!TIP]
> **For newcomers:** Start with [Getting started](./getting-started.md), then use the
> [cookbooks](./cookbooks.md) to find a focused working example.

## Choose a guide

- [Getting started](./getting-started.md) — scaffold and run a minimal application.
- [Cookbooks](./cookbooks.md) — runnable examples organized by feature.
- [Feature flags](./feature-flag.md) — configure and consume app-level flags.
- [People components](./people.md) — use person search and display components.
- [Widgets](./widget.md) — load a widget into an app or host.
- [Legacy integrations](./legacy.md) — understand migration boundaries.

> [!NOTE]
> **For experts:** The portal owns the root `@equinor/fusion-framework` instance.
> `@equinor/fusion-framework-react-app` initializes an app-scoped module graph and reuses
> host capabilities where available; do not treat an app as a second portal.

## FAQ

### Does every app configure authentication?

No. An app hosted by Fusion normally inherits the portal's `auth` module. See
[Authentication](../../modules/auth/README.md) for standalone hosts and provider choices.

### Which package bootstraps a React app?

Use `@equinor/fusion-framework-react-app` for a micro-frontend app loaded by a portal. Use
`@equinor/fusion-framework-react` when building the React host itself.

### Where do modules fit?

Modules provide capabilities such as HTTP, context, navigation, and feature flags. The app
configuration callback registers the app-specific modules before rendering.

<!-- @include: @repo/packages/react/app/README.md -->
