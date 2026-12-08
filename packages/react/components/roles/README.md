# @equinor/fusion-framework-react-components-roles

`@equinor/fusion-framework-react-components-roles` provides the React UI and hooks for Fusion Roles
V2: role assignment views, `RolesProvider`, and required-access recovery. The separate
`@equinor/fusion-framework-module-roles` configures the service client and role operations. Use this
package for app/portal presentation; backend authorization remains authoritative.

```mermaid
flowchart TD
    Host["Fusion host enables Roles module"] --> ReactProvider["React RolesProvider"]
    ReactProvider --> Store["Collections, mutation state, recovery"]
    Store --> Hooks["Role assignment hooks"]
    Store --> Views["RolesView or compact view"]
    Boundary["AccessRoleBoundary"] --> Protected["Protected React subtree"]
    Store --> Boundary
```

## Setup and peer dependencies

```sh
pnpm add @equinor/fusion-framework-react-components-roles @equinor/fusion-framework-module-roles
```

| Peer | Supported range |
| --- | --- |
| `react`, `react-dom` | `^18.0.0` or `^19.0.0` |
| `@types/react` | `^18.0.0` or `^19.0.0` |
| `@equinor/eds-core-react` | `^2.0.0` |
| `@equinor/eds-icons` | `^1.0.0` |
| `@equinor/fusion-react-errorboundary` | `^2.0.0` or `^3.0.0` |
| `styled-components` | `^6.0.0` |

Enable the Roles module in the host configurator and expose it through the Fusion React module
context. The default client requires authentication with an active account and service discovery for
`rolesv2`, local or inherited from the host. A configured `IRolesClient` can replace the default
transport; see the [Roles module guide](../../../modules/roles/README.md).

```ts
import { enableRoles, type RolesModule } from '@equinor/fusion-framework-module-roles';
import type { AppModuleInitiator } from '@equinor/fusion-framework-react-app';

export const configure: AppModuleInitiator<[RolesModule]> = (configurator): void => {
  enableRoles(configurator);
};
```

> [!TIP]
> **For newcomers:** Start with `RolesProvider` and `RolesView`. Use the focused hooks only when
> building custom role assignment UI.

## Render Roles V2 UI

Mount `RolesProvider` in the same React tree as its consumers and under the configured Fusion
module context. `RolesView` includes loading, error/retry, empty, and activation states.

```tsx
import type { ReactElement } from 'react';
import { RolesProvider, RolesView } from
  '@equinor/fusion-framework-react-components-roles';

export function MyRoles(): ReactElement {
  return (
    <RolesProvider>
      <RolesView />
    </RolesProvider>
  );
}
```

Use `<RolesView compact />` for a narrow side sheet or menu. It provides Claimable, Active, and
recently Expired tabs with compact controls. See [Roles views and screenshots](./docs/views.md).

## Public exports

| Export | Purpose |
| --- | --- |
| `RolesProvider`, `RolesProviderProps` | Shares role state with descendant hooks and components; optional `requiredAccessRoles` gates its children. |
| `RolesView`, `RolesViewProps` | Ready-made overview; `compact` selects the compact interface. |
| `AccessRoleBoundary`, `AccessRoleBoundaryProps`, `AccessRoleBoundaryFallbackProps` | Required-access UI gate and recovery boundary. |
| `useActiveAccessRoleAssignments` | Effective active-access role assignments and collection state. |
| `useClaimableRoleAssignments` | Claimable assignment collection, activation/deactivation actions, and mutation state. |
| `useRoleAssignments` | Consolidated role assignments; authoritative for standing non-claimable assignments. |
| Exported result and assignment types | `UseActiveAccessRoleAssignmentsResult`, `UseClaimableRoleAssignmentsResult`, `UseRoleAssignmentsResult`, and consolidated result types. |

Only root exports are public; internal feature paths are unsupported. For custom UI, use the hooks
under `RolesProvider` and render their loading, error, empty, and mutation states explicitly. See
[assignment hook patterns](./docs/assignments.md).

## Access and recovery boundaries

`requiredAccessRoles` and `builder.requireAccessRoles` accept exact, case-sensitive **access-role
names** such as `Reports.Read`. Activation and deactivation accept a **claimable assignment ID**,
not an access-role name or role-definition ID. Assignment metadata can omit IDs; do not offer a
mutation when its `assignment.id` is unavailable.

The React boundary is a pre-mount UI gate, not continuous authorization. Polling does not evict
children after a successful check, and no UI state replaces authorization on the backend. Put
`AccessRoleBoundary` around a host application loader when `builder.requireAccessRoles` can fail
before the application mounts. Full invariants and recovery behavior are in
[Roles V2 state and recovery](./docs/recovery.md).

In the compact UI, an active claim remains in Claimable for deactivation; Active is informational.
Expired shortcuts are limited to eligible activations from the previous seven days and do not imply
that the underlying entitlement has expired.

> [!NOTE]
> **For experts:** Active-access results do not identify their source. Use `useClaimableRoleAssignments`
> and `useRoleAssignments` to distinguish claimable from standing assignments.

## FAQ

### Does this package enable the Roles module?

No. Configure `enableRoles` in the Fusion app or host before rendering these components.

### What should custom hook consumers render while data loads?

Each collection exposes `isLoading`, `error`, `assignments`, and `reload`. Preserve stale snapshots
when a refresh fails and show the error separately.

### Is `requiredAccessRoles` a security boundary?

No. It gates React rendering only. Protected backend operations must authorize independently.

### What ID is used to activate a claim?

Use the claimable assignment's `assignment.id`, not an access-role or role-definition ID.

### Where should host-loader failures be recovered?

In the host tree, around the loader. An app-internal provider cannot catch a failure that prevents
that app from mounting.

## Further reading

- [Assignment hooks and actions](./docs/assignments.md)
- [State, error, and recovery invariants](./docs/recovery.md)
- [Roles UI and screenshots](./docs/views.md)
- [Portal migration guide](./docs/migration.md)
- [Roles V2 module](../../../modules/roles/README.md)
