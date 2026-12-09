---
title: Portal widgets
description: Configure and host independently loaded Fusion Framework widgets.
category: Guide
tag:
  - portal
  - widget
  - micro-frontend
---

# Portal widgets

The portal is responsible for loading and rendering widget scripts. The
`@equinor/fusion-framework-module-widget` module resolves widget manifests, imports their
scripts, and manages widget instances; the host supplies the DOM element and calls the
script's rendering contract.

```mermaid
flowchart LR
  Portal["Portal host"] --> WidgetModule["@equinor/fusion-framework-module-widget"]
  WidgetModule --> Provider["WidgetModuleProvider"]
  Provider --> Instance["Widget instance"]
  Instance --> Script["Loaded script module"]
  Script --> Render["Render into host element"]
```

## Enable the widget module

Use the framework-agnostic module in the portal's configuration:

```ts
import { enableWidgetModule } from '@equinor/fusion-framework-module-widget';

enableWidgetModule(configurator);
```

The initialized provider is available as `modules.widget`. Call
`provider.getWidget(name)` to create a widget instance, then subscribe to
`widget.initialize()` to load its manifest, configuration, and script. The script's
`renderWidget` function mounts into the host-owned element; dispose the widget and any
render cleanup when the host no longer needs it.

> [!TIP]
> **For newcomers:** A widget does not mount itself into the page. The portal owns the
> container element and decides when the widget is loaded, rendered, and disposed.

See the [Widget module reference](../../../modules/widget/README.md) for provider methods,
manifest resolution, configuration, events, and error handling. For application-hosted
widgets, see [Widgets in an app](../../app/widget.md).

> [!NOTE]
> **For experts:** Widgets are not apps. Use the app module for a portal's active
> application lifecycle; use widgets for smaller independently rendered units that may
> coexist in a host.

## FAQ

### Does `@equinor/fusion-framework-react` export a `<Widget>` component?

The widget loading contract is provided by
`@equinor/fusion-framework-module-widget`. A host uses the loaded script's rendering
function; check the package's current React entry points before adopting any wrapper.

### How are widgets identified?

The host asks `WidgetModuleProvider.getWidget(name)` for a named widget, then the module
resolves its manifest and script.

### Who owns teardown?

The host owns the widget instance and must dispose it when the widget is removed. Also run
any cleanup function returned by the widget renderer.
