---
title: Feature flags in an app
description: Configure and consume application-scoped feature flags in Fusion Framework.
category: Guide
tag:
  - app
  - feature flags
---

# Feature flags in an app

Feature flags let an application expose optional behavior without maintaining separate code
paths for each deployment. The `@equinor/fusion-framework-module-feature-flag` package
provides the module and plugins; `@equinor/fusion-framework-react-app/feature-flag` provides
app-level React integration.

```mermaid
flowchart LR
  Config["App configuration"] --> Provider["Feature flag provider"]
  Provider --> Hook["useFeature"]
  Hook --> UI["Feature-gated UI"]
```

## Configure the app

The cookbook example registers flags while the app module graph is configured:

@[code](@cookbooks/app-react-feature-flag/src/config.ts)

> [!TIP]
> **For newcomers:** Keep flag keys stable and use flags to control rollout or optional
> presentation. Never rely on a UI flag to protect an API or sensitive data.

## Read and toggle a flag

The component example shows the React app entry point and the flag behavior:

@[code](@cookbooks/app-react-feature-flag/src/components/FeatureFlags.tsx)

See the [feature flag cookbook](/cookbooks/react-app-feature-flag/) for the complete
working example and [React feature-flag reference](/modules/feature-flag/react/) for
framework-level and app-level APIs.

> [!NOTE]
> **For experts:** A flag's source, persistence, and scope depend on the configured plugin
> and provider. See the [feature flag module reference](/modules/feature-flag/) for
> those contracts.

## FAQ

### Do flags replace authorization?

No. Flags control client behavior; backend services must enforce authorization themselves.

### Where should I configure a flag source?

Register it with the feature-flag module in the host or app configuration that owns the
flags. Use the source appropriate to the scenario, such as a URL plugin for local
experimentation or an API plugin for centrally managed values.

### Can a portal and app have different flags?

Yes. The framework and application scopes can expose different providers. Choose the scope
that owns the behavior and use the matching React entry point.
