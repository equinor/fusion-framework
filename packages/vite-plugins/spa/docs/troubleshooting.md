# Troubleshoot the SPA plugin

This guide covers common failures in the default Fusion SPA bootstrap and
Vite development server.

## The default bootstrap fails during service-worker setup

The default bootstrap expects `serviceWorker.resources` to be configured.
Add an array (which may be empty) to `generateTemplateEnv` or the matching
`FUSION_SPA_SERVICE_WORKER_RESOURCES` variable.

Service workers require a secure context: localhost is supported for local
development; non-local origins generally require HTTPS.

> [!WARNING]
> A non-HTTPS, non-local origin cannot run the service worker required by this
> bootstrap; use HTTPS outside localhost.

## Authentication redirects or token acquisition fail

- Confirm `msal.tenantId`, `msal.clientId`, and `msal.redirectUri` identify the
  application registration used for the app.
- Confirm resource scopes are present in the relevant service-discovery or
  service-worker configuration.
- Use `msal.mock: 'true'` only with local mock services. Mock tokens are not
  valid for production APIs.
- Check that the application is served from the origin registered for its
  redirect URI.

## Environment values are ignored

The plugin reads only names that start with `templateEnvPrefix` (default
`FUSION_SPA_`) from Vite's `envDir`. `.env` values override the values returned
by `generateTemplateEnv`; check both the prefix and the Vite mode-specific file.
Restart the Vite server after changing environment files.

## The portal or API proxy does not load

Verify the `portal.id`, optional `portal.tag`, and service-discovery URL.
`portal.proxy: true` prefixes the portal entry point with `/portal-proxy`;
the development server must provide a matching proxy route. For service
requests, ensure the service worker rewrite matches an API route handled by
the dev server.

## Custom markup shows a blank page

When using `template`, include the bootstrap script placeholder or load the
custom bootstrap yourself. A custom template bypasses the built-in HTML
structure. If you also override `bootstrap`, your module owns framework,
service-worker, and portal initialization.

## Further reading

- [SPA environment configuration](configuration.md)
- [Customize the HTML template and bootstrap](template-customization.md)
- [Dev-server troubleshooting](../../../dev-server/docs/troubleshooting.md)
