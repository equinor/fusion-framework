---
title: Portal development
description: Understand Fusion Framework portal hosts and run applications in the local development portal.
category: Guide
tag:
  - portal
  - dev portal
  - app hosting
---

# Develop a Fusion portal

A Fusion portal is the host runtime that configures framework modules and loads applications.
For local app development, `@equinor/fusion-framework-dev-portal` provides a lightweight
portal shell; `@equinor/fusion-framework-dev-server` and
`@equinor/fusion-framework-cli` start it alongside your app. A production portal has its
own host and deployment lifecycle.

```mermaid
flowchart LR
  Developer["Developer"] --> Cli["@equinor/fusion-framework-cli"]
  Cli --> Server["@equinor/fusion-framework-dev-server"]
  Server --> DevPortal["@equinor/fusion-framework-dev-portal"]
  DevPortal --> Runtime["@equinor/fusion-framework"]
  Runtime --> React["@equinor/fusion-framework-react"]
  DevPortal --> AppLoader["App module loads an app"]
  AppLoader --> App["@equinor/fusion-framework-react-app"]
  App --> Widget["@equinor/fusion-framework-module-widget"]
```

## Quickstart: run an app in the local portal

From an application workspace, add the CLI as a development dependency, scaffold an app if
needed, then run its development command:

```sh
pnpm add -D @equinor/fusion-framework-cli
pnpm fusion-framework-cli app create my-app --template react-app
cd my-app
pnpm install
pnpm dev
```

The dev-server workflow hosts the app in the development portal; an app developer does not
normally install or configure `@equinor/fusion-framework-dev-portal` directly. The package
provides the local shell used by the dev server. See [Getting started with a Fusion app](../app/getting-started.md)
for the app entry point and configuration contract.

> [!TIP]
> **For newcomers:** Think of the portal as the host and the app as a feature loaded into
> that host. Start with the app cookbook or CLI scaffold; build a custom portal only when
> you need to own host behavior.

## Portal packages and boundaries

| Package | Responsibility |
|---|---|
| `@equinor/fusion-framework` | Core framework configurator, modules, and initialization |
| `@equinor/fusion-framework-react` | React provider and hooks for a framework host |
| `@equinor/fusion-framework-react-app` | Mounts an application inside a portal host and exposes app-scoped hooks |
| `@equinor/fusion-framework-dev-portal` | Local development shell with app loading and portal-like services |
| `@equinor/fusion-framework-dev-server` | Serves local apps and wires in the development portal |
| `@equinor/fusion-framework-module-widget` | Loads widgets as independently hosted UI units |

Use `@equinor/fusion-framework-module-widget` when one host needs to render multiple
independent widget instances. Use the app loader when the portal is switching the active
application. Apps inherit host capabilities such as authentication and service discovery
when the host provides them.

## Portal template development

A portal template is different from the local development portal package. Templates define
the configuration and structure of a deployable portal; the CLI provides `portal dev`,
`portal build`, and publishing commands for that workflow. See the
[CLI portal template guide](/cli/docs/portal/) and the
[portal cookbook](/cookbooks/app-portal/).

> [!NOTE]
> **For experts:** `@equinor/fusion-framework` owns module composition and initialization.
> `@equinor/fusion-framework-react` provides React context and hooks around that runtime.
> `@equinor/fusion-framework-react-app` is the micro-frontend app adapter, not a second
> portal bootstrap.

## FAQ

### Is the development portal a production portal?

No. `@equinor/fusion-framework-dev-portal` is a local development shell. Production portal
deployment and portal templates are separate workflows.

### Should an app initialize its own framework?

Usually not. A portal host initializes the shared framework, then loads apps through the
app integration. A standalone React host can use `@equinor/fusion-framework-react` directly.

### When should I build a widget instead of an app?

Use a widget for a smaller independently loaded UI that can be composed inside a host. Use
an app when it needs the portal's active-app lifecycle, app manifest/configuration, and
application-level navigation.

### Where do I start with framework configuration?

Start with [App development](../app/) for the application path, or the
[CLI portal guide](/cli/docs/portal/) for a portal template.
