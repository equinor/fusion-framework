# `@equinor/fusion-framework-module-service-discovery`

`@equinor/fusion-framework-module-service-discovery` resolves named backend services to base URIs and OAuth scopes. Use it when application modules should discover endpoints at runtime instead of hard-coding service URLs. It requires the Fusion HTTP module and a configured HTTP client for the discovery API.

## Service resolution flow

```mermaid
flowchart LR
  A["Application module"] --> B["ServiceDiscoveryProvider"]
  B --> C["Cached service list"]
  C -->|miss or refresh| D["HTTP client: service_discovery"]
  D --> E["Service discovery API"]
  E --> F["Service key, URI, scopes"]
  F --> B
  B --> G["Service-specific HTTP client"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-service-discovery
```

## Enable and resolve a service

Enable the HTTP module and configure its discovery client before enabling service discovery:

```ts
import { enableServiceDiscovery } from '@equinor/fusion-framework-module-service-discovery';

enableServiceDiscovery(configurator);

const modules = await configurator.initialize();
const serviceDiscovery = modules.serviceDiscovery;
const people = await serviceDiscovery.resolveService('people');
const peopleClient = await serviceDiscovery.createClient('people');
```

Without a callback, the module looks for an HTTP client keyed `service_discovery`. If that client uses a different key or endpoint, configure it explicitly:

```ts
enableServiceDiscovery(configurator, (builder) => {
  builder.configureServiceDiscoveryClientByClientKey('discovery-api', '/services/v2');
});
```

> [!TIP]
> **For newcomers:** Register the discovery API client under `service_discovery`, then enable this module. Consumers can call `resolveService('people')` or ask it to create a service-specific HTTP client.

## Lookup, caching, and recovery

`resolveService(key)` resolves one entry and `resolveServices()` returns the full list. The built-in client caches service data. When refreshing data fails, it can serve a last-known-good list; during backoff it may fail quickly with `ServiceDiscoveryUnavailableError` if no usable fallback exists. This keeps endpoint discovery resilient without hiding a hard failure when there is no cached data.

Each resolved `Service` contains a `key`, `uri`, and optional OAuth `scopes`. The deprecated `defaultScopes` property remains for compatibility; prefer `scopes` in new code. Session URL and scope overrides can be configured separately from the service registry.
The built-in client validates the fetched service list before caching it.

`createClient(name, options?)` returns an HTTP client whose base URI and default scopes are set from the resolved service. Use it when code needs transport directly; use `resolveService(name)` when only service metadata is needed.

| Configurator method | Use |
|---|---|
| `configureServiceDiscoveryClientByClientKey(key, endpoint?)` | Use a named HTTP client, default key `service_discovery` |
| `configureServiceDiscoveryClient(factory)` | Build a standard client from an HTTP client and optional endpoint |
| `setServiceDiscoveryClient(clientOrFactory)` | Supply a custom `IServiceDiscoveryClient` |

`ServiceDiscoveryMockConfigurator` uses the real module configurator while substituting only the registry client, so tests can cover application resolution code without a live discovery API.

```ts
import { ServiceDiscoveryUnavailableError } from '@equinor/fusion-framework-module-service-discovery';

try {
  await modules.serviceDiscovery.resolveService('people');
} catch (error) {
  if (error instanceof ServiceDiscoveryUnavailableError) {
    // Inspect error.cause and error.retryAt before deciding whether to retry.
  }
}
```

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-service-discovery` | `enableServiceDiscovery`, `configureServiceDiscovery`, `ServiceDiscoveryConfigurator`, `ServiceDiscoveryProvider`, `IServiceDiscoveryProvider`, `Service`, `ServiceDiscoveryUnavailableError` | Configure and consume discovery |
| `@equinor/fusion-framework-module-service-discovery/mock` | `enableServiceDiscoveryMock`, `ServiceDiscoveryMockClient`, `ServiceDiscoveryMockConfigurator`, `createMockService`, `mockServiceDiscovery`, `defaultServiceDiscoveryMockServices` | Tests with an in-memory service registry |

Advanced configuration uses `ServiceDiscoveryConfigurator.configureServiceDiscoveryClientByClientKey()` for a named HTTP client, `configureServiceDiscoveryClient()` for a custom HTTP client factory, or `setServiceDiscoveryClient()` for a fully custom discovery client. See the configuration guide for exact callback arguments.
The module also supports session-scoped service URL and scope overrides, applied after the registry response and before the service list is cached.

> [!NOTE]
> **For experts:** Child module scopes may inherit a parent discovery client. This shares its cache and session overrides; provide a local discovery client only when isolation is intentional.

## FAQ

### Does this module provide HTTP transport?

No. It depends on `@equinor/fusion-framework-module-http`. Configure the HTTP module and its discovery API client first.

### What if the discovery API is unavailable?

The built-in client may return its last-known-good service list. If it has no usable fallback, the original request fails; subsequent requests during the backoff period can throw `ServiceDiscoveryUnavailableError`.

### Are OAuth scopes returned with the service?

Yes. The resolved service includes its URI and scopes. `createClient(name)` uses the service URI and scopes to create a ready-to-use HTTP client.

### How do child apps share discovery state?

They can inherit a parent `serviceDiscovery` provider during module initialization, which shares the parent's client and cache. Use an explicit local configurator when a child must isolate discovery.

### How should I test resolution?

Use `/mock` for deterministic registry data, or configure a local test endpoint. The testing guide covers both.

## Further reading

- [Configuration](./docs/configuration.md)
- [Service API reference](./docs/api-reference.md)
- [Session overrides](./docs/session-overrides.md)
- [Testing](./docs/testing.md)
- [Failure recovery and cache behavior](./docs/resilience.md)
