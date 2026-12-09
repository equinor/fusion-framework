# Application Authentication Inheritance

`configureModules` creates an `AppConfigurator` that registers `auth` with `event` and `http` before the application callback runs. It initializes the app modules with `fusion.modules` as the parent reference.

> [!TIP]
> **For newcomers:** A portal-hosted app inherits its auth provider through `configureModules`; register a separate provider only when custom authentication is intentional.

For portal-hosted applications, MSAL reuses the parent auth provider through its version-compatible proxy path. The app shares the portal's client and active account without starting another login flow. This behavior is separate from telemetry and is specific to the `configureModules` bootstrap.

## Roles V2 in a hosted app

An ordinary hosted application can register `enableRoles` without calling `enableMSAL`. The Roles client reads the inherited account before account-scoped operations, so later parent account changes and sign-out are observed. If no account is available, the operation reports `RequiredAccessRolesError` rather than initiating another login.

## Deliberate custom authentication

When an app must use a separate auth provider, configure MSAL with `builder.setProvider(customAuthProvider)`. An explicitly supplied provider remains authoritative, including while signed out. A bare `enableMSAL` call is redundant for the default hosted case, and client settings alone do not replace the inherited provider.

This inheritance behavior does not apply to a bare `ModulesConfigurator` bootstrap. Use the `configureModules` factory when relying on the application-host contract.
