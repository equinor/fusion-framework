# @equinor/fusion-framework-vite-plugin-raw-imports

`@equinor/fusion-framework-vite-plugin-raw-imports` is a Vite plugin for
handling selected text-file imports with `?raw`. It resolves files relative to
the importer and reads them as UTF-8. Use it when the application needs a
controlled set of raw-import extensions and explicit asset output behavior.

## Vite pipeline

```mermaid
flowchart LR
  App["Application module"] -->|"imports file.md?raw"| Vite["Vite pipeline"]
  Vite --> Plugin["Raw imports plugin"]
  Plugin -->|"development"| Text["JavaScript string module"]
  Plugin -->|"build"| Asset["Emitted text asset"]
  Asset --> Url["Imported asset URL"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-vite-plugin-raw-imports
```

## Quick start

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { rawImportsPlugin } from
  '@equinor/fusion-framework-vite-plugin-raw-imports';

export default defineConfig({
  plugins: [rawImportsPlugin()],
});
```

```ts
import markdown from './docs/guide.md?raw';
```

The default configuration intercepts `.md?raw`. Files with other extensions
continue through Vite's normal `?raw` handling unless they are added to
`extensions`.

> [!TIP]
> **For newcomers:** the default extension is Markdown, so start with
> `import text from './guide.md?raw'`.

## Options and exports

| Export or option | Type | Default | Description |
| --- | --- | --- | --- |
| `rawImportsPlugin` | `(options?: RawImportsPluginOptions) => Plugin` | — | Create the plugin |
| `default` | Same as `rawImportsPlugin` | — | Default export |
| `RawImportsPluginOptions` | Type | — | Plugin options |
| `extensions` | `string[]` | `['.md']` | File extensions to intercept; each needs a leading dot |
| `assetDir` | `string` | `'assets'` | Build output subdirectory for emitted assets |

During development, a matched import exports its file contents. During a
build, the plugin emits the file and exports the resulting URL. The `assetDir`
option changes the emitted file location, not the import specifier.

## Common tasks

### Handle Markdown and text files

```ts
rawImportsPlugin({ extensions: ['.md', '.txt'] });
```

### Emit assets at the output root

```ts
rawImportsPlugin({ assetDir: '' });
```

### Decide between related plugins

Use this package for configurable `?raw` extensions. Use
`@equinor/fusion-framework-vite-plugin-markdown` when every Markdown import
should be transformed as a string module; its behavior is documented
separately.

## Constraints

- Matched files are read as UTF-8; binary files are not supported.
- A read failure throws an error containing the resolved path.
- Production builds emit a separate asset, so the import value is a URL rather
  than the development-time file contents.

> [!NOTE]
> **For experts:** development returns the file contents as a string; builds
> emit a separate asset and return its URL. Account for that difference when
> consuming the imported value.

## FAQ

### Why is the import a URL after building?

Build mode emits the text as an asset and returns its URL. Development mode
inlines the content as a string module.

### How do I add `.txt` support?

Pass `extensions: ['.md', '.txt']` when creating the plugin.

### Does this plugin handle images?

No. It reads matched files as UTF-8 text. Leave binary imports to Vite's asset
handling.

### Can I import a file without `?raw`?

No. This plugin only intercepts imports whose specifier ends in `?raw`.

## Further reading

- [Raw-import configuration](./docs/configuration.md)
- [Markdown plugin behavior](../markdown/docs/import-behavior.md)
- [Vite asset handling](https://vite.dev/guide/assets.html)
