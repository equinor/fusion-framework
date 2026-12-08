---
title: Widgets in a Fusion app
description: Understand the widget module and its role in composing independently loaded UI.
category: Guide
tag:
  - widget
  - micro-frontend
  - app
---

# Widgets in a Fusion app

Widgets are independently loaded UI units that a host can render alongside an application.
The framework-agnostic `@equinor/fusion-framework-module-widget` package owns widget
manifest, configuration, script, and lifecycle handling. React hosts can render the loaded
widget through the script module's render contract.

```mermaid
flowchart LR
  Host["Portal or app host"] --> Module["@equinor/fusion-framework-module-widget"]
  Module --> Manifest["Resolve widget manifest"]
  Manifest --> Script["Import widget script"]
  Script --> Render["Render into host element"]
  Render --> Cleanup["Dispose on host teardown"]
```

> [!TIP]
> **For newcomers:** Use a widget when a host needs to compose a smaller independently
> delivered UI. Use the app loader when switching the portal's active application.

## Enable and load a widget

`enableWidgetModule` and `WidgetModuleProvider` are exported by
`@equinor/fusion-framework-module-widget`:

```ts
import { enableWidgetModule } from '@equinor/fusion-framework-module-widget';

enableWidgetModule(configurator);

const provider = modules.widget;
const widget = provider.getWidget('my-widget');

widget.initialize().subscribe({
  next: ({ manifest, script }) => {
    const cleanup = script.renderWidget(hostElement, { fusion, env: { manifest } });
  },
  error: (error) => console.error('Widget initialization failed', error),
});
```

The module README covers configuration, lifecycle errors, events, and optional peer
dependencies. See [Widget module reference](/modules/widget/) and the
[widget-specific portal guide](/guide/portal/widget/).

> [!NOTE]
> **For experts:** The widget package is framework-agnostic. It does not expose a React
> `Widget` component from `@equinor/fusion-framework-react-app`; the host configures the
> module and mounts the script's render function.

## FAQ

### Does the widget module create the React host?

No. It resolves and initializes the widget. The host owns the DOM element and calls the
script's rendering function.

### Can I create multiple widget instances?

Yes. The widget provider creates a `Widget` instance per call to `getWidget`.

### When should I use an app instead?

Use an app for a portal-managed application with an app manifest, app configuration, and
active-app lifecycle. Use a widget for a smaller embeddable UI.
