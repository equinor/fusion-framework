# MSAL operational telemetry

The MSAL provider emits bounded operational records through the optional telemetry module. Authentication return values and thrown errors are unchanged.

## Measured operations

The provider records `fusion.msal.<operation>.duration` for:

- `acquire-token`
- `login`
- `logout`
- `handle-redirect`
- `exchange-auth-code`

Each terminal operation has a `success`, `failure`, or `cancelled` outcome. User cancellation and acquisition suppressed inside MSAL's hidden iframe are cancellations, not failures. A failed operation adds one sanitized `.failure` exception. A failed silent login before an interactive fallback can emit `fusion.msal.silent-login-fallback`.

## Privacy and recursion boundaries

Records do not include tokens, scopes, account details, usernames, login hints, authorization codes, or original exception values. Token acquisition marked with `markTelemetryExportRequest` is not recorded, preventing authenticated exporter requests from producing telemetry about their own export.

Remaining legacy `module-msal.*` notifications omit usernames, requested/default scopes, and logout redirect URIs. `canLoginSilently` is recorded only as a boolean. Consumers should migrate from the older `module-msal.acquireToken` measurement and dynamic error names to the stable operational records above.

See the shared [`@equinor/fusion-framework-module-telemetry` operational telemetry guide](../../telemetry/docs/operational-telemetry.md) for adapter and lifecycle configuration.
