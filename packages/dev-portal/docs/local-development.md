# Develop the Fusion Dev Portal locally

`@equinor/fusion-framework-dev-portal` is the development-only portal shell
used to host Fusion applications during local development. It is loaded by the
SPA bootstrap and rendered inside the Fusion Framework instance created by
`@equinor/fusion-framework-dev-server`.

## Recommended app workflow

Most app developers do not need to start this package themselves. Install the
Fusion CLI in the application workspace, then run:

```sh
pnpm add -D @equinor/fusion-framework-cli
pnpm exec ffc app dev
```

The CLI configures the dev server and uses this package as the default local
portal. The dev server supplies the Vite SPA shell and service-discovery proxy;
the portal supplies the header, context selector, application loader, and
development-oriented module setup.

## Run the portal package from a source checkout

The package's `start` script runs `dev-server.ts` from the repository. Provide
these settings in the package's `.env` before running `pnpm start`:

| Variable | Required value |
| --- | --- |
| `FUSION_MSAL_CLIENT_ID` | Entra application client ID |
| `FUSION_MSAL_TENANT_ID` | Entra tenant ID |
| `FUSION_SERVICE_DISCOVERY_URL` | Service-discovery endpoint |
| `FUSION_SERVICE_SCOPE` | JSON array of OAuth scopes, for example `["api://service/.default"]` |
| `FUSION_SPA_AG_GRID_KEY` | Optional AG Grid Enterprise license key |

> [!IMPORTANT]
> The source-checkout `pnpm start` workflow requires all first four variables, and
> `FUSION_SERVICE_SCOPE` must be a non-empty JSON array. These requirements apply to the
> standalone package script, not an app workspace using `ffc app dev`.

> [!CAUTION]
> Do not commit credentials or AG Grid license keys.

## Portal entry point

The package root exports `render` as both its named and default export. The
dev-server's portal loader calls it with a DOM target and the parent Fusion
reference; app developers should normally let `ffc app dev` perform that
integration.

The portal initializes app loading, navigation, context selection, bookmarks,
feature flags, analytics, roles, and the help side sheet. Its Help UI reads
from the configured `help` service; local articles can be served by
`ffc mock-server`.

## Boundaries

- This portal is for local development and is not a production portal.
- It assumes an initialized parent framework with authentication and service
  discovery configured.
- The source-checkout `pnpm start` workflow is distinct from an app developer's
  `ffc app dev` workflow.

## Further reading

- [Dev Server README](../../dev-server/README.md)
- [Dev Server getting started](../../dev-server/docs/getting-started.md)
- [Develop with mock services](../../dev-server/docs/mocking.md)
- [Mock-server help article testing](../../utils/openapi-mock-server/docs/testing-help-articles.md)
