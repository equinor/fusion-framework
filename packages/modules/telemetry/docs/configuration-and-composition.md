# Telemetry configuration and provider composition

This guide covers the public `ITelemetryConfigurator` options and parent/child delivery for `@equinor/fusion-framework-module-telemetry`.

## Configure the provider

Pass `enableTelemetry(configurator, { configure })` during module setup. The callback receives the telemetry configurator when the module initializes.

| Method | Purpose |
|---|---|
| `setAdapter(id, adapter)` | Register an adapter instance |
| `configureAdapter(id, callback)` | Create an adapter from module configuration context |
| `setMetadata(extractor)` | Add metadata to telemetry items; multiple calls accumulate |
| `setDefaultScope(scope)` | Set the default scope for custom items |
| `setParent(provider)` | Relay eligible items to a parent provider |
| `setFilter({ adapter, relay })` | Filter adapter delivery and parent relay independently |
| `attachItems(items$)` | Attach an observable input of custom telemetry items |
| `setSource(source)` | Set the stable source identity for built-in diagnostics |

`enableTelemetry` also accepts `attachConfiguratorEvents`. Set it to `true` for custom hosts that want configurator lifecycle records. Framework, app, and widget hosts already own startup capture.

## Metadata and scope

`setMetadata` accepts static or dynamic metadata input. Metadata sources are merged in registration order. Keep metadata limited to safe, low-cardinality context; never add tokens, secrets, or personally identifying data without an approved purpose.

```ts
builder.setMetadata({ environment: 'development' });
builder.setMetadata(({ item }) => ({
  operation: item.name,
  appVersion: '1.0.0',
}));
builder.setDefaultScope(['application']);
```

Default scope applies to custom items; built-in operational records keep the scope captured by their producer.

## Filters

`setFilter` accepts an adapter filter, a relay filter, or both. Adapter filtering determines whether the current provider's adapters process an item. Relay filtering independently determines whether the item is forwarded to the parent.

```ts
import {
  TelemetryLevel,
  TelemetryType,
} from '@equinor/fusion-framework-module-telemetry';

builder.setFilter({
  adapter: (item) => item.level >= TelemetryLevel.Warning,
  relay: (item) => item.type !== TelemetryType.Event,
});
```

Use adapter-specific filters when one adapter needs different selection rules from another.

## Parent and child providers

Configure `setParent(parentProvider)` on a child provider to relay telemetry to a host provider. Child metadata is merged with parent metadata as records move through the provider chain. Use explicit child adapters for app-owned export; mark parent environment adapters as `fallback = true` when they should not duplicate records already handled by a child exporter.

```mermaid
flowchart LR
  A["Application provider"] -->|relay allowed| B["Host provider"]
  A --> C["Application adapter"]
  B --> D["Host adapter"]
  B --> E["Fallback adapter"]
  C -. "explicit export takes precedence" .-> E
```

Parent and child providers have separate lifecycle owners. Dispose the framework module set that created each provider; do not dispose a shared parent provider from a child module.

> [!IMPORTANT]
> Dispose providers through their owning module set; a child must not dispose a
> parent shared with other consumers.

## Lifecycle capture and disposal

`attachConfiguratorEvents` controls whether attached host lifecycle records reach this provider. Disabling them does not detach the host's capture stream. The telemetry module is disposed in the diagnostics phase so it can observe ordinary module teardown. Its disposal awaits adapter shutdown hooks.

When using a standalone `TelemetryProvider`, call and await `dispose()` when its owner is finished. When using an adapter independently, call its supported `shutdown()` method.
