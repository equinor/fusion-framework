---
title: "@equinor/fusion-framework-app"
description: "Application foundation package for the Fusion Framework"
category: "Application"
tag:
  - app
  - core
  - foundation
  - modules
  - framework
  - typescript
---

Configuration and initialization layer for Fusion applications.

Use this package to set up application modules, configure HTTP clients, integrate
with service discovery, enable bookmarks, and wire up telemetry — all with a
single `configureModules` call.

> **Most Fusion apps should use `@equinor/fusion-framework-react-app` instead.**
> This lower-level package is for framework-agnostic or advanced scenarios.

```mermaid
flowchart LR
  portal["Parent Fusion runtime"] --> args["{ fusion, env }"]
  args --> factory["configureModules(callback)"]
  factory --> config["AppConfigurator"]
  config --> graph["Application module graph"]
  graph --> instance["AppModulesInstance"]
```

## Documentation

| Topic | Description |
|---|---|
| [Configure HTTP Clients](docs/http-clients.md) | Named clients from app config, service discovery, and explicit registration, plus resolution priority |
| [Enable Bookmarks](docs/bookmarks.md) | Registering the bookmark module via `enableBookmark` |
| [Testing](docs/testing.md) | The `/mock` entry point: `mockAppModules`, `AppMockConfigurator`, and `enableAppManifestMock` |

## Installation

```sh
pnpm add @equinor/fusion-framework-app
```

## Quick Start
```typescript
import type { AppModuleInitiator } from '@equinor/fusion-framework-app';
import { enableState } from '@equinor/fusion-framework-app/enable-state';

const configure: AppModuleInitiator = (configurator) => {
    enableState(configurator);
};
```

> [!TIP]
> **For newcomers:** Use `configureModules` when you need the framework-agnostic initializer; a React application should start with `@equinor/fusion-framework-react-app`.

## Key Concepts

### Parent authentication

Portal-hosted apps inherit the parent auth provider through `fusion.modules`. Custom authentication
is an explicit override; see [Authentication inheritance and overrides](./docs/authentication.md).

| Concept | Description |
|---|---|
| `configureModules` | Factory function that creates an async initializer for application modules. |
| `AppConfigurator` | Internal configurator created by `configureModules`; registers default modules (`event`, `http`, `msal`) and reads endpoint config. |
| `IAppConfigurator` | Public interface for the configurator, used when typing configuration callbacks. |
| `AppModuleInitiator` | Callback signature accepted by `configureModules` for user-supplied setup. |
| `AppEnv` | Environment descriptor containing the app manifest, config, and optional basename. |
| `enableBookmark` | Helper to enable the bookmark module (import from `@equinor/fusion-framework-app/enable-bookmark`). |
| `mockAppModules` | Runs the real module pipeline against deterministic fakes for tests (import from `@equinor/fusion-framework-app/mock`). |

## API Surface

### `configureModules(cb?)`

Returns an async initializer `(args: { fusion, env }) => Promise<AppModulesInstance>`.

The optional callback receives an `IAppConfigurator` and the Fusion/env args,
giving you access to:

- **`configurator.configureHttpClient(name, options)`** — register a named HTTP client with explicit base URI and scopes.
- **`configurator.configureHttp(...)`** — low-level HTTP module configuration.
- **`configurator.useFrameworkServiceClient(serviceName, options?)`** — register a client resolved via Fusion service discovery.
- **`configurator.configureAppIdentification(options)`** — control the `x-fusion-app*` headers that identify the app to backend telemetry. See [App Identification Headers](docs/http-clients.md#app-identification-headers).

### Sub-path Exports

| Export path | What it provides |
|---|---|
| `@equinor/fusion-framework-app` | `configureModules`, `AppConfigurator`, `IAppConfigurator`, all type aliases |
| `@equinor/fusion-framework-app/enable-state` | `enableState` helper |
| `@equinor/fusion-framework-app/enable-bookmark` | `enableBookmark` function |
| `@equinor/fusion-framework-app/mock` | `mockAppModules`, `AppMockConfigurator`, `enableAppManifestMock` |

## Configure HTTP Clients

The `AppConfigurator` can register named HTTP clients from several sources —
application config endpoints, service discovery, or explicit registration —
and you retrieve one at runtime with `framework.modules.http.createClient(name)`.

See [Configure HTTP Clients](docs/http-clients.md) for auto-registration from
`app.config.ts`, explicit registration, and resolution priority when a client
is configured in more than one place.

## Enable Bookmarks

The bookmark module allows applications to save and restore application state.

> **Important:** Import `enableBookmark` from the app-level package, not from
> `@equinor/fusion-framework-module-bookmark` directly.

See [Enable Bookmarks](docs/bookmarks.md) for payload generator cleanup behavior.

## Testing

Use `@equinor/fusion-framework-app/mock` to exercise the real app module pipeline with external
boundaries replaced by deterministic fakes. See [Testing](docs/testing.md) for setup and options.

## Exported types

| Type | Purpose |
|---|---|
| `AppEnv` | App environment containing manifest, config, basename, and optional props. |
| `AppModuleInitiator` / `AppModuleInit` | Configuration callback and initializer types. |
| `AppModuleInitArgs` | Arguments passed to the returned initializer. |
| `AppRenderFn` | Callback signature for rendering an app into a DOM element. |
| `AppManifest` / `AppConfig` | App manifest metadata and environment-specific configuration. |
| `AppModules` / `AppModulesInstance` | Descriptors and initialized instances of the app module graph. |

> [!NOTE]
> **For experts:** The application configurator initializes a child module graph against the parent `fusion.modules`, including its inherited auth provider. It does not initialize another root `Fusion` runtime.

## Further reading

- [Fusion Framework documentation](https://equinor.github.io/fusion-framework/)
- [`@equinor/fusion-framework-react-app`](../react/app/) — React wrapper with hooks and providers
- [Authentication inheritance and overrides](./docs/authentication.md)
- [Configure HTTP clients](./docs/http-clients.md)
- [Enable bookmarks](./docs/bookmarks.md)
- [Testing](./docs/testing.md)

## FAQ

### Does this package mount a React application?

No. It configures and initializes the app's module graph. Use `@equinor/fusion-framework-react-app` for React hosting and hooks.

### Does a hosted app need to register MSAL?

Usually not. `configureModules` passes the parent Fusion modules as the initialization reference, and the app reuses the portal auth provider unless you explicitly set a custom provider.

### How are HTTP clients selected?

`AppConfigurator` can register clients from app endpoints, service discovery, or explicit configuration. The [HTTP client guide](./docs/http-clients.md) documents resolution priority.

### How should app state be shared?

Register the state module only for state that needs its documented persistence and cross-component behavior; keep component-local state local.

### Can I test without a running portal?

Yes. The `/mock` subpath provides `mockAppModules` and configurator helpers for the app initialization pipeline.
