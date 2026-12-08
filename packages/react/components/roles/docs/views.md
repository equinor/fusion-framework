# Roles V2 React views

`RolesView` is the ready-made interface from
`@equinor/fusion-framework-react-components-roles`. Render it under `RolesProvider`; omit `compact`
for the application overview or set `compact` for narrow menus and side sheets.

> [!IMPORTANT]
> `RolesView` consumes state from `RolesProvider`; render it within that provider rather than mounting it as a standalone view.

```mermaid
flowchart TD
    Provider["RolesProvider state"] --> Overview["RolesView"]
    Overview --> Active["Active access"]
    Overview --> Claimable["Claimable assignments"]
    Overview --> Expired["Recent expired shortcuts in compact mode"]
    Claimable --> Dialog["Audited activation dialog"]
```

## Application overview

The default `RolesView` presents active and claimable role information, including loading, retry,
empty, and activation states. Use it when the application wants the shared Roles V2 UI rather than
custom collection controls.

## Compact tabs

The compact view uses Claimable, Active, and Expired tabs, activation switches, and separate
information dialogs instead of application-view cards.

- **Claimable** contains available assignments. Active claims remain here with a checked switch for
  deactivation.
- **Active** is informational. It brings together effective access from
  `useActiveAccessRoleAssignments`, active claims from `useClaimableRoleAssignments`, and standing
  assignments from `useRoleAssignments`. The standing assignment source is authoritative; do not
  infer provenance from `assignmentType`.
- **Expired** provides shortcuts for up to three eligible assignments whose prior activation ended
  within the previous seven days, newest first. Other recently expired assignments remain in
  Claimable. Selecting a switch opens the audited activation dialog.

Role information includes description, assignment reasons, entitlement validity, scope, and current
activation status. Expiry of a previous activation is distinct from entitlement validity.

## Screenshots

The examples below use mocked Roles V2 assignments from the React Roles cookbook.

### Claimable assignments

An unchecked switch opens the activation dialog. A checked switch identifies an active claim and
deactivates it.

![Compact Roles view showing claimable assignments](./images/compact-roles-claimable.png)

### Active assignments

Active is a read-only overview of effective, claimed, and assigned access, with activation expiry
and role information.

![Compact Roles view showing active assignments](./images/compact-roles-active.png)

### Expired assignments

Expired shows up to three eligible assignments from the previous seven days. The rest remain
available in Claimable.

![Compact Roles view showing recently expired assignments](./images/compact-roles-expired.png)

### Required-access recovery

The built-in recovery distinguishes an unknown access role, a role with no eligible claim, one
eligible claim, multiple eligible claims, and the audited activation dialog:

![An access role that is not registered in Roles V2](./images/role-does-not-exist.png)

![An existing access role that the signed-in account cannot claim](./images/role-not-claimable.png)

![One claimable role that grants the required access role](./images/single-claimable-role.png)

![Two claimable roles that grant the same required access role](./images/role-claim-options.png)

![Role activation dialog with reason and duration](./images/role-claim-dialog.png)

See [recovery invariants](./recovery.md) before replacing the built-in UI or changing host recovery
placement.
