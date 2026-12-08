# MSAL Node configuration and operations

This guide covers authentication modes, failure handling, token persistence, and tests for `@equinor/fusion-framework-module-msal-node`.

> [!TIP]
> **For newcomers:** Use `device_code` for an interactive CLI, `silent` when
> credentials are cached, and `token_only` when the caller supplies a token.

## Configure each authentication mode

`enableAuthModule(configurator, configure)` registers an `auth` module. The configurator defaults to `interactive`; choose the mode explicitly so runtime behavior is visible in the host configuration.

### Device code

Device-code flow displays a short code and verification URL. It does not start a local callback server and is the recommended interactive flow for CLI tools.

```ts
enableAuthModule(configurator, (builder) => {
  builder.setMode('device_code');
  builder.setClientConfig(tenantId, clientId);
  builder.setDeviceCodeCallback((response) => console.log(response.message));
});
```

### Interactive browser flow

Interactive mode opens a browser and uses a local callback server. Configure the client and a server port:

```ts
enableAuthModule(configurator, (builder) => {
  builder.setMode('interactive');
  builder.setClientConfig(tenantId, clientId);
  builder.setServerPort(3000);
  builder.setServerOnOpen((url) => console.log(`Open ${url}`));
});
```

Use `setServerOnOpen` to control how the login URL is presented. A busy port or a browser that does not complete login can cause callback failure or timeout.

### Silent cached credentials

Silent mode uses the persistent MSAL cache and does not prompt the user:

```ts
enableAuthModule(configurator, (builder) => {
  builder.setMode('silent');
  builder.setClientConfig(tenantId, clientId);
});
```

If there is no cached account, `acquireAccessToken` throws `NoAccountsError`. If MSAL cannot silently acquire the token, handle `SilentTokenAcquisitionError` at the application boundary and choose whether user interaction is possible.

### Caller-supplied token

`token_only` mode passes through a static token and does not create an MSAL client:

```ts
enableAuthModule(configurator, (builder) => {
  builder.setMode('token_only');
  builder.setAccessToken(accessToken);
});
```

Treat the input token as a secret. Do not write it to logs or source control. `login` and `logout` are not supported by this mode.

> [!CAUTION]
> Caller-supplied tokens grant bearer permissions; keep them out of logs, source
> control, and untrusted output.

## Acquire a token and handle errors

Every mode exposes `IAuthProvider.acquireAccessToken({ request: { scopes } })`. `interactive` and `device_code` implement `login`; silent mode does not start a sign-in flow. MSAL-backed providers inherit `logout`, which clears cached accounts; token-only mode throws for both `login` and `logout`.

```ts
import {
  NoAccountsError,
  SilentTokenAcquisitionError,
} from '@equinor/fusion-framework-module-msal-node/error';

try {
  const token = await modules.auth.acquireAccessToken({
    request: { scopes: ['api://your-api-id/.default'] },
  });
  await callApi(token);
} catch (error) {
  if (error instanceof NoAccountsError) {
    // No persistent account exists; begin an allowed sign-in flow.
  } else if (error instanceof SilentTokenAcquisitionError) {
    // Cached credentials could not produce this token.
  } else {
    throw error;
  }
}
```

The package also exports `AuthServerError` for callback/token-exchange failures and `AuthServerTimeoutError` for a callback server that times out. Preserve the original error as context and do not retry an interactive operation blindly.

## Persistent cache requirements

`setClientConfig` lazily constructs `PublicClientApplication` with a cache plugin backed by optional `@azure/msal-node-extensions`. The extension uses native OS credential-store support, encrypts the cache for the current user, and writes its cache file under the user root directory (or an OS temporary directory fallback).

Token-only mode does not load the extension. Device-code, interactive, and silent modes that use `setClientConfig` require the native persistence dependency and a supported user credential store. If the optional native extension cannot load, use the platform credential-store setup in [libsecret troubleshooting](./libsecret.md) or configure an appropriate prebuilt client with `setClient`.

## Test authentication behavior

`@equinor/fusion-framework-module-msal-node/mock` exports `enableAuthMock`, `MockAuthProvider`, `MockAuthProviderOptions`, and `createAuthMockModule`. Its provider changes signed-in state on `login`/`logout`, allows token and expiry control, and makes no Entra ID network calls.

```ts
import { enableAuthMock } from '@equinor/fusion-framework-module-msal-node/mock';

const auth = enableAuthMock(configurator, (mock) => {
  mock.setAccount({ username: 'ada@example.com', signedOut: true });
});
await auth.login({ request: { scopes: ['User.Read'] } });
auth.setExpiresOn(new Date(Date.now() - 1_000));
```

Use the real module with a stubbed `IAuthProvider` when the test needs to verify consumer wiring rather than MSAL provider behavior.

## Operational telemetry

When a telemetry module is present, the provider records `fusion.msal-node.acquire-token.duration`, `fusion.msal-node.login.duration`, and `fusion.msal-node.logout.duration`, with one sanitized `.failure` exception per failed operation. An interactive or device-code login started inside a token request is also recorded as a `login`.

Tokens, scopes, accounts, device codes, and original errors are never recorded. Results and thrown errors are unchanged. Static `token_only` providers are not instrumented, and operations marked with `markTelemetryExportRequest` are not recorded to prevent exporter recursion.
