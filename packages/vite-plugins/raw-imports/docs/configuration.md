# Configure raw file imports

`@equinor/fusion-framework-vite-plugin-raw-imports` handles `?raw` imports for
configured text-file extensions. The default extension is `.md`.

## Options

| Option | Default | Description |
| --- | --- | --- |
| `extensions` | `['.md']` | File extensions to intercept; include the leading dot |
| `assetDir` | `'assets'` | Subdirectory used for emitted assets during a build; an empty string omits the directory |

```ts
import { defineConfig } from 'vite';
import { rawImportsPlugin } from
  '@equinor/fusion-framework-vite-plugin-raw-imports';

export default defineConfig({
  plugins: [rawImportsPlugin({ extensions: ['.md', '.txt'], assetDir: 'content' })],
});
```

Imports whose extensions are not listed fall through to Vite's built-in `?raw`
handling. The plugin reads matched files as UTF-8; do not use it for binary
assets.

## Development and build behavior

During development, a matched import is served as a JavaScript module with the
file content as its default string export. During a production build, the
plugin emits a separate file and the imported value is the emitted asset URL.
This keeps large literals out of the served JavaScript bundle.

```ts
import markdownUrl from './guide.md?raw';
```

In dev, `markdownUrl` contains the Markdown content. In a build, it contains a
URL to the emitted asset. Code that needs to read the content in both modes
must account for this difference.

> [!WARNING]
> The imported value changes shape between dev and build: it is content in development and an
> asset URL in production builds.

## Failure behavior and constraints

- A matched file that cannot be read causes the plugin to throw an error with
  the resolved path and underlying file-system message.
- `extensions` entries must include the leading dot.
- The plugin runs with `enforce: 'pre'` so it can resolve matching imports
  before Vite's regular asset handler.

## Further reading

- [Markdown plugin behavior](../../markdown/docs/import-behavior.md)
- [Vite build asset handling](https://vite.dev/guide/assets.html)
