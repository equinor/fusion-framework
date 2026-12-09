# Configure the SPA template environment

`fusionSpaPlugin` accepts `PluginOptions<TEnv>` and injects its environment
values as `import.meta.env` definitions. The default prefix is
`FUSION_SPA_`; `.env` values with that prefix override matching values from
`generateTemplateEnv`.

## Minimal environment

The default bootstrap needs a portal, service-discovery settings, MSAL
settings, and service-worker resources. Configure those values explicitly:

```ts
import { defineConfig } from 'vite';
import { fusionSpaPlugin } from
  '@equinor/fusion-framework-vite-plugin-spa';

export default defineConfig({
  plugins: [
    fusionSpaPlugin({
      generateTemplateEnv: () => ({
        title: 'My app',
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

`serviceWorker.resources` must be present for the default bootstrap to
initialize the service worker. An empty array is valid when no requests need
token injection.

> [!IMPORTANT]
> The default bootstrap requires `serviceWorker.resources` to exist; use `[]` when no
> requests need token injection.

## Environment shape and defaults

| Field | Default or requirement |
| --- | --- |
| `title` | Defaults to `Fusion SPA` |
| `bootstrap` | Defaults to `/@fusion-spa-bootstrap.js` |
| `portal.id` | Required by the bootstrap |
| `portal.tag` | Defaults to `latest` |
| `portal.proxy` | Defaults to `false` |
| `serviceDiscovery.url` | Required; relative paths resolve against the page origin |
| `serviceDiscovery.scopes` | OAuth scopes for service discovery |
| `msal.tenantId`, `msal.clientId`, `msal.redirectUri` | Required when using Entra authentication |
| `msal.requiresAuth` | String value; `'true'` enables login on initial load |
| `serviceWorker.resources` | Required by the default bootstrap; each resource has `url`, optional `rewrite`, and optional `scopes` |
| `telemetry.consoleLevel` | Defaults to `1` (Information); levels are `0` through `4` |

Nested camelCase keys are flattened to uppercase snake case. For example,
`msal.clientId` becomes `FUSION_SPA_MSAL_CLIENT_ID`, and arrays such as
`serviceWorker.resources` are serialized as JSON.

## `.env` precedence and custom prefixes

The plugin merges its built-in defaults with `generateTemplateEnv`, then loads
matching variables from Vite's environment directory. A matching `.env` value
therefore overrides the callback value. Vite's `envDir` setting controls where
those files are read.

Set `templateEnvPrefix` to use a different namespace. The value also controls
which names the plugin loads from `.env` and which `import.meta.env` keys it
defines.

> [!NOTE]
> **For experts:** Matching `.env` values are merged after `generateTemplateEnv`, so
> Vite's `envDir` and mode-specific files can override callback values.

## Mock authentication

Set `msal.mock` to `'true'` or `true` to use the MSAL mock rather than Entra
authentication. Set `msal.mockServerUrl` when the SPA uses a standalone
mock-server identity endpoint. Mock tokens are unsigned; point service
discovery and API requests at local mock services rather than production.

> [!CAUTION]
> Mock tokens are unsigned development identities; do not aim a mock-mode SPA at
> production services.

## Further reading

- [Customize the HTML template and bootstrap](template-customization.md)
- [Advanced integration points](advanced-hooks.md)
- [Troubleshooting](troubleshooting.md)
