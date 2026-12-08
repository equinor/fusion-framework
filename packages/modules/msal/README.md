# `@equinor/fusion-framework-module-msal`

`@equinor/fusion-framework-module-msal` integrates MSAL Browser authentication with Fusion Framework. Use it in browser applications that need Entra ID sign-in and access tokens. It is not the Node.js authentication package; use `@equinor/fusion-framework-module-msal-node` for command-line and server processes.

## Authentication flow

```mermaid
sequenceDiagram
  participant App as "Fusion application"
  participant Module as "MSAL module"
  participant Entra as "Microsoft identity platform"
  participant API as "Protected API"
  App->>Module: initialize auth provider
  Module->>Entra: process redirect or silent request
  Entra-->>Module: account and token result
  App->>Module: acquireAccessToken(scopes)
  Module-->>App: access token or undefined
  App->>API: authenticated request
```

The module handles MSAL client initialization and pending redirect results. `setRequiresAuth(true)` asks initialization to establish an authenticated account; leave it false when authentication should be initiated by the application.

## Install

```sh
pnpm add @equinor/fusion-framework-module-msal
```

## Configure and acquire a token

```ts
import { ModulesConfigurator } from '@equinor/fusion-framework-module';
import { enableMSAL } from '@equinor/fusion-framework-module-msal';

const configurator = new ModulesConfigurator();
enableMSAL(configurator, (builder) => {
  builder.setClientConfig({
    auth: {
      clientId: 'your-client-id',
      tenantId: 'your-tenant-id',
    },
  });
  builder.setRequiresAuth(false);
});

const modules = await configurator.initialize();
const accessToken = await modules.auth.acquireAccessToken({
  request: { scopes: ['User.Read'] },
});
```

The example uses the `auth` provider from the initialized modules map. `acquireAccessToken` returns a token string or `undefined`; `login` returns the full login result for interactive flows.

> [!TIP]
> **For newcomers:** Configure the client once, initialize the module set, then request a token for the exact resource scopes your API requires.

## Common authentication patterns

### Request a token

Pass scopes in the modern MSAL request shape:

```ts
const token = await modules.auth.acquireAccessToken({
  request: { scopes: ['api://your-api-id/.default'] },
});
```

The legacy top-level `scopes` option remains supported for compatibility; new code should use `request.scopes`.

### Start an interactive login

`login` accepts a request and optional `behavior` (`'popup'` or `'redirect'`). Silent acquisition may be attempted first; choose the interactive behavior according to the host application's navigation model.

```ts
const result = await modules.auth.login({
  request: { scopes: ['User.Read'] },
  behavior: 'popup',
});
```

### Handle redirect completion

The module processes pending redirect state during provider initialization. `handleRedirect()` is also available on `IMsalProvider` for applications that explicitly manage that step.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-msal` | `enableMSAL`, `configureMsal`, `module`, `MsalClient`, `IMsalProvider`, `IMsalClient`, `MsalModuleVersion`, `AccountInfo`, `AuthenticationResult` | Browser auth setup and provider APIs |
| `@equinor/fusion-framework-module-msal/v4` | `createProxyProvider` and v4 compatibility types | Proxy a v5 implementation for v4-compatible callers |
| `@equinor/fusion-framework-module-msal/mock` | `enableMsalMock`, `MsalMockClient`, `MsalMockConfigurator`, `createMsalMockClient`, `createMockToken`, `decodeJwtSegment` | Deterministic authentication tests |

See [API reference](./docs/api-reference.md) for the builder and provider surface.

> [!NOTE]
> **For experts:** The module registers as `auth`. Child module scopes can reuse a compatible parent provider; explicitly configure a local provider only when you intend to replace that inherited authentication context.

## FAQ

### Should I enable MSAL in every application scope?

Usually not. A child scope may inherit the host's provider. Add local MSAL configuration only when the child intentionally owns a separate authentication provider.

### What should happen when silent token acquisition needs interaction?

Handle the failure at the application boundary and call `login` with an interactive behavior when appropriate. Do not assume a token is always returned; `acquireAccessToken` can resolve to `undefined`.

### Does this package handle API authorization?

No. It obtains tokens for requested scopes. The protected API must validate tokens and enforce authorization.

### How do I test without contacting Entra ID?

Import test helpers from `/mock`. The mock keeps the production module/provider path while substituting the external identity client.

### What does `/v4` change?

It is the explicit native-v4 compatibility entry point. The root entry point includes the framework module and compatibility surfaces; consult the migration guide before changing imports.

## Further reading

- [Configuration and provider API](./docs/api-reference.md)
- [Backend-issued authorization-code flow](./docs/auth-code-flow.md)
- [Testing with the mock entry point](./docs/testing.md)
- [Version management](./docs/version-management.md)
- [Migration from MSAL v2 to v4](./docs/migration-v2-to-v4.md)
- [Troubleshooting](./docs/troubleshooting.md)
- [Operational telemetry and privacy](./docs/telemetry.md)
