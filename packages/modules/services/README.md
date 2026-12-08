# `@equinor/fusion-framework-module-services`

`@equinor/fusion-framework-module-services` creates typed clients for Fusion platform APIs, including app state, bookmarks, context, notifications, and people. Use it when a Fusion app needs the package's versioned endpoint methods and response handling; use `@equinor/fusion-services` directly when a framework module provider is not needed.

## Client creation and request flow

```mermaid
flowchart LR
  A["Application"] --> B["services module"]
  B --> C{"Named HTTP client?"}
  C -->|yes| D["HTTP provider"]
  C -->|no| E["Service discovery"]
  D --> F["Typed API client"]
  E --> F
  F --> G["Versioned endpoint"]
  G --> H["json Promise or json$ Observable"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-services
```

## Enable and create a People client

The HTTP module must be available and configured. Service discovery is optional when named HTTP clients have already been registered.

```ts
import { enableServices } from '@equinor/fusion-framework-module-services';

enableServices(configurator);

// The host has configured the HTTP module and any required named clients.
const modules = await configurator.initialize();
const services = modules.services;
const people = await services.createPeopleClient();
const person = await people.get('v4', 'json', {
  azureId: 'person-azure-id',
});
```

The `get` call selects the People API version, request method, and version-specific argument shape. Other client factories are `createBookmarksClient('json' | 'json$')`, `createContextClient('json' | 'json$')`, `createNotificationClient('json' | 'json$')`, and `createAppStateClient('json' | 'json$')`.

> [!TIP]
> **For newcomers:** Enable the module after HTTP is configured. Create the API client you need from `modules.services`, then choose the API version and `json` or `json$` response mode.

## Promise and observable methods

For the clients that accept a method argument, `json` resolves to a promise and `json$` returns an observable stream. Choose the observable form when composing requests with RxJS; choose the promise form for ordinary `async`/`await`.

```ts
const peopleClient = await services.createPeopleClient();
const person$ = peopleClient.get('v4', 'json$', {
  azureId: 'person-azure-id',
});
```

Each domain client exposes its own versioned operations and argument types. Import client classes and domain types from the matching public subpath rather than reaching into package source.

## Public entry points

The endpoint subpaths expose tree-shakeable functions and their versioned request/response types. Import them from the exact published path shown below.

| Import path | Domain |
|---|---|
| `@equinor/fusion-framework-module-services` | `enableServices`, `configureServices`, module setup and provider types |
| `@equinor/fusion-framework-module-services/provider` | `ApiProvider`, `IApiProvider`, `ApiProviderError` |
| `@equinor/fusion-framework-module-services/bookmarks` | Bookmarks client and models |
| `@equinor/fusion-framework-module-services/context` | Context client and models |
| `@equinor/fusion-framework-module-services/context/get`, `/context/query`, `/context/related` | Individual context endpoint functions and types |
| `@equinor/fusion-framework-module-services/notification` | Notification client |
| `@equinor/fusion-framework-module-services/people` | People client and models |
| `@equinor/fusion-framework-module-services/people/get`, `/people/query`, `/people/suggest`, `/people/resolve`, `/people/photo` | Individual People endpoint functions and types |
| `@equinor/fusion-framework-module-services/people/utils` | People API utilities |
| `@equinor/fusion-framework-module-services/app-state` | App state client |
| `@equinor/fusion-framework-module-services/errors` | `UnsupportedApiVersion` |

### Client factory summary

| Provider method | Domain client | Method argument |
|---|---|---|
| `createBookmarksClient(method)` | `BookmarksApiClient` | `'json'` or `'json$'` |
| `createContextClient(method)` | `ContextApiClient` | `'json'` or `'json$'` |
| `createNotificationClient(method)` | `NotificationApiClient` | `'json'` or `'json$'` |
| `createAppStateClient(method)` | `AppStateApiClient` | `'json'` or `'json$'` |
| `createPeopleClient()` | `PeopleApiClient` | Selected per endpoint call |

`ApiProvider` attaches response validation for supported domain requests and preserves structured failure data in `ApiProviderError`. Client creation is measured by `fusion.services.create-client.duration` when telemetry is configured; service names, URIs, and errors are not included in that record.

Client version unions are endpoint-specific. Unsupported versions are rejected with `UnsupportedApiVersion` before transport is invoked. The package's endpoint response and request shapes are versioned; use a matching client method and version rather than casting a response to an unrelated API model.
Service clients do not own a duplicate discovery cache: service resolution remains with `@equinor/fusion-framework-module-service-discovery`, and request transport remains with `@equinor/fusion-framework-module-http`.
Domain clients expose typed methods backed by versioned API contracts; inspect the matching subpath when building a request or model-specific mock.

> [!NOTE]
> **For experts:** The module prefers explicitly registered HTTP clients and falls back to service discovery. `json` returns promises; `json$` returns observables. Unsupported API versions fail before a request is sent.

## FAQ

### Does this module require service discovery?

No, if the HTTP module already has a named client for each service. Otherwise, the default factory uses the available service-discovery provider.

### What is the difference between `json` and `json$`?

`json` exposes a promise result and `json$` an observable result. The `ClientMethod` type maps those choices to their respective return forms.

### How are HTTP errors reported?

The provider validates response status for supported clients and throws `ApiProviderError` for a non-OK response. Preserve the error details rather than treating an HTTP failure as an empty result.

### How do I request a different API version?

Pass a supported version key such as `'v1'` or `'v4'` to the domain method. Each method's TypeScript signature constrains the valid versions and argument shape.

### How should endpoint calls be tested?

Inject a `createClient` factory with `configureServices`, or use the repository's HTTP mocking tools to exercise the real domain client against controlled responses.

## Further reading

- [Client factories and custom transport](./docs/client-configuration.md)
