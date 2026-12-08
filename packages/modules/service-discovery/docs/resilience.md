# Service-discovery cache and failure recovery

This guide describes the built-in `ServiceDiscoveryClient` cache, stale fallback, and retry backoff used by `@equinor/fusion-framework-module-service-discovery`.

## Cache behavior

The built-in client validates the response from the discovery endpoint and caches the service list for five minutes. Its low-level `IServiceDiscoveryClient.resolveServices(allow_cache?)` and `resolveService(key, allow_cache?)` methods accept `allow_cache`; when true, they can return the first cached snapshot without waiting for a refresh.

The module provider's common `resolveService(key)` and `resolveServices()` methods do not expose that argument. Use the provider API for ordinary application code; access `provider.client` only when a caller specifically needs the lower-level cache option.

## Failed refresh and stale fallback

After a failed request, the built-in client serves the last successful service list when it is no more than 24 hours old. This applies both to a failed refresh and to a call made during the backoff period.

> [!WARNING]
> During outages, resolution can return a service list up to 24 hours stale;
> success does not prove registry health.

When there is no usable last-known-good list:

- The request that fails rethrows its original error.
- A call during the cooldown throws `ServiceDiscoveryUnavailableError` with the original error as `cause`, plus `retryAt` and the failure attempt.

```mermaid
flowchart TD
  A["Resolve services"] --> B{"Cooling down?"}
  B -->|no| C["Request or use cache"]
  C -->|success| D["Return services"]
  C -->|failure| E{"Last good list younger than 24h?"}
  B -->|yes| E
  E -->|yes| F["Return stale list"]
  E -->|no| G["Throw original or unavailable error"]
```

## Exponential backoff

After the first failed network request, new requests pause for an exponentially increasing delay: 1 second, 2 seconds, 4 seconds, and so on, capped at 30 seconds. A small jitter is applied to reduce synchronized retries across clients. A successful fresh network response resets the failure streak. Concurrent callers sharing one query do not each increment the streak.

Avoid adding an unbounded retry loop around `resolveService`. Use `ServiceDiscoveryUnavailableError.retryAt` to schedule a bounded retry when no stale fallback is available.

## Custom discovery clients

`ServiceDiscoveryConfigurator.setServiceDiscoveryClient()` accepts a custom `IServiceDiscoveryClient` instance or a builder callback. The provider can expose `diagnostic$` for sanitized resolution telemetry; the stream must not contain service keys, URIs, scopes, or raw errors.

Custom clients own their own caching and recovery policy. Do not assume the built-in five-minute cache or backoff applies to them.

> [!NOTE]
> **For experts:** Replacing the built-in client also replaces its cache, stale
> fallback, and retry policy; custom clients must define their own.

## Operational telemetry

When host telemetry is connected, a network, fallback, or cooldown resolution emits `fusion.service-discovery.resolve.duration`. A stale fallback emits `fusion.service-discovery.fallback`; a failed-fast retry emits `fusion.service-discovery.cooldown`; an unmatched service key emits `fusion.service-discovery.unknown-service`.

Cached resolutions emit only the debug-level `fusion.service-discovery.cache-hit` notification, not a duration metric. Service keys, URIs, scopes, and errors are not included. The HTTP attempt behind a network resolution is owned by HTTP telemetry and is not duplicated here.
