# @equinor/fusion-framework-lint-lsp

LSP language server for the Fusion Framework linter. Provides real-time diagnostics as you type — the same rules as `fusion-lint` in your terminal, delivered as squiggles in any LSP-compatible editor.

Use this package when an editor needs a standalone Language Server Protocol process. For VS Code,
the companion `fusion-ts-lint-vscode` extension bundles the server and starts it for you. For
terminal, CI, or git-changed-file checks, use `@equinor/fusion-lint` instead.

```mermaid
sequenceDiagram
    participant Editor as "LSP editor"
    participant Server as "fusion-lint-server"
    participant Config as "Lint config and rules"
    Editor->>Server: Open or change TypeScript document
    Server->>Config: Resolve workspace config
    Server-->>Editor: Publish diagnostics
    Editor->>Server: Save document (save mode)
```

## When to use this package

- You want live Fusion lint diagnostics in VS Code, Neovim, Zed, Cursor, OpenCode, Helix, or any other editor that supports the Language Server Protocol.
- You want one server binary that works everywhere, not a per-editor plugin.
- You are building an editor integration and need a standalone `fusion-lint-server` process to connect to.

## How it works

`fusion-lint-server` is a Node.js process that speaks the [Language Server Protocol](https://microsoft.github.io/language-server-protocol/) over `stdio`. Editors connect to it and receive diagnostics on every keystroke.

```
editor  ──(LSP/stdio)──  fusion-lint-server  ──  LintEngine + loadLintConfig
```

On startup the server searches for a `fusion-lint.config.*` or `.fusion-lintrc.*` file in the workspace root and loads it — the same config discovery used by the `fusion-lint` CLI. Built-in rules and any custom rules registered in the config file are all available in the editor.

## Installation

```sh
pnpm add -D @equinor/fusion-framework-lint-lsp
```

Launch the server from the project so the binary is resolved from its `node_modules/.bin`:

```sh
pnpm exec fusion-lint-server --stdio
```

## Connecting an editor

Point your editor at the server binary using `stdio` transport. Replace `fusion-lint-server` with an absolute path if the binary is not on your `PATH`.

### VS Code

Install the companion extension (`fusion-ts-lint-vscode`). It handles the connection automatically. See [packages/linting/vscode](../vscode/README.md).

### Neovim 0.11+

```lua
vim.lsp.config('fusion-lint', {
  cmd = { 'fusion-lint-server', '--stdio' },
  filetypes = { 'typescript', 'typescriptreact' },
  root_markers = {
    'fusion-lint.config.ts',
    'fusion-lint.config.js',
    'fusion-lint.config.json',
    '.fusion-lintrc.ts',
    '.fusion-lintrc.js',
    '.fusion-lintrc.json',
    '.fusion-lintrc.yml',
    '.fusion-lintrc.yaml',
    'package.json',
    '.git',
  },
})

vim.lsp.enable('fusion-lint')
```

### Zed

Add to `settings.json`:

```json
{
  "lsp": {
    "fusion-lint": {
      "binary": {
        "path": "fusion-lint-server",
        "arguments": ["--stdio"]
      }
    }
  }
}
```

### OpenCode and other LSP clients

Register a stdio language server with command `fusion-lint-server` and argument `--stdio`, then
associate it with TypeScript and TSX documents. Client configuration schemas differ; this package
does not provide an editor-specific configuration file for every LSP client.

> [!TIP]
> **For newcomers:** If you use VS Code, install the extension instead of configuring the LSP
> process yourself.

## Config file

The server starts with `recommendedRules` and `recommendedConfig`, then loads the nearest
`fusion-lint.config.*` or `.fusion-lintrc.*` file from the workspace root. Config discovery checks
parent directories and stops after the repository root. Supported extensions are `.ts`, `.js`,
`.json`, `.yml`, and `.yaml`; TypeScript and JavaScript configs use a default export. See the config
package for `defineConfig`, `ConfigBuilder`, custom rules, and severity overrides.

```ts
// fusion-lint.config.ts
import { defineConfig } from '@equinor/fusion-framework-lint-config';

export default defineConfig((args) => {
  args.recommended = true;
  args.configureRule('require-tsdoc', (rule) => { rule.severity = 'error'; });
});
```

When the client notifies the server that a watched config file changed, the server reloads the
engine and re-lints open documents. The VS Code extension registers this watcher automatically;
other LSP clients should send `workspace/didChangeWatchedFiles` notifications for config changes.

## Diagnostics

Each diagnostic published by the server includes:

| Field | Value |
|---|---|
| `source` | `"fusion-lint"` |
| `code` | Rule ID (e.g. `require-tsdoc`) |
| `severity` | `Error` or `Warning` |
| `message` | Rule-specific message |
| `range` | Start position of the offending node |

## Development

Build the server from source:

```sh
cd packages/linting/lsp
pnpm build          # compiles TypeScript to dist/esm/
```

Run the compiled binary directly:

```sh
node bin/fusion-lint-server.mjs --stdio
```

To test against a real editor, set the server path in your editor config to the absolute path of `bin/fusion-lint-server.mjs` and open a TypeScript file.

> [!NOTE]
> **For experts:** The server uses the workspace folder sent during LSP initialization as its
> config-search directory. If no folder is supplied, it starts from `process.cwd()`.

## FAQ

### Which files receive diagnostics?

The server publishes diagnostics for TypeScript and TSX documents (`.ts` and `.tsx`). The VS Code
client selects the `typescript` and `typescriptreact` language IDs.

### Does this package include the built-in rules?

Yes. The server constructs the engine with the built-in recommended rules and config, then adds any
custom rules loaded from the project config.

### Why is my project config not being found?

Check that the server received the workspace folder and that the config uses a supported basename
and extension. Config discovery searches upward but stops at the repository root.

### How do I control lint-on-type versus lint-on-save?

The VS Code extension exposes `fusion-ts-lint.runOn` with `change` or `save`. Other clients can
provide the `runOn` initialization option when starting the server.

## Further reading

- [VS Code extension setup and settings](../vscode/README.md)
- [Lint configuration formats and presets](../config/README.md)
- [CLI commands and reporting formats](../cli/README.md)
