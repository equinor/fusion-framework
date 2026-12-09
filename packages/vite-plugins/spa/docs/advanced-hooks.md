# Advanced SPA plugin integration

The SPA plugin owns its Vite `config`, `resolveId`, and `configureServer`
hooks. Its supported customization surface is `PluginOptions`: `template`,
`templateEnvPrefix`, `generateTemplateEnv`, and `logger`. It does not expose
callbacks for replacing individual Vite lifecycle hooks.

> [!NOTE]
> **For experts:** Customization is limited to the documented `PluginOptions`; registering
> a competing lifecycle callback is not a supported way to replace the plugin's hooks.

## How the plugin participates in Vite

During configuration, the plugin flattens `generateTemplateEnv` and prefixed
`.env` values into `import.meta.env` definitions. It resolves
`/@fusion-spa-bootstrap.js` and `/@fusion-spa-sw.js` to the package's public
bootstrap and worker files. In the dev server, it serves the SPA template for
GET requests that accept `text/html`.

Use the logger option to observe configuration:

```ts
fusionSpaPlugin({
  logger: console,
  generateTemplateEnv: (configEnv) => ({
    title: configEnv.mode === 'production' ? 'Preview app' : 'Local app',
  }),
});
```

## Coordinate the API proxy and service worker

The service worker matches configured resource URL prefixes, requests tokens
for their `scopes`, and optionally rewrites the request path. The dev-server
API proxy handles the rewritten same-origin URL:

```ts
serviceWorker: {
  resources: [{
    url: '/service-proxy',
    rewrite: '/@fusion-api/catalog',
    scopes: ['api://catalog/.default'],
  }],
}
```

Use `@equinor/fusion-framework-dev-server` for the integrated React HMR,
service-discovery proxy, and SPA configuration. For direct Vite configurations,
register `@equinor/fusion-framework-vite-plugin-api-service` where API routes
must be proxied.

## Telemetry in dev-server

When used through the Fusion dev-server, the default bootstrap can consume the
dev-server's OTLP log and trace environment bridge. Configure the endpoint in
the dev-server process with `FUSION_DEV_SERVER_OTLP_ENDPOINT`; app telemetry
adapters explicitly configured by the app take precedence.

## Further reading

- [SPA environment configuration](configuration.md)
- [Customize the HTML template](template-customization.md)
- [Dev-server OTLP configuration](../../../dev-server/docs/configuration.md#send-telemetry-to-an-otlp-endpoint)
