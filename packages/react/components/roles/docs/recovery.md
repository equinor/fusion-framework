# Roles V2 state, errors, and access recovery

This guide documents behavior consumers must preserve when using
`@equinor/fusion-framework-react-components-roles`.

```mermaid
flowchart TD
    Requirement["requiredAccessRoles"] --> Gate["Pre-mount access check"]
    Gate -->|All active| Children["Mount protected children"]
    Gate -->|Missing role| Metadata["Resolve registry and claimability"]
    Metadata -->|Available claim| Dialog["Audited activation"]
    Metadata -->|Read failure| Retry["Local metadata retry"]
    Dialog -->|Success| Recheck["Re-check access, then retry boundary"]
    Dialog -->|Failure| Keep["Keep audit input; allow retry"]
    Children -.-> Backend["Backend authorizes each operation"]
```

## Collection and mutation lifecycle

`RolesProvider` keeps active access-role assignments, consolidated claimable assignments,
consolidated role assignments, activation, and deactivation state in one observable action/flow
store. It loads all three collections on mount. While the document is visible, collections refresh
every minute, on window focus, and when the document becomes visible. Overlapping automatic refresh
triggers are coalesced; explicit reloads remain independent.

Successful claimable snapshots can detect expiry and queue in-place reclaiming without remounting the
application. This is refresh-driven, not an exact expiry timer. Dismissal suppresses the current
activation period; a newly observed activation may be offered after expiry. Intentional deactivation
through a hook suppresses that period's expiry prompt, with rollback if the mutation fails.

- Each assignment collection has independent loading and error state.
- Existing assignments remain available during reloads and after read failures; they may be stale.
- Operation IDs prevent superseded collection results from overwriting the current request's state.
- `reload(): Promise<void>` resolves on read failure as well as read success; the hook's `error`
  reports a failed read. It rejects on store disposal or when used after disposal.
- Activation/deactivation rejects on mutation failure and also exposes the failure through
  `activationError` or `deactivationError`.
- A post-mutation refresh failure is a collection error, not a mutation error. Successful mutation
  metadata is still returned; do not repeat a committed mutation because a refresh failed.
- Mutation pending flags include refresh attempts, count outstanding calls, and do not serialize
  callers. Errors are shared per mutation kind, not keyed by assignment.
- Mutation promises wait for active and claimable refresh attempts to settle; a refresh failure is
  still reported by the affected collection rather than changing a successful mutation result.
- Hook action and reload references remain stable for one module-provider lifetime, including across
  loading, error, and mutation state updates.
- The hooks throw a setup error outside `RolesProvider`. Missing or incomplete Roles module
  configuration follows an actionable error path instead of leaving the UI loading. Synchronous
  provider throws follow the same failure path as rejected promises.
- Replacing the module provider resets collections, dialogs, recovery history, and the consuming
  subtree. Unmounting disposes the React store, not the externally owned module provider.
- Disposal rejects pending callers but does not abort a provider promise or guarantee cancellation
  of a submitted server mutation. Check service state before retrying an abandoned mutation.

## Gate role-protected React content

Pass `requiredAccessRoles` to `RolesProvider` when a subtree must not render until every named
access role is active:

> [!IMPORTANT]
> A requirement enforced before the application mounts cannot be recovered by that application's own `RolesProvider`. Put `AccessRoleBoundary` in the host tree around the application loader.

```tsx
<RolesProvider requiredAccessRoles={['Reports.Read']}>
  <Reports />
</RolesProvider>
```

`RolesProvider` includes `AccessRoleBoundary`. A missing role triggers discovery of eligible
claimable assignments and the recovery flow. Changing the required roles or Roles module provider
hides protected content until the new check succeeds. Equivalent arrays (ignoring order, duplicate
names, and surrounding whitespace) retain the successful check and child state.

This is a pre-mount UI gate, **not continuous authorization**. Collection polling does not rerun a
successful gate or automatically unmount children when access expires. The backend must authorize
every protected operation.

Use `AccessRoleBoundary` directly when a smaller subtree needs protection:

```tsx
<AccessRoleBoundary requiredAccessRoles={['Reports.Export']}>
  <ExportReports />
</AccessRoleBoundary>
```

`requiredAccessRoles` is optional. Without it (or with an empty list), the boundary renders children
immediately and handles a descendant `RequiredAccessRolesError`, including one nested in an error
cause. It does not provide hook context. Unrelated errors are rethrown to the nearest outer error
boundary.

## Recovery error invariants

- An unregistered access-role requirement is distinct from an existing role without an eligible
  claimable assignment.
- Missing or incomplete recovery metadata preserves the confirmed access denial and required role
  names. Unavailable registry/claimability details are shown as a read error with local retry; they
  are not treated as proof that a role does not exist or cannot be claimed.
- Activation stays unavailable until metadata succeeds.
- Recovery uses the module provider attached to the original error. A metadata retry does not restart
  the application; successful activation retries the boundary.
- A custom `fallbackRender` or `FallbackComponent` receives `{ error, resetErrorBoundary }`.
  `fallbackRender` wins if both are provided. Calling `resetErrorBoundary` checks access again.
- A custom fallback replaces built-in claim UI, so that fallback owns recovery. Unrelated errors
  still reach the outer error boundary.
- `RolesProvider` accepts and forwards the same custom fallback props as `AccessRoleBoundary`.
- `builder.requireAccessRoles` checks during module initialization. If it prevents the application
  from mounting, its own `RolesProvider` cannot recover the failure.
- Put `AccessRoleBoundary` in the **host tree around the application loader** and ensure the loader
  surfaces the initialization error to it. Recovery follows the provider on the original error.

> [!NOTE]
> **For experts:** Recovery uses the Roles provider attached to the original `RequiredAccessRolesError`, including through an error cause chain; it does not substitute a nearer provider from the portal UI.

See [host-root recovery placement](./migration.md#place-recovery-around-the-host-loader).
`requiredAccessRoles` and `builder.requireAccessRoles` use exact, case-sensitive access-role names.
Claimable role display names and assignment IDs are not access-role requirements.

## Expiry display is not authorization

Compact date labels use the browser's locale and time zone through `Intl.DateTimeFormat`. Shared
ISO parsing retains UTC interpretation for date-only values and local interpretation for
date-times without an offset. Missing dates show `No expiration date`; malformed supplied dates show
`Invalid expiration date` and do not qualify for an Expired shortcut. Neither label grants or denies
access.

The built-in activation dialog displays failures in place, retains the audit reason and duration for
retry, and disables its controls while activation is pending. A failed activation does not retry the
application; only successful activation resets the required-access boundary.
