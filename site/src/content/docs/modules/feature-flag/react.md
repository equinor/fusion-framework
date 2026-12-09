---
title: Feature flags in React
description: Use framework-level and app-level feature flags from Fusion React integrations.
category: Module
tag:
  - feature flags
  - React
  - hooks
---

<ModuleBadge module="react/framework" package="@equinor/fusion-framework-react" />

React integrations expose feature-flag hooks for reading and updating flags in the framework
or application scope. Configure the underlying
`@equinor/fusion-framework-module-feature-flag` provider first.

```mermaid
flowchart LR
  Module["Feature flag module"] --> FrameworkHooks["@equinor/fusion-framework-react"]
  Module --> AppHooks["@equinor/fusion-framework-react-app"]
  FrameworkHooks --> FrameworkUI["Host React UI"]
  AppHooks --> AppUI["Application React UI"]
```

## App feature flags

The app package exposes `enableFeatureFlag` and `useFeature` from its `/feature-flag`
entry point:

<!-- @include: @repo/packages/react/app/src/feature-flag/README.md -->

> [!TIP]
> **For newcomers:** Use the React integration that matches the provider scope. Framework
> flags belong to the host; app flags belong to the app configuration.

## Framework feature flags

The `@equinor/fusion-framework-react` package provides framework-scope feature-flag helpers:

<!-- @include: @repo/packages/react/framework/src/feature-flag/README.md -->

See the [feature flag module guide](./README.md) for plugin configuration and testing.

> [!NOTE]
> **For experts:** These hooks expose client-side behavior, not authorization. Keep backend
> permission checks independent of feature-flag state.

## FAQ

### Which integration should an app use?

Use the app entry point when flags are configured for that app. Use the framework entry
point when flags belong to the root host.

### Do I need the feature-flag module?

Yes. The React package supplies hooks and wrappers; the module provider supplies flag data
and plugin behavior.
