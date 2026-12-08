---
title: Cookbooks
description: Runnable Fusion Framework examples for applications, modules, routing, testing, and portals.
category: Guide
tag:
  - cookbooks
  - examples
---

# Fusion Framework cookbooks

Cookbooks are runnable examples that demonstrate a single integration or workflow. Use them
to understand the smallest working pattern, then adapt the relevant configuration and
components to your application. Cookbook pages are generated from the README routes in
`site/src/lib/docs-manifest.ts`.

```mermaid
flowchart LR
  Task["Choose a feature"] --> Recipe["Open a focused cookbook"]
  Recipe --> Read["Read the README and source"]
  Read --> Adapt["Adapt config and components"]
  Adapt --> Test["Run and validate in the dev portal"]
```

## React application cookbooks

| Cookbook | Focus |
|---|---|
| [Basic React App](/cookbooks/react-app-basic/) | App entry point and minimal configuration |
| [MSAL Authentication](/cookbooks/react-app-msal/) | Browser authentication with MSAL |
| [AG Grid](/cookbooks/react-app-ag-grid/) | Data tables and AG Grid integration |
| [App Loader](/cookbooks/react-app-apploader/) | Loading another application |
| [Static Assets](/cookbooks/react-app-assets/) | Managing and loading app assets |
| [Bookmarks](/cookbooks/react-app-bookmark/) | Save and restore app state |
| [Advanced Bookmarks](/cookbooks/react-app-bookmark-advanced/) | Bookmark state across routes |
| [Charts](/cookbooks/react-app-charts/) | Chart integration |
| [Context](/cookbooks/react-app-context/) | Selecting and consuming Fusion context |
| [Custom Context Errors](/cookbooks/react-app-context-custom-error/) | Handling context resolution errors |
| [Development Server Telemetry](/cookbooks/react-app-dev-server-telemetry/) | Inspecting local operational telemetry |
| [Environment Variables](/cookbooks/react-app-environment-variables/) | App environment configuration |
| [Feature Flags](/cookbooks/react-app-feature-flag/) | Defining and consuming flags |
| [Mock Server with Playwright](/cookbooks/react-app-mock-playwright/) | End-to-end tests against `ffc mock-server` |
| [Custom Modules](/cookbooks/react-app-module/) | Creating and registering a module |
| [People Service](/cookbooks/react-app-people/) | People lookup and person components |
| [Roles](/cookbooks/react-app-roles/) | Access checks and claimable roles |
| [Router](/cookbooks/react-app-router/) | File-based routing and route tests |
| [Legacy Router](/cookbooks/react-app-router-legacy/) | Manual `RouteObject[]` routing |
| [Settings](/cookbooks/react-app-settings/) | Per-application settings |
| [State](/cookbooks/react-app-state/) | Persistent and synchronized app state |
| [Styling](/cookbooks/react-app-styling/) | Theme-based styling |

The router cookbook also has focused recipes for
[creating route props](/cookbooks/react-app-router/create-route-props/),
[testing with an API mock](/cookbooks/react-app-router/test-with-api-mock/), and
[testing with a router](/cookbooks/react-app-router/test-with-router/).

> [!TIP]
> **For newcomers:** Start with [Basic React App](/cookbooks/react-app-basic/), then choose
> one feature-specific recipe. Each cookbook is an example, not a universal starter template.

## Portal and non-React cookbooks

- [Vanilla JavaScript](/cookbooks/app-vanilla/) — use Fusion Framework without React.
- [Portal](/cookbooks/app-portal/) — understand the portal render contract.
- [POC Portal](/cookbooks/poc-portal/) — explore a portal with framework integration.
- [Portal Analytics](/cookbooks/portal-analytics/) — add analytics to a portal.

## Run a cookbook from the repository

Cookbooks in this repository share workspace dependencies. From a clone of the
`equinor/fusion-framework` repository:

```sh
pnpm install
pnpm build:packages
cd cookbooks/app-react
pnpm dev
```

The dev server prints the local URL. For a published app scaffold instead, start with the
[CLI application guide](/cli/docs/application/) and the [app getting-started guide](../guide/app/getting-started.md).

> [!NOTE]
> **For experts:** Treat examples as versioned integration evidence. Check each cookbook's
> `package.json` and source before copying assumptions about framework versions or peer
> dependencies.

## FAQ

### Are cookbooks production-ready templates?

They are runnable reference examples, but each focuses on one problem. Review its
assumptions and package versions before using it as a production starting point.

### Why are some cookbook URLs not Markdown filenames?

README-backed cookbook pages use the stable slugs declared in
`site/src/lib/docs-manifest.ts`, for example `/cookbooks/react-app-basic/`.

### Which router test should I use?

Use route props for a page that only needs loader data, a router fixture for components that
use router hooks, and the API-mock fixture when the loader's HTTP behavior matters.

### How do I add an example?

Follow the [cookbook contribution guide](/contributing/cookbooks/), then add its README
route to the docs manifest.
