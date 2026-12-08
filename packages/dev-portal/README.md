# @equinor/fusion-framework-dev-portal

`@equinor/fusion-framework-dev-portal` is the development-only portal shell
for hosting Fusion applications locally. It provides the header, context
selector, application loader, help and person side sheets, and development
module configuration. It is loaded by the SPA bootstrap inside the parent
Fusion Framework instance.

## How it fits together

```mermaid
flowchart LR
  CLI["ffc app dev"] --> DevServer["Fusion Dev Server"]
  DevServer --> Spa["Vite SPA shell and bootstrap"]
  Spa --> Discovery["Resolve portal manifest"]
  Discovery --> Portal["Fusion Dev Portal"]
  Portal --> App["Load local Fusion app"]
  Portal --> Services["Context, roles, bookmarks, help"]
```

## Install

App developers normally use the portal through the CLI and do not need to
configure it separately. Install the package directly only when a custom
development host resolves it as a portal:

```sh
pnpm add -D @equinor/fusion-framework-dev-portal
```

## Quick start for an app

From the app workspace, install the CLI and start the local development flow:

```sh
pnpm add -D @equinor/fusion-framework-cli
pnpm exec ffc app dev
```

The CLI uses `@equinor/fusion-framework-dev-server`, which provides Vite,
React Fast Refresh, SPA environment injection, service discovery proxying,
and optional local API routes. The SPA bootstrap loads this dev portal; the
portal then loads the app by its key.

> [!TIP]
> **For newcomers:** use `ffc app dev` from an app workspace. The CLI and
> `@equinor/fusion-framework-dev-server` configure the local server and load
> this portal as the default shell.

## Prerequisites for a source checkout

The package's repository-only `pnpm start` script launches its own dev server.
Set the following values in `.env` first:

| Variable | Requirement |
| --- | --- |
| `FUSION_MSAL_CLIENT_ID` | Entra application client ID |
| `FUSION_MSAL_TENANT_ID` | Entra tenant ID |
| `FUSION_SERVICE_DISCOVERY_URL` | Service-discovery endpoint |
| `FUSION_SERVICE_SCOPE` | Non-empty JSON array of OAuth scopes |
| `FUSION_SPA_AG_GRID_KEY` | Optional AG Grid Enterprise license key |

The source-checkout server fails fast if either identity value, the
service-discovery URL, or at least one service scope is missing. Do not commit
credentials or license keys. For the app developer workflow, use
`ffc app dev` instead of this package-level script.

The Fusion CLI requires Node.js `>=22.22.2`. The dev-server peer dependency
supports Vite 7 and 8.

## Portal capabilities

- **Application loading:** resolves an app manifest, initializes the app, and
  reports loading and error states.
- **Context and navigation:** keeps context selection and app navigation
  aligned with the browser URL.
- **Bookmarks and roles:** exposes the development portal's bookmark and
  Roles V2 UI.
- **Help side sheet:** reads app articles and FAQs from the `help` service;
  `ffc mock-server` can serve local documentation.
- **Feature flags and analytics:** supports local development toggles and
  sends analytics to the local monitor service when mock mode is configured.

### Try dark mode

Open **User settings → My Features → Portal Features** and enable **Dark mode**.
Return to **User settings** and use the **Appearance** button to cycle through
**System**, **Light**, and **Dark**, just like in the App Portal. System
follows your browser's colour preference, including changes while the
portal is open.

The flag is off by default, which keeps the dev portal and its hosted app in
light mode. Your appearance choice is saved in the browser and restored if you
enable the flag again.

The portal root export is `render`, a `FusionRenderFn`. The loader provides a
DOM target and parent framework; the exported function renders the portal
shell with its React providers and router.

## Common tasks

| Task | Start with |
| --- | --- |
| Develop an app | `ffc app dev` |
| Configure service discovery and Vite | [`@equinor/fusion-framework-dev-server`](../dev-server/README.md) |
| Serve local API mocks | [`@equinor/fusion-framework-cli-plugin-mock-server`](../cli-plugins/mock-server/README.md) |
| Test help articles | [Local help article guide](../utils/openapi-mock-server/docs/testing-help-articles.md) |
| Debug Roles V2 UI | [Roles module guide](../modules/roles/README.md) |

> [!NOTE]
> **For experts:** the package root exports `render` (named and default) as
> the portal entry point. The dev-server supplies the parent framework
> reference and portal manifest; app code should not construct that host
> integration itself.

## FAQ

### Does this package replace the production Fusion portal?

No. It is a local development shell and is not intended for production
deployment. Its visuals and integrations may differ from the production
portal.

### Do I need to add the package to every app?

Usually not. The CLI and Dev Server provide the standard local workflow. Add
the package directly only when a custom development host needs to resolve it.

### Why does `pnpm start` require environment variables?

That script is for running the portal package from a repository checkout. It
needs MSAL client/tenant values and a service-discovery endpoint. App
developers should use `ffc app dev`.

### How do I test local help content?

Run `ffc mock-server` with help docs configured or auto-detected, then use the
portal's Help UI from the local app.

## Further reading

- [Local development workflow](./docs/local-development.md)
- [Dev Server README](../dev-server/README.md)
- [Dev Server getting started](../dev-server/docs/getting-started.md)
- [Develop with mock services](../dev-server/docs/mocking.md)
