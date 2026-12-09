# Roles V2 authorization and required-role recovery

This guide covers account inheritance, startup requirements, exact role matching, and recovery for `@equinor/fusion-framework-module-roles`.

## Authentication and service-discovery prerequisites

The default Roles client resolves the `rolesv2` service through a local or inherited `serviceDiscovery` provider. It also resolves the configured `auth` provider and reads its current `account.localAccountId` for each account-scoped operation.

An ordinary portal-hosted app generally inherits authentication and service discovery from its host. The app does not need to call `enableMSAL` again unless it deliberately supplies a custom authentication provider. A custom provider set through `enableMSAL(..., builder => builder.setProvider(...))` takes precedence over inherited authentication; if it has no active account, Roles fails rather than falling back to the parent account.

A standalone `ModulesConfigurator` host must register compatible auth and service-discovery modules, or provide a custom Roles client with `RolesModuleConfigurator.setClient`. Roles does not recursively search arbitrary parent registries.

```ts
import { enableMSAL } from '@equinor/fusion-framework-module-msal';
import { enableRoles } from '@equinor/fusion-framework-module-roles';

enableMSAL(configurator, (builder) => {
  builder.setProvider(customAuthProvider);
});
enableRoles(configurator);
```

`enableMSAL` is shown only when the app intentionally replaces inherited auth. A plain `enableRoles(configurator)` is the normal hosted-app path.

## Require access roles during startup

`requireAccessRoles` checks the current account before module initialization completes. Matching is exact and case-sensitive against Roles V2 `accessRoleName`. Every configured requirement must be active for the account.

```ts
enableRoles(configurator, (builder) => {
  builder.requireAccessRoles(['Reports.Read', 'Reports.Export']);
});
```

If requirements are not configured, Roles does not block startup. Repeated `requireAccessRoles` calls accumulate requirements. A callback can compute names from module configuration context; it must return an array.

The built-in startup check is name-only and accepts global active assignments. Scoped role assignments require an application-specific, scope-aware authorization flow. Roles UI checks do not replace backend authorization.

> [!CAUTION]
> These checks guide client UI only; the backend must still authorize every
> protected operation.

## Handle failed startup requirements

Missing role requirements reject initialization with `RequiredAccessRolesError`. The error identifies missing role names and carries the provider for supported recovery calls.

Call `getRequiredAccessRoleStatuses()` to learn whether each required role exists and which global claimable assignments can currently grant it:

```ts
try {
  await configurator.initialize();
} catch (error) {
  if (RequiredAccessRolesError.is(error) && error.provider) {
    const statuses = await error.provider.getRequiredAccessRoleStatuses(
      error.missingAccessRoles,
    );
    showRoleRecovery(statuses);
  }
}
```

The error's precise public fields are declared by `RequiredAccessRolesError`; use those fields rather than parsing its message. A status marks role existence and lists currently activatable global claimable assignments. It does not expose a scoped-authorization decision.

## Active versus claimable state

`getActiveAccessRoleAssignments()` returns currently effective, deduplicated access-role assignments. The endpoint drops provenance, so `assignmentType` cannot reliably tell whether an active role came from a standing grant or an activated claim.

`getConsolidatedRoleAssignments()` reads standing, non-claimable assignments directly. These assignments are not necessarily permanent; they may be bounded by `validFrom` and `validTo`. Unlike the active and claimable collections, consolidated assignments do not have an `isActive` flag.

`getConsolidatedClaimableRoleAssignments()` lists assigned claimable roles, including future, expired, and already-active assignments. Use `hasClaimableRoleAssignmentForAccessRole(name)` to ask whether a global assignment is currently eligible to activate. Eligibility excludes scoped, future, expired, and already-active assignments, then checks expanded `accessRoleMappings`.

## Claim activation guard

Before activation, the provider dispatches the cancelable `onRoles.activateClaimableRoleAssignment` event when the event module is enabled. A listener can prevent the request with `preventDefault()`.

```ts
modules.event.addEventListener(
  'onRoles.activateClaimableRoleAssignment',
  (event) => {
    if (!mayActivateRole(event.detail.assignmentId)) {
      event.preventDefault();
    }
  },
);
```

`activateClaimableRoleAssignment` requires a non-empty audit reason of at most 500 characters and an integer duration from 1 through 24 hours. An event cancellation becomes `ActivateClaimableRoleAssignmentError`; it is not sent to Roles V2.

## Error behavior

All provider failures are represented by `RolesError` subclasses. `RolesError.is(error)` safely narrows an unknown thrown value. Service validation and transport failures remain available as `cause`.

| Error | Meaning |
|---|---|
| `RequiredAccessRolesError` | Missing active account or required access roles |
| `ActivateClaimableRoleAssignmentError` | Activation rejected, cancelled, or failed |
| `DeactivateClaimableRoleAssignmentError` | Deactivation request failed |
| `RolesError` | Other provider, configuration, client, or request failures |

Use the `/errors` subpath when importing error classes separately.
