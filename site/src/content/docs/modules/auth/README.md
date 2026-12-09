---
title: Authentication
description: Choose and configure browser or Node.js authentication for Fusion Framework.
category: Module
tag:
  - authentication
  - MSAL
  - Microsoft Entra ID
---

# Authentication in Fusion Framework

Fusion Framework authentication modules acquire access tokens for protected APIs and expose
authentication through the `auth` module slot. Choose the provider for the runtime: browser
applications use `@equinor/fusion-framework-module-msal`; Node.js tools and services use either
`@equinor/fusion-framework-module-msal-node` or
`@equinor/fusion-framework-module-azure-identity`.

```mermaid
flowchart LR
  Browser["Browser SPA"] --> BrowserAuth["@equinor/fusion-framework-module-msal"]
  Cli["Node.js CLI or service"] --> Choice{"Credential model"}
  Choice --> NodeMsal["@equinor/fusion-framework-module-msal-node"]
  Choice --> AzureIdentity["@equinor/fusion-framework-module-azure-identity"]
  BrowserAuth --> Entra["Microsoft Entra ID"]
  NodeMsal --> Entra
  AzureIdentity --> Entra
  Entra --> Token["Access token"]
  Token --> Api["Protected API"]
```

## Choose an authentication module

| Runtime and need | Package | Typical use |
|---|---|---|
| Browser SPA using MSAL Browser | `@equinor/fusion-framework-module-msal` | Portal or framework host; SSO, redirect, popup, and browser token acquisition |
| Node.js using MSAL's account/cache model | `@equinor/fusion-framework-module-msal-node` | CLI login, device-code flow, cached user credentials, or externally supplied tokens |
| Node.js using Azure Identity credentials | `@equinor/fusion-framework-module-azure-identity` | Managed identity, workload identity, CI OIDC, Azure CLI, interactive login, or static tokens |

Both Node.js packages register an `auth` module. Select one provider per framework instance; do
not enable both in the same module graph. Their credential modes and caching differ, so choose
based on how the process receives its identity rather than on the API it calls.

> [!TIP]
> **For newcomers:** Start with the app or portal host's authentication configuration. A
> hosted app usually inherits the portal's `auth` module and only needs to request a token
> with the required API scopes.

## Configure browser MSAL

`enableMSAL` and `configureMsal` are exported by
`@equinor/fusion-framework-module-msal`. Configure the MSAL client in the host framework that
owns authentication:

```ts
import { enableMSAL } from '@equinor/fusion-framework-module-msal';

enableMSAL(configurator, (builder) => {
  builder.setClientConfig({
    auth: {
      clientId: 'your-client-id',
      tenantId: 'your-tenant-id',
    },
  });
  builder.setRequiresAuth(true);
});
```

`setRequiresAuth(true)` makes initialization wait for authentication. Leave that requirement
off when the host must render signed-out content or allow optional access. In an application
hosted by the Fusion portal, the root framework normally configures and shares the auth
provider; application code should consume it rather than configure a second MSAL client.

## Node.js authentication choices

Use `@equinor/fusion-framework-module-msal-node` when you specifically need MSAL Node
behavior, such as device-code login, silent reuse of its encrypted token cache, or a static
token passed into an automation process. Its `enableAuthModule` function registers the
provider in the `auth` slot.

Use `@equinor/fusion-framework-module-azure-identity` when you want Azure Identity's
credential chain. `enableAzureIdentityAuth` supports `default_credential`, `interactive`,
and `token_only`; the package also exports
`enableAzureIdentityDefaultCredential`, `enableAzureIdentityInteractive`, and
`enableAzureIdentityTokenOnly`. `DefaultAzureCredential` is a good fit for managed identity,
workload identity, Azure CLI, and CI environments with federated credentials.

Neither Node package should be used to authenticate browser code. Do not put client secrets
or long-lived access tokens in frontend bundles.

> [!CAUTION]
> Client secrets and long-lived access tokens in frontend bundles are exposed to every user;
> keep browser authentication in the host's supported MSAL flow.

> [!NOTE]
> **For experts:** `@equinor/fusion-framework-module-msal` also exports `MsalClient`,
> `IMsalProvider`, `IMsalClient`, `MsalModuleVersion`, and the `AccountInfo` and
> `AuthenticationResult` types. The browser package supports a compatibility proxy for
> child scopes; configure the owning provider at the root rather than creating duplicate
> interactive sessions.

## Related guides

- [Getting started with a Fusion app](../../guide/app/getting-started.md)
- [MSAL React app cookbook](/cookbooks/react-app-msal/)
- [Framework CLI authentication](/cli/docs/auth/)

## FAQ

### Should an app configure MSAL itself?

Usually not when it runs inside a Fusion portal. The host owns authentication and shares the
provider with the app. A standalone host configures its own `auth` module.

### Which Node.js package should I choose?

Choose `@equinor/fusion-framework-module-msal-node` for MSAL Node account/cache behavior and
its interactive or device-code sign-in flows. Choose
`@equinor/fusion-framework-module-azure-identity` when Azure Identity's environment-based
credential chain is the better fit.

### Can both Node providers be registered together?

No. They both register the module name `auth`. Choose and enable one provider for a given
framework instance.

### Does token acquisition require a separate auth module for every API?

No. The auth provider acquires tokens for requested scopes. Configure HTTP clients with the
appropriate scopes for the API, then let the client use the shared provider.
