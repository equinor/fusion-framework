# Configure service API clients

This guide explains HTTP client selection and custom transport configuration for `@equinor/fusion-framework-module-services`.

## Default client resolution

`ApiProvider` creates a domain client by resolving a named HTTP client. Resolution order is:

1. Use a registered HTTP client with the service name (`bookmarks`, `context`, `notification`, `people`, or `app-state`).
2. If no named client exists, use the `serviceDiscovery` module to create a client for that service.
3. If neither source can provide a client, fail client creation.

> [!TIP]
> **For newcomers:** Register a named HTTP client when the app already owns that
> transport; otherwise service discovery supplies the service-specific client.

The HTTP module is required. Service discovery is optional when named clients are registered.

## Provide a custom client factory

`configureServices` receives an `IApiConfigurator`; assign its `createClient` factory to return the HTTP client for the requested service:

```ts
import { configureServices } from '@equinor/fusion-framework-module-services';

configurator.addConfig(
  configureServices((config) => {
    config.createClient = async (name) => createCustomHttpClient(name);
  }),
);
```

The factory runs when a domain API client is created. Keep service selection and credentials inside this factory; do not hard-code secrets in documentation or source.

## Select promise or observable results

Bookmarks, context, notification, and app-state client factories require a method:

```ts
const context = await modules.services.createContextClient('json');
const result = await context.query('v1', { query: 'energy' });
```

Use `'json$'` when the client should return an observable. `PeopleApiClient` accepts the method per operation because it combines JSON and binary photo endpoints:

```ts
const people = await modules.services.createPeopleClient();
const person = await people.get('v4', 'json', { azureId: 'person-azure-id' });
const photo = await people.photo('v2', 'blob', { azureId: 'person-azure-id' });
```

Use the endpoint's exported types from the matching public subpath. Supported API versions and argument shapes are specific to each operation.

## Errors and testing

`ApiProviderError` represents non-OK HTTP responses for endpoints with response validation. It includes response metadata and parsed response data when available. Unsupported API versions are rejected before invoking the HTTP client.

For tests, inject a factory that returns a controlled HTTP client or use an HTTP mock server. Keep the real `ApiProvider` and domain client in tests that need to verify version selection, response validation, or request construction.

## Operational telemetry

When host telemetry is available, `ApiProvider` records one `fusion.services.create-client.duration` per client creation, including named, service-discovery, and custom factories. A failure records one sanitized `fusion.services.create-client.failure` exception. Service names, URIs, and errors are not exported; discovery resolution and HTTP transport attempts are owned by their respective modules.

> [!NOTE]
> **For experts:** `create-client` telemetry measures client construction, not API
> calls; discovery and HTTP own the later resolution and transport boundaries.
