# @equinor/fusion-framework-vite-plugin-react-router

`@equinor/fusion-framework-vite-plugin-react-router` compiles the file-route
DSL from `@equinor/fusion-framework-react-router` into React Router route
objects during Vite transforms. Use it in an app that declares routes with
the Fusion route helpers. The runtime router APIs remain in
`@equinor/fusion-framework-react-router`; this package is build-time only.

## Vite transform pipeline

```mermaid
flowchart LR
  Source["Route DSL source"] --> Vite["Vite transform"]
  Vite --> Plugin["Fusion React Router plugin"]
  Plugin -->|"inspect route files"| Modules["Route module exports"]
  Modules --> Objects["React Router route objects"]
  Objects --> Bundle["Application bundle"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-react-router
pnpm add @equinor/fusion-framework-react-router
```

## Quick start

```ts
// vite.config.ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { reactRouterPlugin } from
  '@equinor/fusion-framework-vite-plugin-react-router';

export default defineConfig({
  plugins: [react(), reactRouterPlugin()],
});
```

The route DSL import may come from
`@equinor/fusion-framework-react-router` or its `/routes` subpath. The plugin
recognizes `route`, `index`, `layout`, and `prefix` calls and reads route module
exports such as `default`, `clientLoader`, `action`, `handle`, and
`ErrorElement`.

> [!TIP]
> **For newcomers:** add the runtime router package to the app and this Vite
> plugin to its development dependencies.

## Options and exports

| Export or option | Type | Default | Description |
| --- | --- | --- | --- |
| `reactRouterPlugin` | `(options?: ReactRouterPluginOptions) => Plugin` | — | Named Vite plugin factory |
| `ReactRouterPluginOptions` | Interface | — | Plugin configuration |
| `debug` | `boolean` | `false` | Log transform activity |

This package exports no default factory. Import `reactRouterPlugin` by name.

## Transform boundaries

The transformer runs on files inside the Vite project root, skips
`node_modules`, and requires both a recognized route DSL import and at least
one route helper call. It inspects the referenced module before generating
imports, so a missing route export is not silently invented by the plugin.
Keep route modules inside the configured project root.

The recognized DSL helpers are `route`, `index`, `layout`, and `prefix`.
Referenced modules can contribute the route component and supported data or
metadata exports (`clientLoader`, `action`, `handle`, and `ErrorElement`).
The generated route object remains a React Router runtime concern; this
package does not host routes or start a dev server.
Keep this transform enabled in the production Vite config as well as local
development so both bundles use the same generated route structure.
Author the DSL using the helpers exported by `@equinor/fusion-framework-react-router`.

## Common tasks

| Task | Guidance |
| --- | --- |
| Debug a route that is not generated | Set `debug: true` and confirm the source imports the route DSL |
| Inspect which exports are found | Check the referenced route module for its default component and supported data exports |
| Keep runtime and build dependencies separate | Install `@equinor/fusion-framework-react-router` as an app dependency and the Vite plugin as a dev dependency |
| Run in CI | Use the same `vite.config.ts` used for local builds |

## Build and CI

The transform runs as part of Vite's normal module processing. Keep the
plugin registered in the production Vite configuration as well as local
development configuration so generated route objects are present in both
builds. No separate generation command or output directory is required.

> [!NOTE]
> **For experts:** the transformer scans route DSL imports and referenced
> modules, then emits route objects and static imports for supported route
> exports. It skips files outside the Vite root and `node_modules`.

## FAQ

### Does this package include the router runtime?

No. It transforms source at build time. The runtime package is a separate
dependency and remains the import target of generated application code.

### Does `debug` change route output?

No. It enables diagnostic logging during transformation.

### Why is a route file not included?

The transform needs a route DSL import, a recognized route call, and a
resolvable file reference. It ignores `node_modules` and files outside the
configured Vite root.

## Further reading

- [Route-transform details](./docs/route-transform.md)
- [Fusion React Router runtime package](../../react/router/README.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
