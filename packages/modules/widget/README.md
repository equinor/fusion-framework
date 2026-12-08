# `@equinor/fusion-framework-module-widget`

`@equinor/fusion-framework-module-widget` loads remote Fusion widgets by fetching a manifest, importing the widget script, and preparing its host-facing render contract. Use it when an application hosts independently deployed widget micro-frontends. Do not use it as a general-purpose module loader for arbitrary untrusted scripts.

## Widget loading lifecycle

```mermaid
flowchart LR
  A["getWidget(key)"] --> B["Fetch manifest"]
  B --> C["Import script entry point"]
  C --> D["initialize() emits manifest and script"]
  D --> E["Host calls a render export"]
  E --> F["Host retains cleanup callback"]
  F --> G["Widget.dispose()"]
  G --> H["Unsubscribe widget resources"]
```

The module loads resources; the host decides where and when to render them and must call the render function's cleanup callback when unmounting.

## Install

```sh
pnpm add @equinor/fusion-framework-module-widget
```

## Enable and load a widget

```ts
import { enableWidgetModule } from '@equinor/fusion-framework-module-widget';

enableWidgetModule(configurator);

const modules = await configurator.initialize();
const widget = modules.widget.getWidget('my-widget');

const subscription = widget.initialize().subscribe({
  next: ({ manifest, script }) => {
    console.log(`Loaded ${manifest.name} ${manifest.version}`);
    // The host can render with script.renderWidget or another render export.
  },
  error: (error) => reportWidgetFailure(error),
});
```

The host can select a widget version or tag when calling `getWidget(key, { type, value })`. The initialization observable completes after the manifest and script are available.

> [!TIP]
> **For newcomers:** Enable the module, get a widget by its key, and subscribe to `initialize()` to load its manifest and script. Keep the widget instance for as long as it is mounted.

## Render and release

The imported script exposes `default`, `renderWidget`, `renderIcon`, and `render` functions. Each takes a host element and render arguments and returns a cleanup function. Retain that function and invoke it when removing the widget. Also unsubscribe the initialization subscription and call `widget.dispose()` when the widget instance is no longer needed.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-widget` | `enableWidgetModule`, `WidgetModuleConfigurator`, `WidgetModuleProvider`, `IWidgetModuleProvider`, `WidgetModuleConfig`, widget manifest/config/script types | Enable and use widget loading |
| `@equinor/fusion-framework-module-widget/errors.js` | `WidgetManifestLoadError`, `WidgetConfigLoadError`, `WidgetScriptModuleError` | Handle typed loading failures |

The manifest identifies a widget by name, version, asset path, and entry point. The script module supplies the host render functions; the host retains and invokes the cleanup callback returned by the selected render function.

| API | Result |
|---|---|
| `getWidget(key, args?)` | New widget instance |
| `getWidgetManifest(key, args?)` | Observable manifest |
| `getWidgetConfig(key, args?)` | Observable configuration |
| `widget.initialize()` | Observable `{ manifest, script, config }` |
| `widget.dispose()` | Release widget-owned subscriptions |

The optional event module reports manifest, script, and initialization lifecycle events. Optional telemetry records stage outcomes with validated widget identity; it does not capture widget configuration bodies.

## Version selection and failure types

`getWidget` accepts an optional `{ type: 'version' | 'tag', value }` selector that is forwarded to the widget API. A manifest and its script are loaded for that selected widget version.

| Error class | Failure boundary |
|---|---|
| `WidgetManifestLoadError` | Manifest request; HTTP 401 maps to `unauthorized`, 404 to `not_found` |
| `WidgetConfigLoadError` | Config request; HTTP 401 maps to `unauthorized`, 404 to `not_found` |
| `WidgetScriptModuleError` | Dynamic script import |

Other HTTP failures map to the error type `unknown`. Import the classes from `@equinor/fusion-framework-module-widget/errors.js` and branch on their `type` property instead of parsing messages.

The script render exports are `default`, `renderWidget`, `renderIcon`, and `render`. The manifest's `entryPoint` is imported relative to its `assetPath` and the configured client base import URL.
`WidgetManifest` and `WidgetConfig` are public types; `WidgetScriptModule` describes the remote module's expected render exports and cleanup return value.
Manifest and imported script values are retained in the `Widget` state and reused by later calls unless a caller requests a forced refresh.
`getManifest(true)`, `getConfig(true)`, and `getWidgetModule(true)` request fresh values; the default arguments reuse cached state when available.
`getWidgetModuleAsync(allow_cache?)` provides a promise interface; pass `false` to force a new import and wait for its result.
`initialize()` is subscription-driven: each subscription starts a load attempt and can be canceled independently by unsubscribing.

> [!NOTE]
> **For experts:** The module's default client resolves the `apps` service through HTTP or service discovery. The HTTP module is required at initialization; event and telemetry modules are optional.

## FAQ

### Does this module require HTTP and service discovery?

It requires the HTTP module. Its default client first uses an `apps` HTTP client and otherwise resolves `apps` through service discovery.

### Can I pass a custom widget client without HTTP?

The configurator still resolves the HTTP module when building configuration. A custom `IClient` changes manifest/config transport, but does not bypass that initialization requirement.

### What if a widget manifest or script cannot load?

The initialization observable errors. Handle the error at the host boundary; errors subtypes are available from `/errors.js`.

### Who cleans up the mounted UI?

The host owns the function returned by a script render export. Call it when unmounting, then dispose the `Widget` instance and unsubscribe any active initialization.

### Is there an in-memory `/mock` entry point?

No. The package exports only the root entry point and `/errors.js`. Stub the `IClient` boundary or control the HTTP/service-discovery responses in tests.

## Further reading

- [Widget loading, rendering, and cleanup](./docs/widget-lifecycle.md)
- [Loading errors and lifecycle events](./docs/widget-lifecycle.md#loading-errors-and-events)
