# Markdown import behavior

`@equinor/fusion-framework-vite-plugin-markdown` turns Markdown imports into
JavaScript modules whose default export is the file content as a string.
Register `markdownPlugin()` in the Vite config that serves or builds the app.

## Imports handled by the plugin

Both `?raw` imports and plain `.md` imports are handled:

```ts
import markdown from './guide.md?raw';
import readme from './README.md';
```

In either case, the imported value is the Markdown text. The plugin reads files
as UTF-8. It runs in Vite's `pre` phase, before later plugins handle the file.

> [!NOTE]
> **For experts:** The `pre` phase determines which plugin sees the Markdown first; disabling
> `assetsInclude` does not change that transform order or disable this plugin.

## Configure asset inclusion

`MarkdownPluginOptions.assetsInclude` controls whether the plugin also adds
`**/*.md` to Vite's asset include list. It defaults to `true`; set it to
`false` when the project already owns Markdown asset handling:

```ts
import { markdownPlugin } from
  '@equinor/fusion-framework-vite-plugin-markdown';

markdownPlugin({ assetsInclude: false });
```

Disabling asset inclusion does not disable the import transform.

## Choose between Markdown and raw imports

Use this package for `.md` imports that should always become string modules.
Use `@equinor/fusion-framework-vite-plugin-raw-imports` when the `?raw`
extension list must include additional file types or when its build-time asset
output behavior is specifically desired.

## Further reading

- [Raw-import plugin behavior](../../raw-imports/docs/configuration.md)
- [Vite plugin API](https://vite.dev/guide/api-plugin.html)
