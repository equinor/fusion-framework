# @equinor/fusion-framework-vite-plugin-routes-dsl

`@equinor/fusion-framework-vite-plugin-routes-dsl` helps Vite include local
route modules referenced through `import.meta.resolve()` in route DSL code.
It replaces quoted relative calls with relative specifiers and adds imports
so Vite can discover and build the files. It does not convert them to
`file://` URLs.

## Vite transform pipeline

```mermaid
flowchart LR
  Route["Route DSL module"] --> Vite["Vite transform"]
  Vite --> Plugin["Routes DSL plugin"]
  Plugin -->|"rewrite relative resolve"| Specifier["Relative route specifier"]
  Plugin -->|"add and watch import"| File["Route file"]
  File --> Bundle["Vite build graph"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-routes-dsl
```

## Quick start

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { routesDslPlugin } from
  '@equinor/fusion-framework-vite-plugin-routes-dsl';

export default defineConfig({
  plugins: [routesDslPlugin()],
});
```

For example, the plugin lets Vite discover the local file referenced by:

```ts
import { layout } from '@equinor/fusion-framework-react-router/routes';

export const routes = layout(
  import.meta.resolve('./Layout.tsx'),
  pages,
);
```

Conceptually, the call becomes `layout('./Layout.tsx', pages)` and the plugin
adds an import for `./Layout.tsx` to the build graph. Package specifiers are
not rewritten.

> [!TIP]
> **For newcomers:** use this plugin when a local route DSL file passes
> `import.meta.resolve('./Route.tsx')` to a Fusion route helper.

## Options and exports

| Export or option | Type | Default | Description |
| --- | --- | --- | --- |
| `routesDslPlugin` | `(options?: RoutesDslPluginOptions) => Plugin` | — | Create the Vite plugin |
| `default` | Same as `routesDslPlugin` | — | Default export |
| `RoutesDslPluginOptions` | Type | — | Plugin options |
| `transformResolve` | `boolean` | `true` | Enable or disable relative `import.meta.resolve()` transforms |

The plugin runs in Vite's `pre` phase. It tracks referenced files for watching
and adds them to build inputs where the Rollup input is an object.

## Transform boundaries

The transform scans quoted `import.meta.resolve()` calls in project code and
only rewrites relative paths. It leaves package imports and non-relative
paths intact. When a file reference cannot be resolved, the original call is
left unchanged rather than replaced with a guessed path.

In development, the plugin registers the referenced route modules with Vite's
watcher. During a build, it adds tracked route files to object-form Rollup
inputs. Use the plugin alongside the Fusion route DSL and keep those route
modules under the configured Vite project root.

## Common tasks

- **Disable rewriting:** configure `routesDslPlugin({ transformResolve: false })`.
- **Keep package imports intact:** package specifiers are not relative and pass
  through unchanged.
- **Diagnose a missing route:** confirm that the specifier is quoted and
  relative to the importing file.
- **Use the runtime DSL:** install `@equinor/fusion-framework-react-router`
  separately; this package only provides the Vite transform.

## Build and CI

Use the same plugin configuration for local development and production
builds. The transform participates in Vite's regular `pre` phase, and the
referenced route files are tracked as part of the build graph. No extra
generation command is needed.

> [!NOTE]
> **For experts:** only quoted relative specifiers beginning `./` or `../`
> are transformed. Package imports and other specifiers are left unchanged.

## FAQ

### Does the plugin resolve routes to `file://` URLs?

No. It changes relative `import.meta.resolve()` calls to relative string
specifiers and adds imports for Vite's build graph.

### Are package names transformed?

No. The plugin only handles quoted `./` and `../` paths.

### Is this plugin needed for every Vite app?

No. Add it when using the Fusion route DSL with local files referenced through
`import.meta.resolve()`.

## Further reading

- [Transform semantics and limitations](./docs/transform.md)
- [Fusion React Router Vite plugin](../react-router/README.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
