# Transform Fusion React Router routes

`@equinor/fusion-framework-vite-plugin-react-router` is the build-time compiler
for the route DSL exported by `@equinor/fusion-framework-react-router`. It does
not replace the runtime router package; generated code still uses that
package's route APIs.

> [!TIP]
> **For newcomers:** Install both packages: the Vite plugin compiles the route DSL, while
> the React Router package supplies the runtime route APIs.

## Vite configuration

Install the transformer as a development dependency and keep the runtime
package in the application dependencies:

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-react-router
pnpm add @equinor/fusion-framework-react-router
```

```ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { reactRouterPlugin } from
  '@equinor/fusion-framework-vite-plugin-react-router';

export default defineConfig({
  plugins: [react(), reactRouterPlugin()],
});
```

## What is transformed

The plugin scans project files that import route DSL helpers from
`@equinor/fusion-framework-react-router/routes`. It recognizes
`route`, `index`, `layout`, and `prefix` calls, resolves referenced route
modules, inspects their supported exports, and generates standard React Router
React Router v8 data route objects with generated imports.

The plugin uses public export names, so `export { guard as middleware }` and
`export { middleware } from './shared-middleware'` both work. The runtime
executes the middleware. See the [route module contract](../../../react/router/docs/route-contract.md)
for supported exports and how they map to the route.

The transform excludes `node_modules` and files outside the Vite project root.
It only transforms a file when the route DSL import, a route call, and a
resolvable route module are present.

## Debug option

`ReactRouterPluginOptions.debug` defaults to `false`. Set it to `true` to log
the project root, skipped files, and transformed files:

```ts
reactRouterPlugin({ debug: true });
```

The package root exports the named `reactRouterPlugin` factory and the
`ReactRouterPluginOptions` type. It does not expose a default export.

## Further reading

- [Fusion React Router runtime package](../../../react/router/README.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
