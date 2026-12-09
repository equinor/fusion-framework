---
title: Get started with a Fusion app
description: Scaffold, configure, and run a React application with Fusion Framework.
category: Guide
tag:
  - how to
  - basic
  - app
  - React
---

# Get started with a Fusion app

A Fusion app is a React micro-frontend mounted by a portal or local development host.
`@equinor/fusion-framework-react-app` provides the app render contract and app-scoped module
hooks; the host supplies shared framework services.

```mermaid
flowchart LR
  Scaffold["CLI scaffolds app"] --> Configure["config.ts registers app modules"]
  Configure --> Render["renderApp creates render entry"]
  Render --> Host["Portal or dev portal mounts app"]
  Host --> Hooks["React components consume app modules"]
```

## Prerequisites

- Node.js supported by the selected Fusion Framework CLI release.
- [pnpm](https://pnpm.io/) enabled through Corepack or installed for your environment.
- A React 18 or React 19 application workspace.

## Scaffold and run

Install the CLI in the workspace where you create the app, scaffold the React template, and
start the generated dev server:

```sh
pnpm add -D @equinor/fusion-framework-cli
pnpm fusion-framework-cli app create my-app --template react-app
cd my-app
pnpm install
pnpm dev
```

The local development server hosts the app in the Fusion development portal. To start from
an existing app, install the app integration with `pnpm add
@equinor/fusion-framework-react-app` and follow the same render/configuration contract.

> [!TIP]
> **For newcomers:** The portal is the host. Your app exports a render function and a
> configuration callback; start with the CLI scaffold rather than assembling the host
> runtime yourself.

## Understand the app entry point

The minimal structure has three responsibilities:

1. `src/index.ts` exports the render function created by `renderApp`.
2. `src/config.ts` registers and configures app-level modules.
3. `src/App.tsx` contains the React UI.

The cookbook source below is kept as a live example so the imports and config stay aligned
with a runnable app:

### Entry point

@[code](@cookbooks/app-react/src/index.ts)

### Module configuration

@[code](@cookbooks/app-react/src/config.ts)

### React component

@[code](@cookbooks/app-react/src/App.tsx)

## Add framework capabilities

Configure only capabilities your app needs. For example, an app can add a context module,
named HTTP client, navigation, or feature flags. Use the dedicated guides for current module
contracts:

- [Module overview](/modules/)
- [Context module](/modules/context/)
- [Service discovery](/modules/service-discovery/)
- [Feature flags](/guide/app/feature-flag/)
- [Authentication](/modules/auth/)

The app's `useAppEnvironmentVariables` hook reads the environment configuration supplied by
the app service. Consult the package API documentation included in the
[React app reference](/guide/app/) for its asynchronous state shape.

> [!NOTE]
> **For experts:** `@equinor/fusion-framework-react-app` targets the app module scope.
> Root framework configuration belongs to a host using `@equinor/fusion-framework`.

## FAQ

### Does the app call `init` on the framework?

No. A portal host initializes the root framework. The app's exported render function uses
the app adapter to initialize its own app-scoped modules.

### Should I add `@equinor/fusion-framework-react` to every app?

No. That package is for React hosts. A portal-loaded app generally depends on
`@equinor/fusion-framework-react-app`.

### Where should authentication be configured?

Configure it in the root host. Hosted apps normally reuse the host provider; see the
[authentication guide](/modules/auth/).
