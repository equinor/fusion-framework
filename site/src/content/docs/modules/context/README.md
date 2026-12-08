---
title: Context module
description: Configure context selection and resolution for Fusion Framework applications.
category: Module
tag:
  - context
  - module
  - React
---

<ModuleBadge module="modules/context" package="@equinor/fusion-framework-module-context" />

`@equinor/fusion-framework-module-context` provides the framework capability for resolving
and selecting Fusion contexts. A portal can own the current selection; an app can consume
the selected context or configure app-specific behavior.

```mermaid
flowchart LR
  Host["Portal or app config"] --> ContextModule["@equinor/fusion-framework-module-context"]
  ContextModule --> Provider["Context provider"]
  Provider --> Selection["Current context"]
  Selection --> App["Application logic"]
  Provider --> React["React context hooks"]
```

## Context module API

<!-- @include: @repo/packages/modules/context/README.md -->

> [!TIP]
> **For newcomers:** A context is shared domain selection, such as a project. Let the host
> own the selection when multiple apps should respond to the same context.

## React integration

<ModuleBadge module="react/modules/context" package="@equinor/fusion-framework-react-module-context" />

The cookbook demonstrates app configuration and consuming context in a React component:

### Configure context

@[code](@cookbooks/app-react-context/src/config.ts)

### Read the selected context

@[code](@cookbooks/app-react-context/src/App.tsx)

See the [context cookbook](/cookbooks/react-app-context/) for its complete setup.

> [!NOTE]
> **For experts:** Context type, filtering, and path integration belong to configuration.
> Keep context-dependent behavior separate from the transport or API client.

## FAQ

### Should an app own the selected context?

Usually the portal owns selection so multiple applications can observe the same value.
Configure app-specific context behavior only when the application has a distinct need.

### Where do React hooks come from?

Use the `@equinor/fusion-framework-react-module-context` package in a module-based app, or
the documented context entry point from `@equinor/fusion-framework-react-app`.
