---
title: Widget module
description: Load, configure, render, and dispose widgets in a Fusion Framework host.
category: Module
tag:
  - widget
  - module
  - micro-frontend
---

<ModuleBadge module="modules/widget" package="@equinor/fusion-framework-module-widget" />

`@equinor/fusion-framework-module-widget` loads independently hosted UI units from widget
manifests and exposes them through `WidgetModuleProvider`. The portal or application host
owns the rendering container and lifecycle.

```mermaid
flowchart LR
  Config["Host configuration"] --> Provider["WidgetModuleProvider"]
  Provider --> Widget["Widget instance"]
  Widget --> Manifest["Resolve manifest and config"]
  Widget --> Script["Import script module"]
  Script --> Host["Host renders and disposes"]
```

> [!TIP]
> **For newcomers:** Enable the module in the host, create a widget by name, and render the
> loaded script into a host-owned element.

## Widget module reference

The package README below documents `enableWidgetModule`, provider and widget APIs,
configuration, lifecycle events, typed errors, and telemetry.

<!-- @include: @repo/packages/modules/widget/README.md -->

For host-side setup, see [Portal widgets](../../guide/portal/widget/README.md). For
application-hosted widget concepts, see [Widgets in an app](../../guide/app/widget.md).

> [!NOTE]
> **For experts:** The module requires `@equinor/fusion-framework-module`; event, HTTP, and
> service-discovery modules are optional peers. The host controls when instances are
> disposed.

## FAQ

### What does `enableWidgetModule` do?

It registers the widget module with the framework configurator. The initialized provider
then creates and manages widget instances.

### Who renders the imported widget script?

The host. A widget's script exposes a render function; the host passes the element and
framework context, then runs the returned cleanup when removing the widget.

### Is a widget the same as an app?

No. Apps use the portal's active-app lifecycle. Widgets are smaller independent UI units
that a host can render alongside other content.
