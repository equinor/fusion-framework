# @equinor/fusion-framework-vite-plugin-markdown

`@equinor/fusion-framework-vite-plugin-markdown` is a Vite plugin that turns
Markdown files into JavaScript modules with their UTF-8 contents as the default
export. Use it when app code imports `.md` files as text, either with `?raw`
or directly. It runs in Vite's transform pipeline; it is not a Markdown
renderer.

## Vite pipeline

```mermaid
flowchart LR
  App["Application module"] -->|"imports guide.md"| Vite["Vite module pipeline"]
  Vite --> Plugin["Markdown plugin"]
  Plugin -->|"reads UTF-8 file"| Source["Markdown source"]
  Source -->|"default export string"| App
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-markdown
```

## Quick start

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { markdownPlugin } from
  '@equinor/fusion-framework-vite-plugin-markdown';

export default defineConfig({
  plugins: [markdownPlugin()],
});
```

Import Markdown from application code:

```ts
import guide from './docs/guide.md?raw';

console.log(guide); // Markdown file contents
```

The plugin also handles `import guide from './docs/guide.md'` without the
`?raw` suffix and exports the file contents the same way.

> [!TIP]
> **For newcomers:** add the plugin to `vite.config.ts`, then import a local
> `.md` file. The imported value is a string.

## Options and exports

| Export or option | Type | Default | Description |
| --- | --- | --- | --- |
| `markdownPlugin` | `(options?: MarkdownPluginOptions) => Plugin` | — | Create the Vite plugin |
| `default` | Same as `markdownPlugin` | — | Default export |
| `MarkdownPluginOptions` | Type | — | Options accepted by the plugin |
| `assetsInclude` | `boolean` | `true` | Add `**/*.md` to Vite's asset include list |

Use the named export in examples and tooling that prefers explicit imports.
The package root exports `markdownPlugin`, `MarkdownPluginOptions`, and the
default plugin factory.

## Common tasks

| Task | Guidance |
| --- | --- |
| Import Markdown in a React view | Import the string, then render it with a Markdown renderer |
| Avoid duplicate asset registration | Set `assetsInclude: false`; the text transform remains enabled |
| Import `.txt` or `.json` via `?raw` | Use `@equinor/fusion-framework-vite-plugin-raw-imports` and configure its `extensions` |
| Use in CI | Register the plugin in the same Vite config used by the build |

This package returns raw text only. It does not sanitize HTML, parse Markdown,
or create React elements; choose a renderer appropriate for untrusted content.

## Where to register the plugin

Register `markdownPlugin()` in the Vite config used by the app that imports the
Markdown file. A separate library build or test project needs the plugin in
its own Vite configuration as well. If the Fusion CLI already owns the Vite
config, verify that it includes the plugin before adding a duplicate instance.

## Development and build behavior

The plugin's `resolveId` and `load` hooks read a Markdown file during Vite's
module processing. If the file cannot be read, the plugin returns `null` from
`load` so another resolver may handle the module. Add the plugin to the Vite
config used for both development and production builds.

> [!NOTE]
> **For experts:** the plugin intercepts `.md?raw` imports in its resolver and
> also transforms plain `.md` modules. `assetsInclude` controls Vite asset
> registration, not whether the transform runs.

## FAQ

### Does this plugin render Markdown?

No. The default export is the source text. Pass it to a Markdown renderer if
the app needs formatted output.

### Is `?raw` required?

No. Both `.md?raw` and plain `.md` imports are transformed into a string
module.

### What does `assetsInclude: false` change?

It prevents this plugin from adding Markdown files to Vite's asset include
list. It does not disable the import transform.

### Should I use this or the raw-imports plugin?

Use this package for Markdown imports. Use
`@equinor/fusion-framework-vite-plugin-raw-imports` when configuring additional
file extensions or when its distinct dev/build handling is required.

## Further reading

- [Markdown import behavior](./docs/import-behavior.md)
- [Raw-import plugin configuration](../raw-imports/docs/configuration.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
