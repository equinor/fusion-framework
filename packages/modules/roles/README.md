# `@equinor/fusion-framework-module-roles`

`@equinor/fusion-framework-module-roles` is the Fusion Framework module for authenticated, typed Roles V2 access. Use it to check active access roles, inspect claimable assignments, and activate or deactivate a claim. It supports role-aware UI; protected backends must still enforce authorization.

## Roles request flow

```mermaid
flowchart LR
  A["Application"] --> B["RolesProvider"]
  B --> C["Current auth account"]
  B --> D["RolesClient"]
  D --> E["Service discovery: rolesv2"]
  E --> F["HTTP client"]
  F --> G["Roles V2 API"]
  G --> D
  D --> B
```

The built-in client resolves the account for each operation and routes requests through the discovered `rolesv2` service. A custom client can replace service discovery through `RolesModuleConfigurator.setClient`.

## Install

```sh
pnpm add @equinor/fusion-framework-module-roles
```

## Enable Roles and check access

```ts
import { enableRoles } from '@equinor/fusion-framework-module-roles';

enableRoles(configurator, (builder) => {
  builder.requireAccessRoles(['Reports.Read']);
});

// This standalone scope has compatible auth and service discovery registered.
const modules = await configurator.initialize();
const canReadReports = await modules.roles.hasAccessRole(['Reports.Read'], {
  required: true,
});
```

`requireAccessRoles` enforces requirements during module initialization. Omit it when the application should start without an access-role gate. In a standalone module set, register an `auth` provider and service discovery (or supply a custom Roles client) before initializing Roles.

> [!TIP]
> **For newcomers:** In a portal-hosted app, enable Roles and request only the access roles the app needs. The host normally supplies authentication and service discovery.

## Read and activate assignments

```ts
const active = await modules.roles.getActiveAccessRoleAssignments();
const claimable = await modules.roles.getConsolidatedClaimableRoleAssignments();

const activation = await modules.roles.activateClaimableRoleAssignment({
  assignmentId: 'assignment-id',
  reason: 'Support incident response',
  hours: 2,
});
```

Activation reasons must be non-empty and at most 500 characters; `hours` must be an integer from 1 through 24. Successful activation and deactivation invalidate active-assignment and claim-eligibility caches. Collection reads are cached for one minute; pass `{ refresh: true }` to force a fresh collection read.

## Common provider operations

| Method | Result |
|---|---|
| `getActiveAccessRoleAssignments(options?)` | Active, deduplicated access-role assignments |
| `getConsolidatedClaimableRoleAssignments(options?)` | Assigned claimable roles, including inactive or expired entries |
| `getConsolidatedRoleAssignments(options?)` | Standing, non-claimable assignments |
| `hasAccessRole(names, options)` | Any/all global access-role check |
| `hasClaimableRoleAssignmentForAccessRole(name)` | Current global claim eligibility |
| `getRequiredAccessRoleStatuses(names)` | Role existence and current claim recovery options |
| `getAccessRoles(signal?)` | Lazy async iterator over access-role pages |

`hasAccessRole` supports `required` (all versus any), `assert` (throw when false), and `refresh` (bypass cached active assignments). Pass exact access-role names; `requireAccessRoles` rejects empty names, while an empty `hasAccessRole` list returns the all-role identity when `required` is true and `false` otherwise.

`getRequiredAccessRoleStatuses(names)` is a bounded lookup for explicitly requested access-role names, not an unrestricted role-registry listing. It reports whether each name exists and which global claimable assignment can currently grant it.
Use `getAccessRoles(signal?)` only for registry enumeration; it pages lazily and supports cancellation. Most applications should prefer `getRequiredAccessRoleStatuses` for a known set of required roles.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-roles` | `enableRoles`, `configureRoles`, `RolesClient`, `RolesProvider`, `createAccessRoleCheck`, `RolesModuleConfigurator`, `RolesError`, `RequiredAccessRolesError` | Roles module and provider |
| `@equinor/fusion-framework-module-roles/errors` | `RolesError`, `RequiredAccessRolesError`, `ActivateClaimableRoleAssignmentError`, `DeactivateClaimableRoleAssignmentError` | Typed failure handling |
| `@equinor/fusion-framework-module-roles/mock` | `enableRolesMock`, `RolesMockConfigurator`, `RolesMockData` | In-memory Roles tests |

The built-in module uses the active auth provider and service-discovery client from the current or parent module scope. A custom client bypasses discovery, but account-scoped operations still require an account resolver.
The Roles module supports UI access checks only; every protected API must independently verify the caller's authorization.

> [!NOTE]
> **For experts:** Role checks use the current authenticated account and exact, case-sensitive role names. Name-only checks cover global assignments, not scope-aware authorization.

## FAQ

### Does Roles start a login flow when there is no account?

No. The module resolves the current auth provider and fails an account-scoped operation with `RequiredAccessRolesError` if there is no active account.

### Are active assignments enough to determine whether a grant is standing or claimed?

No. The active endpoint drops provenance. Use `getConsolidatedRoleAssignments()` for standing assignment state and `getConsolidatedClaimableRoleAssignments()` for assigned claimable roles.

### How do I recover from a required-role initialization failure?

Inspect the missing role names on `RequiredAccessRolesError` and call `getRequiredAccessRoleStatuses()` on the provider carried by the error. The recovery guide explains how to surface currently activatable claims.

### How should a custom client handle account changes?

Retain the `resolveCurrentAccountIdentifier` callback passed to `IRolesClient.initialize` and invoke it for each account-scoped operation. Do not cache an account identifier at client initialization.

### How do I test without Roles V2 or authentication?

Use the `/mock` subpath for static assignments. To test real client request handling, keep `enableRoles` and replace only the HTTP backend with the Fusion OpenAPI mock server.

## Further reading

- [Authorization, required roles, and recovery](./docs/authorization-recovery.md)
- [Caching, pagination, custom clients, and testing](./docs/client-reference.md)
- [Roles V2 adoption guide](../../framework/docs/roles-v2-adoption-guide.md)
