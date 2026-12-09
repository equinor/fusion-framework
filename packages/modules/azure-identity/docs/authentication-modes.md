# Azure Identity Authentication Modes

`@equinor/fusion-framework-module-azure-identity` registers an auth provider under the framework's `'auth'` module slot. Choose one mode per module graph.

> [!TIP]
> **For newcomers:** Use `default_credential` for environment-selected credentials, `interactive` for browser sign-in, and `token_only` when the caller already has a token.

## `default_credential`

This mode uses Azure Identity's `DefaultAzureCredential`. It tries environment credentials (`AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_FEDERATED_TOKEN_FILE`, and related values), workload identity, managed identity, Azure CLI, Azure PowerShell, and Azure Developer CLI credentials in that order. The first available credential depends on the execution environment. In GitHub Actions after `azure/login@v3` with OIDC, the environment credential is available automatically.

`login()` and `logout()` throw because ambient credentials do not provide an interactive session.

> [!WARNING]
> `DefaultAzureCredential` selects the first available credential in its chain, so the active identity can differ between a developer machine, CI, and a deployed workload.

## `interactive`

`enableAzureIdentityInteractive` uses `InteractiveBrowserCredential` with an authorization-code flow through a localhost redirect. On first use it opens the default browser. It saves the `AuthenticationRecord` in OS-level secure storage through `@azure/msal-node-extensions` (Keychain on macOS, DPAPI on Windows, and libsecret on Linux). Later token requests can use the persisted record silently.

```ts
const account = await framework.auth.login({
  request: { scopes: ['api://my-api/.default'] },
});
const token = await framework.auth.acquireAccessToken({
  request: { scopes: ['api://my-api/.default'] },
});
await framework.auth.logout();
```

## `token_only`

`enableAzureIdentityTokenOnly` accepts a pre-obtained token. It does not support `login()` or `logout()`. Prefer `MockAuthProvider` when a test needs to exercise sign-in, sign-out, or token expiry behavior.

## Configurator API

The callback form of `enableAzureIdentityAuth` accepts an `AzureIdentityAuthConfigurator` builder:

```ts
enableAzureIdentityAuth(configurator, (builder) => {
  builder.setInteractive({ tenantId, clientId, redirectPort: 49741 });
  // Alternatives:
  // builder.setConfig({ mode: 'interactive', tenantId, clientId, redirectPort: 49741 });
  // builder.setDefaultCredential();
  // builder.setTokenOnly(token);
});
```

The package also exports dedicated helpers: `enableAzureIdentityDefaultCredential`, `enableAzureIdentityInteractive`, and `enableAzureIdentityTokenOnly`.

## Token cache persistence

The module registers `cachePersistencePlugin` from `@azure/identity-cache-persistence` to enable encrypted OS-level token caching. Interactive mode additionally persists the `AuthenticationRecord` through `@azure/msal-node-extensions`.

## Optional operational telemetry

When telemetry is present, `acquireAccessToken`, `login`, and `logout` produce sanitized duration outcomes:

| Operation | Metric |
|---|---|
| Token acquisition | `fusion.azure-identity.acquire-token.duration` |
| Interactive login | `fusion.azure-identity.login.duration` |
| Interactive logout | `fusion.azure-identity.logout.duration` |

Tokens, scopes, accounts, device codes, and original errors are not recorded. `token_only` providers and telemetry-export requests are not instrumented. Without telemetry the provider remains usable in Node.js.

## Testing

Import `enableAuthMock` from `@equinor/fusion-framework-module-azure-identity/mock` to use `MockAuthProvider` without Azure network calls. Seed account state, then exercise the same `login`, `logout`, and `acquireAccessToken` methods used by consumers.

```ts
import { enableAuthMock } from '@equinor/fusion-framework-module-azure-identity/mock';

const auth = enableAuthMock(configurator, (mock) => {
  mock.setAccount({ username: 'ada@equinor.com', signedOut: true });
});
await auth.login({ request: { scopes: ['User.Read'] } });
auth.setExpiresOn(new Date(Date.now() - 1000));
```
