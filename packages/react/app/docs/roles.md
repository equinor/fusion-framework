# Roles V2 hooks in `@equinor/fusion-framework-react-app`

The app `/roles` entry point exposes `useAccessRole`, `useHasAccessRole`, and `requireRoles`. The app-scoped
hooks backed by the configured `@equinor/fusion-framework-module-roles`; they do not configure the
module. Use the separate React components package when you need the full Roles V2 overview or
required-access recovery UI.

```mermaid
flowchart TD
    Host["App configurator enables Roles module"] --> Hook["useAccessRole(accessRoleName)"]
    Hook --> Check["Check active and claimable access"]
    Check --> UI["Loading, error, access, or claim action"]
    UI --> Mutation["Activate claimable assignment"]
    Mutation --> Refresh["Re-check access state"]
```

## Check access and render each state

`useAccessRole(accessRoleName)` checks the exact, case-sensitive access-role name when mounted. It
returns separate check and activation state. Mutation input uses a **claimable assignment ID**, not
the access-role name.

```tsx
import { useState } from 'react';
import { useAccessRole } from '@equinor/fusion-framework-react-app/roles';

export function ReportsGate({ assignmentId }: { assignmentId?: string }) {
  const role = useAccessRole('Reports.Read');
  const [actionError, setActionError] = useState<unknown>();

  if (role.isChecking) return <p>Checking Reports.Read…</p>;
  if (role.checkError) return <p role="alert">Could not check access.</p>;
  if (role.hasAccessRole) return <Reports />;

  const claim = () => {
    if (!assignmentId) return;
    setActionError(undefined);
    void role.activateClaimableRoleAssignment({
      assignmentId,
      reason: 'Open reports',
      hours: 2,
    }).catch(setActionError);
  };

  return role.hasClaimableRoleAssignmentForAccessRole ? (
    <>
      {role.isActivating ? <p>Requesting access…</p> : null}
      {actionError || role.activationError
        ? <p role="alert">Could not activate this role.</p>
        : null}
      <button type="button" disabled={!assignmentId || role.isActivating} onClick={claim}>
        Claim access
      </button>
    </>
  ) : <p>This account has no claimable assignment for Reports.Read.</p>;
}
```

Always consume a rejected activation promise in the event handler. `activationError` also exposes
the failure to render; activation success triggers a fresh access check.

## Exports and setup

The `/roles` entry point exports `useAccessRole`, `UseAccessRoleResult`, `useHasAccessRole`,
`UseHasAccessRoleOptions`, `UseHasAccessRoleResult`, `ActivateClaimableRoleAssignmentInput`, and
`RolesModule`. The host must enable Roles V2 and provide the module through the app scope.

Use `useHasAccessRole` for a boolean-oriented access check. Use `useAccessRole` when the UI needs to
distinguish checking, check errors, claimability, activation, and activation errors.

> [!TIP]
> **For newcomers:** Treat `isChecking` as a loading state and `checkError` as distinct from the
> user's lack of access. Never show a claim action until `hasClaimableRoleAssignmentForAccessRole`
> is true and an assignment ID is available.

## Protect route navigation

With the Roles module enabled, export `middleware = [requireRoles(['Reports.Read'])]` from a
Fusion route module. The gate runs before the route loader or action. This is separate from the
render-time hooks and does not replace backend authorization. See
[Role-gated routes](../../router/docs/require-roles.md) for layout inheritance and failure handling.

## FAQ

### Does this hook protect a backend request?

No. It informs UI behavior. The backend must authorize every protected operation.

### What should an app render while checking?

Use `isChecking`; the access and claimable results can be `undefined` during the initial check.

### What identifier does activation accept?

`assignmentId` is the claimable assignment's ID. It is not an access-role name or role-definition ID.

### What happens if activation fails?

The returned promise rejects and `activationError` is updated. Catch the rejection in event handlers
and show a retryable error.

> [!NOTE]
> **For experts:** After successful activation, `useAccessRole` refreshes its check and keeps check
> and mutation failures separate. The UI state is not an authorization boundary; server operations
> must enforce access independently.

## Further reading

- [Roles V2 React components and recovery](../../components/roles/README.md)
- [Roles module setup](../../../modules/roles/README.md)
