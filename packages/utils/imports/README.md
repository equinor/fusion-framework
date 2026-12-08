# @equinor/fusion-imports

Utilities for importing and transpiling TypeScript, JavaScript, and JSON configuration files at **Node.js runtime** using [esbuild](https://esbuild.github.io/).

> [!IMPORTANT]
> This package works with **file paths**, not URLs. It is designed for loading configuration scripts at runtime in Node.js CLI tools and build pipelines.

Use `@equinor/fusion-imports` when a Node.js process needs to resolve and load project config or
bundle a local script at runtime. Do not use it to fetch remote modules or as a browser bundler;
use native `fetch()` for URLs and your application bundler for browser imports.

```mermaid
flowchart LR
    A["Config file"] --> B["Resolve extension"]
    B --> C{"JSON or script?"}
    C -->|"JSON"| D["Parse"]
    C -->|"TS or JS"| E["esbuild and dynamic import"]
    D --> F["Loaded config"]
    E --> F
```

## Installation

```bash
pnpm add @equinor/fusion-imports
```

## When to use

| Scenario | Function |
|---|---|
| Load a config by basename, auto-resolving `.ts` → `.js` → `.json` | `importConfig` |
| Bundle & import a single TypeScript/JS module at runtime | `importScript` |
| Read and parse a JSON file from disk | `importJSON` |
| Find the first accessible config file for a basename | `resolveConfigFile` |

## Quick start

```typescript
import { importConfig } from '@equinor/fusion-imports';

interface AppSettings {
  name: string;
  port: number;
}

// Resolves app.config.ts → app.config.js → app.config.json
const { config, path } = await importConfig<AppSettings>('app.config');
console.log(`Loaded ${path}:`, config);
```

> [!TIP]
> **For newcomers:** `importConfig()` resolves the extension and returns the loaded value and path.

## API

### `importConfig<C>(basename, options?)`

Resolves a configuration file by basename, probing extensions in order (`.ts`, `.mjs`, `.js`, `.json`). JSON files are parsed directly; script files are bundled with esbuild and dynamically imported.

```typescript
import { importConfig } from '@equinor/fusion-imports';

interface MyConfig {
  name: string;
  bar: { foobar: number };
}

interface ScriptModule {
  generateConfig: (options: { env: string }) => MyConfig;
}

const { config } = await importConfig<MyConfig, ScriptModule>('my-config', {
  script: {
    resolve: (module) => module.generateConfig({ env: 'production' }),
  },
});
```

By default the module's `default` export is used as the config value. Provide `script.resolve` to extract a different export or call a factory function.

#### Options

| Option | Type | Description |
|---|---|---|
| `baseDir` | `string` | Base directory for file resolution (default: `process.cwd()`) |
| `extensions` | `string[]` | Extensions to probe (default: `['.ts', '.mjs', '.js', '.json']`) |
| `script.resolve` | `(module) => C` | Extracts the config value from the imported module |
| `script.esBuildOptions` | `ImportScriptOptions` | Esbuild overrides forwarded to `importScript` |

### `importScript<M>(entryPoint, options?)`

Bundles a TypeScript or JavaScript file with esbuild (ESM, external packages) and dynamically imports the output. Two built-in esbuild plugins are included automatically:

- **`importMetaResolvePlugin`** — resolves `import.meta.resolve()` calls for relative paths at build time.
- **`rawMarkdownPlugin`** — supports `?raw` imports for `.md` / `.mdx` files.

```typescript
import { importScript } from '@equinor/fusion-imports';

interface Greeting { greet(name: string): string }
const mod = await importScript<Greeting>('./greet.ts');
console.log(mod.greet('World'));
```

#### Esbuild customisation

`ImportScriptOptions` inherits all `esbuild.BuildOptions` except `entryPoints`, `bundle`, and `format`. You can pass custom plugins, define aliases, or change the output directory:

```typescript
import { importScript } from '@equinor/fusion-imports';
import alias from 'esbuild-plugin-alias';

const mod = await importScript('./entry.ts', {
  plugins: [alias({ '@app': './src' })],
  outfile: './dist/bundle.js',
});
```

### `importJSON<T>(filePath, encoding?)`

Reads a JSON file from disk and returns the parsed content. Throws with the original error as `cause` if the file is unreadable or contains invalid JSON.

```typescript
import { importJSON } from '@equinor/fusion-imports';

interface Manifest { name: string; version: string }
const manifest = await importJSON<Manifest>('./package.json');
```

### `resolveConfigFile(baseName, options?)`

Returns the absolute path of the first accessible configuration file matching the given basename and extension list. Useful when you need the path without importing the file.

```typescript
import { resolveConfigFile } from '@equinor/fusion-imports';

const configPath = await resolveConfigFile('app.config', {
  baseDir: '/project',
  extensions: ['.ts', '.json'],
});
```

### Plugins

#### `rawMarkdownPlugin(options?)`

Esbuild plugin that intercepts `?raw` imports for markdown files and returns
their content as a default-exported string. Included automatically by `importScript`.

```typescript
// In a file bundled by importScript:
import readme from '../../README.md?raw';
console.log(readme); // raw markdown string
```

#### `createImportMetaResolvePlugin()`

Esbuild plugin that replaces `import.meta.resolve('./relative')` calls with
resolved `file://` URLs at build time. Included automatically by `importScript`.

### Error handling

The package provides two error classes for filesystem failures:

| Error | Thrown when |
|---|---|
| `FileNotFoundError` | File does not exist (`ENOENT`) |
| `FileNotAccessibleError` | File exists but cannot be read (`EACCES`, `EISDIR`) |

Both extend `Error` and attach the original Node.js error as `cause`:

```typescript
import { importConfig, FileNotFoundError } from '@equinor/fusion-imports';

try {
  await importConfig('missing');
} catch (error) {
  if (error instanceof FileNotFoundError) {
    console.error('Config not found:', error.message);
  }
}
```

## Public entry point

| Import path | Exports |
|---|---|
| `@equinor/fusion-imports` | `importConfig` (also the default export), `importScript`, `importJSON`, `resolveConfigFile`, `createImportMetaResolvePlugin`, `rawMarkdownPlugin`, `FileNotFoundError`, and `FileNotAccessibleError`. |

The package exposes a single root entry point; exported types include `EsmModule`,
`ImportScriptOptions`, `ResolveConfigFileOptions`, `RawMarkdownPluginOptions`, `ConfigContent`,
and `ImportConfigResult`.

> [!NOTE]
> **For experts:** `importScript()` bundles ESM with dependencies external; output is cached under
> the nearest package's `node_modules/.cache/esbuild`.

## FAQ

### Does `importConfig()` search parent directories?

No. It resolves against `baseDir` (default `process.cwd()`) and probes the supplied basename and
extension list there. Search parent directories explicitly if your application needs that policy.

### Which export does a TypeScript or JavaScript config use?

By default, the module's `default` export is the config value. Set `script.resolve` to select a
named export or call a config factory.

### Can I use `importScript()` in a browser?

No. It depends on Node.js filesystem access, esbuild, and dynamic loading. Use it in Node.js
tooling, and keep it out of browser bundles.

## Further reading

- [Environment-file loading utilities](../load-env/README.md)
- [OpenAPI mock sidecar loading](../openapi-mock/README.md#faking-fields-without-editing-the-schema-via-a-fields-sidecar)