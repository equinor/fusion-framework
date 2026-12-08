---
title: Feature flag module
description: Configure feature-flag sources and consume flags in Fusion Framework applications.
category: Module
tag:
  - feature flags
  - module
---

<ModuleBadge module="modules/feature-flag" package="@equinor/fusion-framework-module-feature-flag" />

`@equinor/fusion-framework-module-feature-flag` combines feature flags from configured
plugins and exposes their state to application code. Use it when behavior should be enabled
or disabled without branching on deployment-specific configuration in every component.

```mermaid
flowchart LR
  Sources["URL, local storage, or API plugins"] --> Provider["FeatureFlagProvider"]
  Provider --> Consumer["Application logic"]
  Provider --> React["React hooks and components"]
```

The package README below documents module configuration, plugin lifecycle, selectors,
testing, and the exact exports. For React-specific hooks and wrappers, see the
[React feature-flag guide](./react.md).

> [!TIP]
> **For newcomers:** Begin with one flag source and a small set of stable keys. Add a remote
> source only when the application needs centralized control.

<!-- @include: @repo/packages/modules/feature-flag/README.md -->

> [!NOTE]
> **For experts:** A flag provider is a composition boundary, not an authorization system.
> Enforce access permissions at the API boundary even when a UI feature is hidden.

## FAQ

### Does the module provide a server-side feature-flag service by itself?

No. The module supplies a provider and plugin system. Select a source such as local storage,
URL parameters, or an API plugin for the behavior you need.

### Where are React hooks documented?

See [Feature flags in React](./react.md), which includes the framework and app integration
guides.

### Are feature flags a security boundary?

No. Flags control application behavior and presentation. APIs must independently authorize
requests and protect data.
