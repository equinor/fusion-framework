---
title: App module
description: Load and manage Fusion applications from a portal or other framework host.
category: Module
tag:
  - application
  - manifest
  - app loading
---

<ModuleBadge module="modules/app" package="@equinor/fusion-framework-module-app" />

`@equinor/fusion-framework-module-app` is the host-side module for discovering and loading
Fusion applications. It resolves app manifests and configuration, imports the application
script, tracks the active application, and coordinates its initialized modules.

```mermaid
sequenceDiagram
  participant Host as "Portal host"
  participant AppModule as "AppModuleProvider"
  participant Service as "Fusion app service"
  participant App as "Loaded application"
  Host->>AppModule: setCurrentApp(appKey)
  AppModule->>Service: Resolve manifest and config
  Service-->>AppModule: Manifest and config
  AppModule->>AppModule: Import app script
  AppModule-->>Host: Initialize app
  Host->>App: Mount app render function
```

## App module reference

The canonical package README below describes `enableAppModule`, `AppModuleProvider`, the
`App` lifecycle, configuration, typed failures, and testing. It is the source of truth for
the current API.

<!-- @include: @repo/packages/modules/app/README.md -->

> [!TIP]
> **For newcomers:** The portal enables this module to switch between applications. An
> application loaded by the portal normally does not enable its own app loader.

## Lifecycle and event sources

The source-backed examples below show the framework and app event definitions and the
development portal's app loader:

### Framework app events

@[code](@packages/modules/app/src/events.ts)

### App instance events

@[code](@packages/modules/app/src/app/events.ts)

### Development portal loader

@[code](@packages/dev-portal/src/AppLoader.tsx)

> [!NOTE]
> **For experts:** The module is designed around one active application at a time. Use the
> widget module for independently loaded UI that must coexist with the active app.

## FAQ

### Does this module render React components?

No. It loads an app script and coordinates its lifecycle. The loaded app owns its render
function; see [App development](../../guide/app/).

### Can multiple apps be active at once?

The module manages one current app. Use the widget module when multiple independently
rendered UI units need to coexist.

### Which package should app code import?

App code uses `@equinor/fusion-framework-react-app`. The host uses
`@equinor/fusion-framework-module-app` to load and manage apps.
