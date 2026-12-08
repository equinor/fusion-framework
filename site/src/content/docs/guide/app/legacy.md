---
title: Legacy integrations
description: Understand the boundary between older Fusion applications and current framework apps.
category: Guide
tag:
  - legacy
  - migration
  - routing
---

# Legacy Fusion app integrations

Older applications may depend on `@equinor/fusion` APIs or the Project Portal runtime.
Those assumptions do not automatically carry over to the Fusion Framework CLI, standalone
hosts, or current framework module APIs. Treat compatibility adapters as migration
boundaries, not as the recommended architecture for new applications.

```mermaid
flowchart LR
  Legacy["Legacy Project Portal app"] --> Adapter["Deprecated app adapter"]
  Adapter --> Modules["Fusion Framework app modules"]
  Modules --> Modern["Current React app contract"]
  Modern --> Host["Portal or development host"]
```

> [!WARNING]
> **Legacy compatibility:** `createLegacyApp` is deprecated. Legacy APIs that are tightly
> coupled to the Project Portal may not work in standalone CLI-hosted apps.

## When to keep a legacy integration

Keep an adapter only while a migration is underway and the app still has a specific
dependency on the older host. Before keeping it, identify which parts depend on:

- `@equinor/fusion` registration or history context;
- a legacy React Router version;
- portal-only services or rendering behavior.

The current `@equinor/fusion-framework-react-app` package still lists `createLegacyApp` as a
deprecated compatibility export. New apps should use its app render contract and the
current `@equinor/fusion-framework-react-router` package instead.

<ModuleBadge module="react/app" package="@equinor/fusion-framework-react-app" />
<ModuleBadge module="modules/navigation" package="@equinor/fusion-framework-module-navigation" />

## Migration path

1. Replace portal-specific registration with the app render contract.
2. Move framework capability setup into the app's configuration callback.
3. Replace legacy router integration with the current router package, or retain manual
   `RouteObject[]` routing with the documented router API.
4. Validate app loading, navigation, authentication inheritance, and error states in the
   development portal.

For manual route object patterns, see the [Legacy Router cookbook](/cookbooks/react-app-router-legacy/).
For a current app scaffold, see [Getting started](/guide/app/getting-started/).

> [!NOTE]
> **For experts:** Keep compatibility code at the application boundary and remove it once
> the last legacy consumer is migrated. Do not spread deprecated provider or history
> assumptions through new modules.

## FAQ

### Can I use `@equinor/fusion` packages with the current CLI?

Not reliably. Some older packages are coupled to Project Portal. Verify each dependency
before using it in a standalone CLI-hosted app.

### Is manual `RouteObject[]` routing itself deprecated?

No. The legacy cookbook refers to the manual route-object approach as an alternative to the
route DSL; it is separate from the deprecated `createLegacyApp` adapter.

### What should a new application use?

Use `@equinor/fusion-framework-react-app` for a portal-loaded app and the current router
package when client-side routing is needed.
