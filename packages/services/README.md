# @equinor/fusion-services

Tree-shakeable, function-based clients for Fusion platform services. Each API operation is an
independent export, so applications bundle only the service endpoints they use.

Use this package for typed Fusion Apps and Roles API operations. It is not a stateful service-client class or a replacement for the framework HTTP module; supply an `IHttpClient` created by the host.

```mermaid
flowchart LR
  caller["Application"] --> endpoint["Service endpoint function"]
  endpoint --> http["IHttpClient"]
  http --> auth["Authentication and service discovery"]
  http --> api["Fusion service API"]
  api --> schema["Versioned Zod validation"]
  schema --> result["Typed result"]
```

## Installation

```sh
pnpm add @equinor/fusion-services
```

`@equinor/fusion-framework-module-http` is a peer dependency. Service functions accept an
`IHttpClient` created by that module, which remains responsible for service discovery and
authentication.

## Quick start

Import from a service subpath. The package root intentionally has no aggregated API.

```ts
import { getRole, listRoles } from '@equinor/fusion-services/roles';

const rolesClient = await modules.http.createClient('roles');

const role = await getRole('v1', rolesClient)({
  roleIdentifier: 'reader',
});

const roles = await listRoles('v1', rolesClient)({
  top: 25,
});
```

Every endpoint uses the same two-stage call:

1. Bind the API version, `IHttpClient`, and optional client method.
2. Pass the arguments for that operation.

The API version selects both the argument and response types. Inputs and responses are validated
with the matching versioned Zod schemas.

> [!TIP]
> **For newcomers:** Create the service-specific HTTP client through the framework, then bind it to an endpoint function and pass the operation arguments.

## Promises and observables

Endpoints use the promise-based `json` method by default. Pass `json$` to receive an observable
stream with the same payload type.

```ts
const role = await getRole('v1', rolesClient)({
  roleIdentifier: 'reader',
});

getRole('v1', rolesClient, 'json$')({
  roleIdentifier: 'reader',
}).subscribe({
  next: (value) => console.log(value.displayName),
  error: (error) => console.error(error),
});
```

## Available services

| Service | Import | Documentation |
| --- | --- | --- |
| Fusion Apps | `@equinor/fusion-services/apps` | [Apps service guide](./docs/apps.md) |
| Fusion Roles V2 | `@equinor/fusion-services/roles` | [Roles service guide](./docs/roles.md) |

Each service guide describes its domain, common operations, versioned types, runtime validation,
and published OpenAPI snapshots.

## OpenAPI snapshots

Complete, version-scoped OpenAPI documents are available as JSON package exports:

| Service | Import |
| --- | --- |
| Fusion Apps | `@equinor/fusion-services/apps/v1/openapi.json` |
| Fusion Roles V2 | `@equinor/fusion-services/roles/v1/openapi.json` |

Each snapshot is the contract its service client is generated from, and can drive mocks, test data
generation, and other OpenAPI tooling without a network request.

## Package design

- Service-specific imports prevent unrelated service graphs from entering an application bundle.
- Standalone endpoint functions allow endpoint-level tree shaking.
- API versions discriminate request and response types at compile time and runtime.
- Zod schemas are the source of truth for inferred API model types.
- Authentication and service discovery stay in `@equinor/fusion-framework-module-http`.

Repository maintainers should use [CONTRIBUTING.md](./CONTRIBUTING.md) when adding a service,
adding an API version, or synchronizing an existing OpenAPI contract.

> [!NOTE]
> **For experts:** Service functions are transport adapters, not stateful clients. `@equinor/fusion-framework-module-http` retains responsibility for auth, discovery, handlers, and request lifecycle.

## FAQ

### Why is there no package-root endpoint import?

Endpoints are exported by service subpath so importing one service does not pull a monolithic namespace into the application bundle.

### What does the API version argument do?

The version key selects the version-specific argument and response schemas. A version key such as `'v1'` and its concrete API value resolve to that version; unsupported versions fail before the HTTP request is sent.

### Can I subscribe instead of awaiting a promise?

Yes. Pass `'json$'` as the endpoint method to receive an observable and subscribe to its `next` and `error` notifications.

### Do these functions acquire tokens or resolve service URLs?

No. Supply an `IHttpClient` created by the HTTP module. That client owns authentication and service discovery.

### How do I mock a service contract?

Use the published versioned OpenAPI JSON subpath as input to your test tooling, or replace the HTTP client at the application boundary.

## Further reading

- [Apps service guide](./docs/apps.md)
- [Roles service guide](./docs/roles.md)
