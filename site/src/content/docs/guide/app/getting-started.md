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

Create a React app from the [basic template](https://github.com/equinor/fusion-app-template/tree/main/apps/basic)
and run it in the local Fusion development portal. You don't need an existing React project.

Already have a project? [Choose the package for your app or portal](../../../build/#existing-project)
instead of creating a new one.

## Prerequisites

Use Node.js 24, [pnpm](https://pnpm.io/) and Git. Start in the parent directory of your new app.

## Scaffold and run

Run the [Fusion CLI](/cli/) without installing it globally. Choose HTTPS or SSH
to download the template. Skip the dependency install prompt for now.

```sh
pnpm dlx --package @equinor/fusion-framework-cli \
  ffc create app my-app --template basic
```

Start the development server in the new project:

```sh
cd my-app
pnpm install
pnpm dev
```

Open the local URL printed in the terminal and sign in if prompted. Change the
**Welcome to App Template** heading in `src/pages/HomePage.tsx` and save.
The portal should show the new heading without a rebuild.

> [!TIP]
> **For newcomers:** If the portal opens but the app doesn't load, check the
> [dev server troubleshooting guide](/cli/docs/dev-server/troubleshooting/).
> To compare a minimal implementation, open the [basic React cookbook](/cookbooks/react-app-basic/).

## Understand the app entry point

The portal supplies shared services. `@equinor/fusion-framework-react-app` connects
your React components to the modules configured for this app.

```mermaid
flowchart LR
  Configure["config.ts registers modules"] --> Render["renderApp creates the entry point"]
  Render --> Host["Portal mounts the app"]
  Host --> Hooks["Components use module hooks"]
```

The starter uses `src/index.tsx`. In the smaller cookbook below, the entry point is
`src/index.ts`. The responsibilities are the same:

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
