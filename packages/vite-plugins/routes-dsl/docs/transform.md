# Resolve route DSL imports at build time

`@equinor/fusion-framework-vite-plugin-routes-dsl` transforms relative
`import.meta.resolve()` calls so Vite can include and watch the referenced route
modules.

## Configure the plugin

```ts
import { defineConfig } from 'vite';
import { routesDslPlugin } from
  '@equinor/fusion-framework-vite-plugin-routes-dsl';

export default defineConfig({
  plugins: [routesDslPlugin()],
});
```

The package exports `routesDslPlugin` as both its named and default export, and
exports the `RoutesDslPluginOptions` type. Set `transformResolve: false` to
disable this transform.

## Transformation semantics

The plugin recognizes quoted, relative specifiers (`./` and `../`) in
`import.meta.resolve()` calls. It replaces the call with the original relative
specifier and adds an import so Vite discovers the file:

```ts
// Before
const routes = layout(import.meta.resolve('./Layout.tsx'), pages);

// After (conceptually)
import('./Layout.tsx');
const routes = layout('./Layout.tsx', pages);
```

It does not turn the path into a `file://` URL. Package specifiers and
non-relative paths are left unchanged. The plugin also registers discovered
route files with Vite's watcher and build input where available.

> [!IMPORTANT]
> Only quoted relative specifiers (`./` or `../`) are discovered by this transform; package
> specifiers and other path forms are left unchanged.

## Options

| Option | Default | Description |
| --- | --- | --- |
| `transformResolve` | `true` | Transform relative `import.meta.resolve()` calls |

## Further reading

- [Fusion React Router Vite plugin](../../react-router/README.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
