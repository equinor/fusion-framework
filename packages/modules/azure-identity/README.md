# @equinor/fusion-framework-module-azure-identity

Azure Identity authentication module for the Fusion Framework.
Provides three authentication modes — ambient credentials, interactive browser login, and static token — all registering under the `'auth'` module slot as a drop-in replacement for `@equinor/fusion-framework-module-msal-node`.

Use this package for Node.js processes. Browser applications should use the browser-oriented MSAL module instead.

```mermaid
flowchart LR
  setup["Configurator"] --> mode{"Authentication mode"}
  mode --> ambient["DefaultAzureCredential"]
  mode --> interactive["InteractiveBrowserCredential"]
  mode --> token["Static access token"]
  ambient --> provider["auth provider"]
  interactive --> provider
  token --> provider
  provider --> request["Framework token request"]
```

## When to use

| Scenario | Mode |
|---|---|
| CI/CD with OIDC (GitHub Actions `azure/login`, Azure Pipelines) | `default_credential` |
| Managed identity (Azure VMs, App Service, Container Apps) | `default_credential` |
| Azure CLI login (`az login`) flowing through automatically | `default_credential` |
| CLI tools requiring user sign-in via browser | `interactive` |
| Scripts with a pre-obtained `FUSION_TOKEN` | `token_only` |

Both this module and `@equinor/fusion-framework-module-msal-node` register under the `'auth'` slot, so only one can be active at a time.

## Install

```sh
pnpm add @equinor/fusion-framework-module-azure-identity
```

## Quick start

### Default credential (CI/CD, managed identity)

No configuration needed — credentials are resolved from the environment automatically.

```typescript
import { enableAzureIdentityAuth } from '@equinor/fusion-framework-module-azure-identity';

enableAzureIdentityAuth(configurator);
```

### Interactive browser login

Opens the user's default browser for Azure AD login. Tokens and the `AuthenticationRecord` are cached to the OS keychain so subsequent invocations resolve silently.

```typescript
import { enableAzureIdentityInteractive } from '@equinor/fusion-framework-module-azure-identity';

enableAzureIdentityInteractive(configurator, {
  tenantId: '3aa4a235-...',
  clientId: 'a318b8e1-...',
  redirectPort: 49741,
  onOpen: (url) => console.log(`Open: ${url}`),
});
```

### Static token

Use a pre-obtained access token. Login and logout are not supported.

```typescript
import { enableAzureIdentityTokenOnly } from '@equinor/fusion-framework-module-azure-identity';

const token = process.env.FUSION_TOKEN;
if (!token) throw new Error('FUSION_TOKEN is required');
enableAzureIdentityTokenOnly(configurator, token);
```

### Acquiring tokens

After initialisation, acquire tokens the same way as with the MSAL module:

```typescript
const token = await framework.auth.acquireAccessToken({
  request: { scopes: ['api://my-api/.default'] },
});
```

> [!TIP]
> **For newcomers:** Use `enableAzureIdentityAuth(configurator)` when your process already has an Azure credential, such as managed identity or a CI workload identity.

## Authentication modes

The `default_credential` mode resolves ambient credentials; `interactive` opens a browser and persists its account record; `token_only` exposes a supplied token without login or logout. See [Authentication modes and configuration](./docs/authentication-modes.md) for credential precedence, persistence, the configurator API, and error behavior.

## Exports

| Export | Description |
|---|---|
| `enableAzureIdentityAuth` | Generic enabler with configurator callback |
| `enableAzureIdentityDefaultCredential` | One-liner enabler for `default_credential` mode |
| `enableAzureIdentityInteractive` | One-liner enabler for `interactive` mode |
| `enableAzureIdentityTokenOnly` | One-liner enabler for `token_only` mode |
| `AzureIdentityAuthConfigurator` | Configurator class with type-safe setters |
| `AzureIdentityAuthConfig` | Discriminated union config type |
| `InteractiveAuthOptions` | Options for interactive mode |
| `AuthProviderDefaultCredential` | Provider class for ambient credentials |
| `AuthProviderInteractiveBrowser` | Provider class for browser login |
| `AuthProviderTokenOnly` | Provider class for static tokens |
| `IAuthProvider` | Auth provider interface |
| `AzureIdentityModule` | Module type for generic parameters |
| `azureIdentityModule` | Raw module definition |

### `/mock` subpath

| Export | Description |
|---|---|
| `MockAuthProvider` | Configurable `IAuthProvider` test double — `login`/`logout` work, token and expiry are settable |
| `MockAuthProviderOptions` | Constructor options for `MockAuthProvider` |
| `enableAuthMock` | Registers a `MockAuthProvider` as the `'auth'` module and returns it |
| `createAuthMockModule` | Builds the mock module descriptor for a given `MockAuthProvider` |

> [!NOTE]
> **For experts:** This module and `@equinor/fusion-framework-module-msal-node` both register the `'auth'` slot; a module graph can use only one auth provider.

## FAQ

### Which mode should I use in CI?

Use `default_credential` with the identity source configured by your CI platform, preferably workload identity federation or managed identity.

### Does `default_credential` support interactive login and logout?

No. Ambient credential providers do not represent an interactive user session, so `login()` and `logout()` throw.

### Are interactive tokens persisted?

Yes. The module uses encrypted OS-level cache persistence and stores the interactive `AuthenticationRecord` securely. See the [mode guide](./docs/authentication-modes.md).

### Can I test login, logout, and expiry without Azure?

Yes. `@equinor/fusion-framework-module-azure-identity/mock` exports `enableAuthMock` and `MockAuthProvider` for deterministic auth-state tests.

### Is telemetry required?

No. Operational auth telemetry is optional and is connected only when a telemetry module is present.

## Further reading

- [Authentication modes and configuration](./docs/authentication-modes.md)
