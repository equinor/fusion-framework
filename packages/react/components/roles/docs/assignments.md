# Roles V2 assignment hooks

Use these hooks from `@equinor/fusion-framework-react-components-roles` inside a React
`RolesProvider`. They expose separate collections because active access, claimable assignments, and
standing role assignments are different data contracts.

```mermaid
flowchart TD
    Provider["RolesProvider"] --> Active["useActiveAccessRoleAssignments"]
    Provider --> Claimable["useClaimableRoleAssignments"]
    Provider --> Assigned["useRoleAssignments"]
    Claimable --> Mutation["Activate or deactivate assignment"]
    Mutation --> Refresh["Collection state refresh"]
```

## Show active access

`useActiveAccessRoleAssignments` returns effective access-role assignments and collection state.
It does not identify whether access originated from a claim or a standing assignment.

```tsx
import { useState } from 'react';
import { useActiveAccessRoleAssignments } from
  '@equinor/fusion-framework-react-components-roles';

export function ActiveAccessList() {
  const { assignments, isLoading, error, reload } = useActiveAccessRoleAssignments();
  const [reloadError, setReloadError] = useState<unknown>();
  if (isLoading) return <p>Loading effective access…</p>;
  return (
    <section>
      {error != null ? <p role="alert">Could not refresh access; displayed data may be stale.</p> : null}
      {reloadError != null ? <p role="alert">The collection is no longer available.</p> : null}
      <button type="button" onClick={() => {
        setReloadError(undefined);
        void reload().catch(setReloadError);
      }}>Reload</button>
      {error == null && assignments.length === 0 ? <p>No effective access.</p> : null}
      <ul>{assignments.map((item, index) => (
        <li key={`${item.systemName}:${item.accessRoleName}:${index}`}>
          {item.accessRoleName ?? 'Unknown access role'}
        </li>
      ))}</ul>
    </section>
  );
}
```

## Show standing assignments

`useRoleAssignments` reads `/consolidated-role-assignments`. It is the authoritative source for
standing, non-claimable assignments. Roles V2 does not promise these are permanent; assignments may
be validity-bounded. They have no `isActive` flag, so calculate current effectiveness from
`validFrom` and `validTo` only when the UI needs it.

```tsx
import { useRoleAssignments } from '@equinor/fusion-framework-react-components-roles';

export function AssignedRoles() {
  const { assignments, isLoading, error } = useRoleAssignments();
  if (isLoading) return <p>Loading assigned roles…</p>;
  if (error != null) return <p role="alert">Could not load assigned roles.</p>;
  if (assignments.length === 0) return <p>No assigned roles.</p>;
  return <ul>{assignments.map((item, index) => (
    <li key={item.id ?? index}>{item.role?.displayName ?? 'Unknown role'}</li>
  ))}</ul>;
}
```

## Show and mutate claimable assignments

`useClaimableRoleAssignments` returns the consolidated claimable assignments, collection state,
`activateClaimableRoleAssignment`, `deactivateClaimableRoleAssignment`, and their pending/error
fields. Activation takes `{ assignmentId, reason, hours }`; require a non-empty audit reason and an
integer duration from 1 through 24 hours. Deactivation takes `{ assignmentId }`.

The following action handler catches the promise rejection so the event handler does not leave an
unhandled rejection. `activationError` and `deactivationError` are also available for display.

```tsx
import { useState } from 'react';
import { useClaimableRoleAssignments } from
  '@equinor/fusion-framework-react-components-roles';

export function ClaimableRoles() {
  const roles = useClaimableRoleAssignments();
  const [actionError, setActionError] = useState<unknown>();
  if (roles.isLoading) return <p>Loading claimable roles…</p>;
  if (roles.error != null) return <p role="alert">Could not load claimable roles.</p>;

  const update = async (assignmentId: string, active: boolean) => {
    setActionError(undefined);
    try {
      if (active) await roles.deactivateClaimableRoleAssignment({ assignmentId });
      else await roles.activateClaimableRoleAssignment({
        assignmentId, reason: 'Required to work with reports', hours: 4,
      });
    } catch (error: unknown) {
      setActionError(error);
    }
  };

  return (
    <>
      {actionError || roles.activationError || roles.deactivationError
        ? <p role="alert">The role change failed. Check access and retry.</p>
        : null}
      {roles.assignments.length === 0 ? <p>No claimable roles.</p> : null}
      {roles.assignments.map((item, index) => item.id
        ? <button key={item.id} type="button"
            disabled={roles.isActivating || roles.isDeactivating}
            onClick={() => void update(item.id!, item.isActive === true)}>
            {item.isActive ? 'Deactivate' : 'Activate'} {item.claimableRole?.displayName ?? 'role'}
          </button>
        : <p key={`missing-id-${index}`}>This assignment cannot be changed because its ID is missing.</p>)}
    </>
  );
}
```

The built-in activation dialog requires a nonblank reason and offers whole-hour durations from 1 to
8, defaulting to 2. That UI choice is narrower than the module's 1-through-24-hour contract.

## Read versus mutation errors

- Each assignment collection has its own `isLoading`, `error`, and `reload`.
- Existing assignments remain available during refresh and after read failures; they can be stale.
- `reload()` resolves when a read succeeds **or fails**; inspect `error` for the outcome. It rejects
  if the owning store is disposed before completion or the callback is used after disposal.
- Activation and deactivation promises reject on mutation failure and expose their error fields.
- Successful mutations return mutation metadata even if a later collection refresh fails. Do not
  retry a committed mutation merely to repair a failed read; inspect collection errors and reload.
- Mutation pending flags include refresh attempts and count outstanding calls; they do not serialize
  callers. Errors are shared per mutation kind rather than keyed by assignment.

> [!NOTE]
> **For experts:** Mutation and collection refresh are independent outcomes: a later read failure cannot roll back a successful activation or deactivation. Retrying the mutation can duplicate a committed change.

See [state and recovery invariants](./recovery.md) for provider disposal and lifecycle details.
