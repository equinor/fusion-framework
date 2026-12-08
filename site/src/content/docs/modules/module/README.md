---
title: Module System
description: Core module system — contracts, base classes, and orchestration logic for every Fusion Framework module.
category: Module
tag:
  - module
  - core
---

<ModuleBadge module="modules/module" package="@equinor/fusion-framework-module" />

Core module system for Fusion Framework. This package defines the contracts, base classes, and orchestration logic that every Fusion Framework module depends on.

A Fusion application is assembled from **modules**. Each module owns a slice of runtime capability — an HTTP client, an auth provider, a context selector — and exposes it through a typed **provider** instance. The **`ModulesConfigurator`** drives the lifecycle that wires modules together: configure → initialize → plugin → dispose.

```mermaid
flowchart TD
    Consumer["Application / Framework"]
    Configurator["ModulesConfigurator"]
    ModA["Module A - e.g. http"]
    ModB["Module B - e.g. auth"]
    ModC["Module C - e.g. context"]
    Instance["ModulesInstance"]

    Consumer -->|addConfig| Configurator
    Configurator -->|configure + initialize| ModA
    Configurator -->|configure + initialize| ModB
    Configurator -->|configure + initialize| ModC
    ModA --> Instance
    ModB --> Instance
    ModC --> Instance
    Instance -->|returned to| Consumer
```

## Installation

```sh
pnpm add @equinor/fusion-framework-module
```

> [!TIP]
> **For newcomers:** A module describes how a capability is configured and initialized; a
> provider is the live instance that consumers use after initialization.

## Quick Start

```typescript
import {
  ModulesConfigurator,
  type Module,
  BaseConfigBuilder,
  type ConfigBuilderCallback,
} from '@equinor/fusion-framework-module';
import { BaseModuleProvider } from '@equinor/fusion-framework-module/provider';

interface GreeterConfig { greeting: string }

class GreeterConfigurator extends BaseConfigBuilder<GreeterConfig> {
  setGreeting(cb: ConfigBuilderCallback<string>) { this._set('greeting', cb); }
}

class GreeterProvider extends BaseModuleProvider {
  constructor(private config: GreeterConfig, args: ConstructorParameters<typeof BaseModuleProvider>[0]) {
    super(args);
  }
  greet(name: string) { return `${this.config.greeting}, ${name}!`; }
}

const greeterModule: Module<'greeter', GreeterProvider, GreeterConfigurator> = {
  name: 'greeter',
  configure: () => new GreeterConfigurator(),
  initialize: async ({ config, hasModule, requireInstance, ref }) => {
    const resolved = await config.createConfigAsync({ config: {}, hasModule, requireInstance, ref });
    return new GreeterProvider(resolved, { version: '1.0.0' });
  },
};

const configurator = new ModulesConfigurator();
configurator.addConfig({
  module: greeterModule,
  configure: (builder) => builder.setGreeting(() => 'Hello'),
});

const modules = await configurator.initialize();
console.log(modules.greeter.greet('World')); // Hello, World!
```

## Documentation

| Document | Description |
|---|---|
| [Concepts](./docs/concepts.md) | Mental model — what a module, provider, and configurator are |
| [Lifecycle](./docs/lifecycle.md) | The five phases: configure, post-configure, initialize, post-initialize, dispose |
| [Authoring Modules](./docs/authoring-modules.md) | Step-by-step guide for writing a new module |
| [Configuration](./docs/configuration.md) | How `BaseConfigBuilder`, `_set`, and `ConfigBuilderCallback` work |
| [Cross-Module Dependencies](./docs/cross-module-deps.md) | `requireInstance`, `postInitialize`, optional deps, circular dep avoidance |
| [Plugins](./docs/plugins.md) | `registerPlugin`, `createPlugin`, plugin teardown, and host-level side effects |
| [Events and Observability](./docs/events.md) | `configurator.event$`, `ModuleEvent`, telemetry patterns |
| [Common Mistakes](./docs/common-mistakes.md) | Pitfalls — accessing modules early, missing `await`, no timeout, circular deps |

