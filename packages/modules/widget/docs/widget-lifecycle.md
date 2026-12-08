# Widget loading, rendering, and cleanup

This guide covers the lifecycle ownership contract of `@equinor/fusion-framework-module-widget`.

## What `initialize()` loads

`WidgetModuleProvider.getWidget(name, args?)` creates an uninitialized `Widget`. Subscribe to `widget.initialize()` to fetch the manifest and import the script module. The observable emits `{ manifest, script, config }` and completes when those resources are ready.

The current initialization result includes a placeholder config object with empty `environment` and `endpoints`; it does not fetch the widget configuration endpoint as part of `initialize()`. `getConfig()` and the provider's `getWidgetConfig()` are separate APIs when the config endpoint is needed.

```mermaid
sequenceDiagram
  participant Host
  participant Widget
  participant API as "Widget API"
  participant Script as "Remote script"
  Host->>Widget: getWidget(name)
  Host->>Widget: initialize().subscribe()
  Widget->>API: fetch manifest
  API-->>Widget: manifest
  Widget->>Script: dynamic import(entryPoint)
  Script-->>Widget: render exports
  Widget-->>Host: manifest, script, config
  Host->>Script: renderWidget(element, args)
  Script-->>Host: cleanup callback
```

## Render the script module

`WidgetScriptModule` exposes `default`, `renderWidget`, `renderIcon`, and `render`. Each render function receives a host `HTMLElement`, a `WidgetRenderArgs` object (`fusion` and `env`), and optional props. It returns a `VoidFunction` that releases the mounted UI.

```ts
const widget = modules.widget.getWidget('my-widget');
let cleanup: VoidFunction | undefined;

const subscription = widget.initialize().subscribe({
  next: ({ manifest, script }) => {
    cleanup = script.renderWidget(hostElement, {
      fusion: hostFusion,
      env: { manifest },
    });
  },
  error: (error) => reportWidgetFailure(error),
});

function unmountWidget(): void {
  subscription.unsubscribe();
  cleanup?.();
  widget.dispose();
}
```

The host owns the render cleanup function. `Widget.dispose()` only releases the widget's internal subscriptions and in-flight work; it does not call the remote script's render cleanup automatically.

> [!WARNING]
> Call the cleanup returned by `renderWidget`; `Widget.dispose()` does not unmount
> remote-script UI.

## Select a widget version or tag

`getWidget(name, args?)` accepts an optional selector:

```ts
const versionedWidget = modules.widget.getWidget('my-widget', {
  type: 'version',
  value: '2.1.0',
});
```

Use `{ type: 'tag', value: '...' }` when the backend's widget registry resolves a tag.

## HTTP and service-discovery setup

`WidgetModuleConfigurator` resolves the HTTP module while building its configuration. The default client uses a registered `apps` HTTP client when present; otherwise it asks service discovery to create the `apps` client. A custom `IClient` supplied with `setClient` does not bypass the HTTP module requirement.

## Loading errors and events

Import errors from `@equinor/fusion-framework-module-widget/errors.js`:

- `WidgetManifestLoadError`
- `WidgetConfigLoadError`
- `WidgetScriptModuleError`

Manifest and config HTTP errors map 401 to `unauthorized`, 404 to `not_found`, and other failures to `unknown`. When the event module is enabled, widget lifecycle events such as `onWidgetManifestLoaded`, `onWidgetScriptFailure`, and `onWidgetInitialized` are dispatched on the framework event provider.

## Telemetry and disposal

When host telemetry is connected, widget stages report `fusion.widget.load-manifest.duration`, `fusion.widget.load-config.duration`, `fusion.widget.import.duration`, and `fusion.widget.load.duration`. A failure adds one sanitized `.failure` exception; initialization unsubscription is a cancelled outcome.

Stages still in progress at `widget.dispose()` are cancelled with reason `unloaded`; module disposal uses reason `disposed`. A disposed widget reports no further operations. Records contain only validated `widgetKey` and `widgetVersion`; configuration bodies, scripts, and render props are not exported.

Unsubscribe the initialization stream and call `widget.dispose()` when the widget instance is no longer needed. Call the render cleanup callback separately, because the remote script owns the mounted UI's teardown contract.

> [!NOTE]
> **For experts:** Disposal cancels pending widget stages, but mounted UI cleanup
> remains a separate host-owned resource.
