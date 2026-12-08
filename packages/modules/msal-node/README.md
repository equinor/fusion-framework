# `@equinor/fusion-framework-module-msal-node`

`@equinor/fusion-framework-module-msal-node` provides MSAL Node authentication for Fusion Framework command-line tools and Node.js services. Choose an authentication mode based on where user interaction and token persistence are available. For browser applications, use `@equinor/fusion-framework-module-msal`.

## Authentication data flow

```mermaid
flowchart LR
  A["Fusion Node process"] --> B{"Configured mode"}
  B -->|device_code| C["Device-code login"]
  B -->|interactive| D["Browser and local callback"]
  B -->|silent| E["Persistent token cache"]
  B -->|token_only| F["Supplied access token"]
  C --> G["IAuthProvider"]
  D --> G
  E --> G
  F --> G
  G --> H["acquireAccessToken"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-msal-node
```

## Configure device-code authentication

```ts
import { ModulesConfigurator } from '@equinor/fusion-framework-module';
import { enableAuthModule } from '@equinor/fusion-framework-module-msal-node';

const configurator = new ModulesConfigurator();
enableAuthModule(configurator, (builder) => {
  builder.setMode('device_code');
  builder.setClientConfig('your-tenant-id', 'your-client-id');
  builder.setDeviceCodeCallback((response) => console.log(response.message));
});

const modules = await configurator.initialize();
const accessToken = await modules.auth.acquireAccessToken({
  request: { scopes: ['https://graph.microsoft.com/.default'] },
});
```

The callback is optional; by default the device-code response message is written to the console. `enableAuthModule` registers the provider under the module key `auth`.

> [!TIP]
> **For newcomers:** Device-code login is the recommended CLI flow when a local callback server is not desirable. `token_only` is appropriate when a trusted caller supplies a token.

## Select an authentication mode

| Mode | Use case | Configuration |
|---|---|---|
| `device_code` | CLI login without a local server; recommended for CLI tools | `setClientConfig(tenantId, clientId)`; optional `setDeviceCodeCallback` |
| `interactive` | Browser login with a local callback server | `setClientConfig`; optional `setServerPort` and `setServerOnOpen` |
| `silent` | Reuse a cached account in a background process | `setClientConfig` |
| `token_only` | CI or automation with a pre-obtained token | `setAccessToken(token)` |

`interactive` is the configurator default. Explicit `login` is implemented by `interactive` and `device_code`; silent mode does not start a sign-in flow. MSAL-backed modes can clear their token cache through `logout`; `token_only` does not support either operation.

The `IAuthProvider` token contract is `acquireAccessToken({ request: { scopes }, interactive? })`. The optional `interactive` flag is part of the shared contract; actual fallback behavior is determined by the configured mode.

## Error reference

| Error export | Meaning |
|---|---|
| `NoAccountsError` | Silent acquisition has no cached account |
| `SilentTokenAcquisitionError` | MSAL could not acquire a token silently |
| `AuthServerError` | Interactive callback or token exchange failed |
| `AuthServerTimeoutError` | Interactive callback server timed out |

Import these classes from `@equinor/fusion-framework-module-msal-node/error`. Preserve the original thrown error and make interactive recovery a deliberate host decision; background processes cannot assume a browser or keychain exists.

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-msal-node` | `enableAuthModule`, `authModule`, `AuthProvider`, `AuthProviderDeviceCode`, `IAuthProvider`, `IAuthConfigurator`, `AuthConfig` | Configure Node authentication |
| `@equinor/fusion-framework-module-msal-node/error` | `NoAccountsError`, `SilentTokenAcquisitionError`, `AuthServerError`, `AuthServerTimeoutError` | Branch on authentication failures |
| `@equinor/fusion-framework-module-msal-node/mock` | `enableAuthMock`, `MockAuthProvider`, `MockAuthProviderOptions`, `createAuthMockModule` | Test sign-in, sign-out, and token expiry without Entra ID |

`@equinor/fusion-framework-module-msal-node/error` exports the four typed errors listed above. The root entry point exposes `IAuthProvider` and `IAuthConfigurator`; import test-only mock types from `/mock` instead of depending on internal source files.

| Configurator method | Applies to |
|---|---|
| `setClientConfig(tenantId, clientId)` | Persistent MSAL modes |
| `setClient(client)` | Supply an existing `PublicClientApplication` |
| `setServerPort(port)` / `setServerOnOpen(callback)` | `interactive` callback server |
| `setDeviceCodeCallback(callback)` | `device_code` display |
| `setAccessToken(token)` | `token_only` |

> [!NOTE]
> **For experts:** `setClientConfig` creates a persistent MSAL client and requires the optional native cache extension and an available OS credential store. `token_only` avoids MSAL client/cache initialization.

## FAQ

### Which mode should a CLI use?

Prefer `device_code` when a user can authenticate on another device. Use `interactive` when opening a browser and receiving a local callback is acceptable.

### What happens when silent authentication has no account?

`NoAccountsError` indicates that no cached account is available. Perform an interactive or device-code sign-in before retrying silent acquisition.

### Is token persistence required for every mode?

No. `setClientConfig` uses a persistent cache and needs the optional `@azure/msal-node-extensions` native dependency. `token_only` uses the supplied token directly and does not create that cache.

### Who owns the provider lifecycle?

The Fusion module configurator owns module initialization/disposal. Do not create a second provider just to retrieve a token; use `modules.auth`.

### How can tests exercise login and expiry?

Use the `/mock` entry point. `token_only` is useful for a fixed-token path but cannot simulate login/logout state changes or token expiry.

## Further reading

- [Mode configuration, errors, and token persistence](./docs/operations.md)
- [Native credential-store troubleshooting](./docs/libsecret.md)