## Exports

### Main Entry Point (`@equinor/fusion-framework-module`)

| Export | Kind | Description |
|---|---|---|
| `Module` | type | Interface describing a module's structure and lifecycle hooks |
| `AnyModule` | type | Generic module constraint used where a module's concrete types are not yet known |
| `ModulesConfigurator` | class | Orchestrates configure → initialize → plugin → dispose for a set of modules |
| `IModulesConfigurator` | interface | Public contract for the modules configurator |
| `IModuleConfigurator` | interface | Descriptor for registering a single module with lifecycle hooks |
| `BaseConfigBuilder` | class | Abstract config builder with dot-path targeting and async callbacks |
| `ConfigBuilderCallback` | type | Callback signature used by config builder setters |
| `ConfigBuilderCallbackArgs` | type | Arguments passed to config builder callbacks |
| `ModuleConfigType` | type | Extracts the config builder type from a `Module` |
| `ModuleType` | type | Extracts the provider type from a `Module` |
| `initializeModules` | function | Convenience wrapper around `configurator.initialize()` |
| `SemanticVersion` | class | Extended `SemVer` with a `satisfies()` method |
| `ModuleConsoleLogger` | class | Styled console logger with module-name prefix |

### Configurator Sub-path (`@equinor/fusion-framework-module/configurator`)

| Export | Kind | Description |
|---|---|---|
| `ModuleConfiguratorEventBaseName` | const | Shared `ModuleConfigurator` base segment for configurator lifecycle event names |
| `ModuleConfiguratorEventName` | object | Map of `ModuleConfigurator.{name}.{state}` event names for filtering `event$` without hard-coded strings |

### Provider Sub-path (`@equinor/fusion-framework-module/provider`)

| Export | Kind | Description |
|---|---|---|
| `IModuleProvider` | interface | Contract every module provider must satisfy |
| `BaseModuleProvider` | class | Abstract base with version, subscription management, and dispose |
| `BaseModuleProviderCtorArgs` | type | Constructor arguments for `BaseModuleProvider` |

### Plugins Sub-path (`@equinor/fusion-framework-module/plugins`)

| Export | Kind | Description |
|---|---|---|
| `createPlugin` | function | Creates a named plugin callback for stable lifecycle diagnostics |
| `FrameworkPluginArgs` | type | Arguments passed to inline plugin callbacks: initialized modules and optional ref |
| `FrameworkPluginCallback` | type | Callback accepted by `IModulesConfigurator.registerPlugin` |
| `FrameworkPluginTeardown` | type | Cleanup callback or disposable object returned by a plugin |
| `FrameworkPluginRegistration` | type | Plugin return type: teardown or `undefined` |
| `FrameworkPlugin` | interface | Named plugin callback returned by `createPlugin` |
| `FrameworkPluginInitializer` | type | Developer-facing callback signature used by `createPlugin` |

> [!NOTE]
> **For experts:** `ModulesConfigurator` owns orchestration and dependency resolution. Keep
> module configuration declarative and defer provider access until the initialization
> lifecycle makes dependencies available.

## FAQ

### When should I create a new module?

Create one when a reusable runtime capability needs a typed configuration/provider
boundary. Host-specific optional behavior may fit better as a plugin.

### When can a module require another provider?

During the supported initialization phases, use the lifecycle's dependency-resolution
callbacks such as `requireInstance`. Do not capture another provider before the module
graph has initialized.

### How is a provider cleaned up?

The configurator owns module disposal. Implement module/provider teardown for subscriptions
and resources the module itself created.

### Where are advanced lifecycle details documented?

See the linked concepts, lifecycle, authoring, configuration, dependency, plugin, events,
and common-mistakes guides above.
