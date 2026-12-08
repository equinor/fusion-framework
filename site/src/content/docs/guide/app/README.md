---
title: Introduction
---

```mermaid
flowchart LR
  Host[Portal Host / Dev Server] --> Config[config.ts · AppModuleInitiator]
  Config --> Modules[Opt-in Modules<br/>HTTP · Context · Navigation · Roles]
  Modules --> App[App.tsx · React Hooks]
```

Fusion Framework is a collection of libraries for helping developers create applications for the Fusion eco-system.

:::tip develop once, run anywhere
Our vision is to provide an framework which is the foundation for all applications and portals within the eco system.
:::

Our philosophy is to create small stand-alone modules which the developers can use in portals and application. [read more about modules](../../modules/)

## Diagnose failures and slow operations

Use the [Aspire troubleshooting cookbook](../../cookbooks/react-app-dev-server-telemetry.md)
to inspect safe operational logs, duration records and available browser request traces
without configuring an app-owned exporter. The standalone dashboard is optional;
ordinary app development does not require Docker or Aspire.

See the [operational telemetry reference](../../modules/telemetry/operational-telemetry.md)
for module coverage, filtering, privacy and known correlation limits.

<!-- @include: @repo/packages/react/app/README.md -->
 
