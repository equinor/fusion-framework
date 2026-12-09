# Widget Initialization Lifecycle

`configureWidgetModules` creates an async initializer for a Fusion widget. The portal calls that initializer with `WidgetRenderArgs`, including the existing Fusion runtime and the widget environment.

## Initialization order

1. A `WidgetConfigurator` registers the widget's standard modules.
2. The initializer creates a child telemetry configuration linked to the parent telemetry provider.
3. The optional callback configures HTTP clients, authentication, service bindings, and custom modules.
4. The configurator initializes modules against `args.fusion.modules`.
5. The initializer returns `WidgetModulesInstance` for the widget runtime.

If the callback rejects, startup capture reports the failure and the original error is rethrown. No exporter is created by the widget package. The package does not currently dispatch a widget-loaded event.

## Registering a custom module

Use the generic module parameter when adding an application-specific module:

```ts
import { configureWidgetModules } from '@equinor/fusion-framework-widget';
import myModule from './my-module.js';

export default configureWidgetModules<[typeof myModule]>((configurator) => {
  configurator.addConfig({ module: myModule });
});
```

The portal owns the widget runtime lifetime. Keep subscriptions and other resources within their owning module or UI lifecycle, and clean them up when the widget is unloaded.
