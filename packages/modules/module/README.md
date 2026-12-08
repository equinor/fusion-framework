# `@equinor/fusion-framework-module`

`@equinor/fusion-framework-module` provides the module contracts and lifecycle orchestrator used by Fusion Framework. Use it to author modules or compose a module set; ordinary application code usually consumes a host package such as `@equinor/fusion-framework-react` instead.

## Architecture and lifecycle

```mermaid
flowchart LR
  A["Register modules and callbacks"] --> B["Configure"]
  B --> C["Post-configure"]
  C --> D["Initialize modules"]
  D --> E["Post-initialize"]
  E --> F["Run plugins"]
  F --> G["Use module providers"]
  G --> H["Dispose providers and plugin resources"]
```

The configurator owns composition and lifecycle ordering. A module descriptor owns its configuration builder and provider creation; providers own runtime resources and should release them from `dispose`.

## Install

```sh
pnpm add @equinor/fusion-framework-module
```

## Define and initialize a module

This minimal module has no configuration phase. `ModulesConfigurator.initialize()` returns a modules object keyed by each module's `name`.

```ts
import {
  ModulesConfigurator,
  type Module,
} from '@equinor/fusion-framework-module';

type Greeter = { greet(name: string): string };

const greeterModule = {
  name: 'greeter',
  initialize: () => ({
    greet: (name: string) => `Hello, ${name}!`,
  }),
} satisfies Module<'greeter', Greeter, void>;

const configurator = new ModulesConfigurator<[typeof greeterModule]>([greeterModule]);
const modules = await configurator.initialize();
modules.greeter.greet('Ada');
```

> [!TIP]
> **For newcomers:** A module is a named descriptor. Its `initialize` hook creates the runtime provider that appears under the same name in the initialized modules map.

## Module composition patterns

### Configure a module

`addConfig({ module, configure })` registers a callback against that module's descriptor. The descriptor's `configure` factory creates its typed builder; the callback uses that module's public setters. Setter names belong to the module being configured, not this core package.

### Declare and wait for dependencies

Initialization may run concurrently. Inside `initialize`, use `hasModule` to test for an optional module and `requireInstance(name, timeout?)` to await a registered dependency. A missing required module rejects the promise.

```ts
initialize: async ({ requireInstance, hasModule }) => {
  const http = await requireInstance('http');
  const telemetry = hasModule('telemetry')
    ? await requireInstance('telemetry')
    : undefined;
  return new MyProvider(http, telemetry);
},
```

Use `postInitialize` when wiring needs every initialized provider; its `modules` argument is the complete module map. `registerPlugin` is for host-level side effects after module initialization. Return a teardown callback or disposable object from a plugin so the configurator can clean it up.

### Provider resources

Extend `BaseModuleProvider` when a provider needs package-version handling and subscription teardown. Import it from `@equinor/fusion-framework-module/provider`. Register subscriptions and other teardown logic using the protected `_addTeardown` method; the framework calls `dispose()` as part of module disposal.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module` | `Module`, `ModulesConfigurator`, `BaseConfigBuilder`, `ConfigBuilderCallback`, `initializeModules`, `SemanticVersion`, `ModuleConfigBuilder` | Module contracts and common configuration/lifecycle APIs |
| `@equinor/fusion-framework-module/provider` | `IModuleProvider`, `BaseModuleProvider`, `BaseModuleProviderCtorArgs` | Provider contract and base implementation |
| `@equinor/fusion-framework-module/configurator` | `ModulesConfigurator`, configurator interfaces, `RequiredModuleTimeoutError`, `createPlugin`, plugin and lifecycle event types | Advanced composition and lifecycle events |
| `@equinor/fusion-framework-module/plugins` | `createPlugin`, `FrameworkPlugin` and related plugin types | Typed plugin callbacks and teardown |

`ModuleConfigBuilder` is retained for compatibility; prefer `BaseConfigBuilder` for new module configurators.

> [!NOTE]
> **For experts:** `ModulesConfigurator` runs setup phases in order, initializes modules concurrently, and exposes `requireInstance` for dependencies. Use `postInitialize` or a plugin for wiring that needs the complete module map.

## FAQ

### Do modules initialize in registration order?

No. Initialization is concurrent. Use `requireInstance` for a dependency rather than relying on array order.

### Where should I connect two initialized providers?

Use `postInitialize` when the module owns the relationship and needs the complete `modules` map. Use a registered plugin for host-owned wiring.

### Who disposes providers and plugins?

Dispose the initialized module set through its configurator. The configurator invokes module disposal hooks and plugin teardowns; module providers should release owned subscriptions and resources from `dispose`.

### When should I use a subpath import?

Use `/provider` for `BaseModuleProvider` and `/plugins` for plugin APIs. `/configurator` exposes advanced configurator APIs; most consumers can import from the root entry point.

### How should lifecycle behavior be tested?

Test a module through `ModulesConfigurator` and assert both the initialized provider behavior and teardown. For module-specific mocks, prefer the package's own `/mock` entry point when available.

## Further reading

- [Module concepts](./docs/concepts.md)
- [Lifecycle phases](./docs/lifecycle.md)
- [Configuration](./docs/configuration.md)
- [Cross-module dependencies](./docs/cross-module-deps.md)
- [Plugins and teardown](./docs/plugins.md)
- [Module events](./docs/events.md)
- [Authoring modules](./docs/authoring-modules.md)
- [Common mistakes](./docs/common-mistakes.md)
