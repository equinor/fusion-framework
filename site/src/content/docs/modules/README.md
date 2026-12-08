---
title: Modules
description: Learn how Fusion Framework modules compose host and application capabilities.
category: Module
tag:
  - core
  - modules
  - architecture
---

# Fusion Framework modules

Modules are the units of capability in Fusion Framework. A host configures and initializes
the modules it needs, then exposes their typed providers to applications and React hooks.
Core module behavior is framework-agnostic; React packages add context and hooks where
appropriate.

```mermaid
flowchart LR
  Host["Portal or app host"] --> Framework["@equinor/fusion-framework"]
  Framework --> Configurator["ModulesConfigurator"]
  Configurator --> Core["Framework modules"]
  Core --> Providers["Initialized module providers"]
  Providers --> React["@equinor/fusion-framework-react"]
  React --> UI["React components and hooks"]
```

## Framework host

<ModuleBadge module="framework" package="@equinor/fusion-framework" />

The root framework creates and initializes the shared module graph. Portals and standalone
hosts configure it; applications loaded by a portal generally use the host instance rather
than bootstrapping another root.

Common host modules include:

- [Authentication](./auth/) — browser MSAL and Node.js auth provider choices.
- [HTTP clients](./http/) — named clients and request configuration.
- [Service discovery](./service-discovery/) — runtime service endpoint resolution.
- [Telemetry](./telemetry/) — diagnostics and telemetry integrations.

> [!TIP]
> **For newcomers:** Configure the smallest module set that supports the feature you are
> building. A module is enabled before it can be consumed through its provider or hook.

## Application host

<ModuleBadge module="react/app" package="@equinor/fusion-framework-react-app" />

An application has its own app-scoped modules while inheriting capabilities from the portal
where available. See the [app module guide](./app/) and
[app development guide](../guide/app/).

## Module lifecycle

<ModuleBadge module="modules/module" package="@equinor/fusion-framework-module" />

`@equinor/fusion-framework-module` defines the module and provider contracts and
`ModulesConfigurator` lifecycle orchestration:

```mermaid
sequenceDiagram
  participant Host as "Portal, app, or consumer"
  participant Configurator as "ModulesConfigurator"
  participant Module as "Module"
  participant Provider as "Module provider"
  Host->>Configurator: Register modules and configuration
  Configurator->>Module: configure
  Module-->>Configurator: Configurator
  Host->>Configurator: Apply host configuration
  Configurator->>Module: initialize
  Module-->>Configurator: Provider instance
  Configurator-->>Host: Initialized module map
```

Configuration defines how each module will initialize. Initialization returns provider
instances; dependent modules can request other providers through the module lifecycle
contract. Disposal releases the resources owned by the initialized graph.

## React adapters

<ModuleBadge module="react/framework" package="@equinor/fusion-framework-react" />

<ModuleBadge module="react/app" package="@equinor/fusion-framework-react-app" />

React packages expose providers and hooks for consuming framework or app modules. Since
initialization is asynchronous, use the documented loading and error boundaries rather than
assuming every provider is immediately available.

> [!NOTE]
> **For experts:** Keep domain behavior in framework-agnostic modules. React adapters should
> provide hooks and UI integration, not duplicate the module's runtime logic.

## FAQ

### Is a module the same as a plugin?

No. Modules provide runtime capabilities and providers. Plugins add focused optional
behavior to a host or module; see [Plugins](../plugins/).

### Should a React component register its own module?

Usually no. Register modules in the host or app configuration callback, then consume their
provider through the relevant React hooks.

### Where should I find a module's exact API?

Use the module's package README and API reference. This documentation site also includes
focused guides for [auth](./auth/), [app loading](./app/), [context](./context/),
[service discovery](./service-discovery/), and [widgets](./widget/).
