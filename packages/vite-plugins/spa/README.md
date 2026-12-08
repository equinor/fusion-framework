---
title: Fusion Framework Vite SPA Plugin
description: >
  Development-only Vite plugin for serving the Fusion SPA shell, injecting
  template environment values, and bootstrapping authentication and a portal.
tags:
  - fusion-framework
  - vite-plugin
  - spa
  - app-development
  - dev-server
keywords:
  - '@equinor/fusion-framework-vite-plugin-spa'
  - vite
  - service-worker
  - service-discovery
  - msal
---

# @equinor/fusion-framework-vite-plugin-spa

`@equinor/fusion-framework-vite-plugin-spa` serves a Fusion SPA shell during
Vite development. It injects template environment values, initializes Fusion
authentication and service discovery, loads a portal by manifest, and
registers a service worker for authenticated request rewriting. It is
intended for non-production development, most often through
`@equinor/fusion-framework-cli` and `@equinor/fusion-framework-dev-server`.

**Development only:** this plugin is not a production hosting or
authentication solution. Mock tokens are unsigned and must never be sent to
production services.

## SPA bootstrap flow

```mermaid
flowchart LR
  Browser["Browser requests HTML"] --> Vite["Vite dev server"]
  Vite --> Shell["SPA HTML and bootstrap"]
  Shell --> Auth["Initialize MSAL and service discovery"]
  Auth --> Worker["Register service worker"]
  Auth --> Manifest["Fetch portal manifest and config"]
  Manifest --> Portal["Load and render portal"]
  Worker --> Api["Rewrite API requests and attach tokens"]
```

> [!TIP]
> **For newcomers:** start with `ffc app dev`; the CLI configures this plugin
> and the API proxy for you. Use the lower-level Vite plugin directly only
> when you own the development server configuration.

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-spa
```

For app development, install the Fusion CLI instead and use `ffc app dev`.
The CLI and Dev Server configure this package together with service discovery,
React HMR, and the API service plugin.

## Smallest direct Vite configuration

The default bootstrap requires portal, service-discovery, MSAL, and
service-worker values. For a direct Vite setup, point service discovery at an
endpoint available to the browser and configure the service proxy separately
if needed.

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { fusionSpaPlugin } from
  '@equinor/fusion-framework-vite-plugin-spa';

export default defineConfig({
  plugins: [
    fusionSpaPlugin({
      generateTemplateEnv: () => ({
        title: 'My Fusion app',
        portal: { id: '@equinor/fusion-framework-dev-portal' },
        serviceDiscovery: {
          url: 'https://discovery.example.com/services',
          scopes: ['api://discovery/.default'],
        },
        msal: {
          tenantId: 'tenant-id',
          clientId: 'client-id',
          redirectUri: '/authentication/login-callback',
          requiresAuth: 'true',
        },
        serviceWorker: {
          resources: [
            { url: '/@fusion-api', scopes: ['api://services/.default'] },
          ],
        },
      }),
    }),
  ],
});
```

An empty `serviceWorker.resources` array is valid when the app does not need
service-worker token injection. Omitting the property causes the default
bootstrap to fail during worker setup.

## Plugin options and exports

| Export or option | Type | Default | Description |
| --- | --- | --- | --- |
| `fusionSpaPlugin` / default | `(options?: PluginOptions) => Plugin` | — | Create the SPA plugin |
| `PluginOptions.template` | `string` | Built-in HTML | Replace the HTML template |
| `PluginOptions.templateEnvPrefix` | `string` | `'FUSION_SPA_'` | Prefix for environment names |
| `PluginOptions.generateTemplateEnv` | `(configEnv) => Partial<TEnv>` | — | Return values for the current Vite mode |
| `PluginOptions.logger` | Console logger subset | — | Log plugin configuration |
| `FusionTemplateEnv` | Type | — | Typed default bootstrap environment |
| `ResourceConfiguration` | Type | — | Service-worker URL, rewrite, and scopes |

The package also exports `TemplateEnv` and `TemplateEnvFn` from its root.
Package subpaths are `@equinor/fusion-framework-vite-plugin-spa/bootstrap.js`
and `@equinor/fusion-framework-vite-plugin-spa/sw.js`.

## Common tasks

| Task | Guidance |
| --- | --- |
| Set `.env` values | Use the `FUSION_SPA_` prefix; nested fields flatten to uppercase names |
| Proxy APIs locally | Configure `serviceWorker.resources` and the API service or Dev Server route |
| Use mock authentication | Set `msal.mock` and target a local mock server |
| Change the HTML shell | Set `template`; include the bootstrap placeholder or load your own |
| Change bootstrap code | Set `bootstrap` to an app-owned module and own initialization |
| Tune console telemetry | Set `telemetry.consoleLevel` from `0` (Debug) to `4` (Critical); default is `1` |

`portal.tag` defaults to `latest`; `portal.proxy` defaults to `false`.
`msal.mock` accepts `true` or `'true'`; set `msal.mockServerUrl` when a
standalone mock server owns identities and tokens.

> [!NOTE]
> **For experts:** the plugin serves SPA HTML for Vite development requests
> that accept `text/html`. It injects values into `import.meta.env` under the
> configured prefix; `.env` values override callback values.

## FAQ

### Should I configure this plugin directly?

Most app developers should use `ffc app dev`. Direct Vite integration is for
custom development hosts that can also provide service discovery and API
proxying.

### Why does bootstrap fail before the portal loads?

The default bootstrap requires `serviceWorker.resources`. Add the property,
even when the array is empty, and verify that the browser supports service
workers.

### How are `.env` values combined with `generateTemplateEnv`?

The callback is merged with built-in defaults first. Matching variables from
Vite's environment directory then override those values.

### Can I use mock authentication with production APIs?

No. Mock tokens are unsigned. Point service discovery and API traffic to local
mocks; never send mock credentials to real services.

## Further reading

- [Environment configuration](./docs/configuration.md)
- [Template and bootstrap customization](./docs/template-customization.md)
- [Advanced integration points](./docs/advanced-hooks.md)
- [Troubleshooting](./docs/troubleshooting.md)
- [Fusion Dev Server](../../dev-server/README.md)
