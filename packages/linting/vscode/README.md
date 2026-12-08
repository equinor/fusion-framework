# Fusion TS Lint

**Fusion Framework lint diagnostics inside VS Code — inline squiggles, Problems
panel entries, and hover messages as you type.**

The language server is bundled inside the extension. Nothing extra to install.
Use this extension when you want editor feedback without managing an LSP server. For other
LSP-compatible editors, install `@equinor/fusion-framework-lint-lsp`; for terminal and CI runs,
use `@equinor/fusion-lint`. This extension does not replace TypeScript type-checking or formatting.

[Install in VS Code](vscode:extension/equinor-fusion.fusion-ts-lint-vscode)

```mermaid
sequenceDiagram
    participant User as "TypeScript developer"
    participant Extension as "Fusion TS Lint"
    participant Server as "Bundled LSP server"
    participant Engine as "LintEngine and config"
    User->>Extension: Open or edit .ts/.tsx
    Extension->>Server: LSP document notifications
    Server->>Engine: Run matching rules
    Engine-->>Server: Diagnostics
    Server-->>Extension: Publish diagnostics
    Extension-->>User: Squiggles, hover, Problems
```

---

## Features

- **Real-time diagnostics** on every save (and as you type)
- **Inline squiggles** with hover messages explaining each violation
- **Problems panel** integration — click to jump to the offending line
- **Zero configuration** — sensible defaults out of the box
- **Self-contained** — no Node.js server binary to install separately

### Rules

| Rule | Default config severity | What it checks |
|---|---|---|
| `require-intent-comment/flow` | `off` | `if`, `for`, `while`, `switch` must be preceded by a comment explaining _why_ |
| `require-intent-comment/iterators` | `off` | `.map()`, `.filter()`, `.reduce()` etc. must be preceded by a comment |
| `require-intent-comment/break-continue` | `off` | `break` and `continue` must be preceded by a comment |
| `require-intent-comment/rxjs` | `off` | RxJS operator chains must be preceded by a comment |
| `require-intent-comment/type-assertion` | `off` | `as` casts and `!` non-null assertions must be preceded by a comment |
| `require-intent-comment/object-merge` | `off` | `Object.assign()` calls and object/array spread merges must be preceded by a comment |
| `require-tsdoc` | `warn` | Exported functions, classes, and interfaces must have TSDoc |
| `require-component-tsdoc` | `warn` | Exported React components must have TSDoc |
| `require-hook-tsdoc` | `warn` | Exported React hooks must have TSDoc |
| `require-property-tsdoc` | `off` | Public properties must have TSDoc |
| `require-node-protocol` | `error` | Node built-in imports must use the `node:` protocol |
| `no-empty-catch` | `error` | `catch` blocks must not be empty |
| `no-class-components` | `off` | React class components are not allowed |
| `no-separate-export` | `off` | Re-exported declarations must be inlined |
| `no-todo-without-issue` | `warn` | `TODO` comments must reference a GitHub issue |
| `single-export-per-file` | `off` | Files should have a single public export |
| `filename-convention` | `off` | File names should follow Fusion conventions |

These are effective severities from the default config preset. Change them in `fusion-lint.config.*`
or `.fusion-lintrc.*`; factory-level defaults in the rules package are a separate fallback.

---

## Installation

### From the marketplace

Search for **Fusion TS Lint** in the VS Code Extensions panel, or run:

```sh
code --install-extension equinor-fusion.fusion-ts-lint-vscode
```

### From a VSIX file

```sh
code --install-extension fusion-ts-lint-vscode-0.3.2.vsix
```

Or via the VS Code UI: **Extensions → ⋯ → Install from VSIX…**

### Recommend to your team

Add to `.vscode/extensions.json` so contributors are prompted to install:

```json
{
  "recommendations": ["equinor-fusion.fusion-ts-lint-vscode"]
}
```

---

## Configuration

All settings are optional. The defaults work without any changes.

| Setting | Default | Description |
|---|---|---|
| `fusion-ts-lint.runOn` | `"change"` | `"change"` — lint as you type. `"save"` — lint only on save. |
| `fusion-ts-lint.serverPath` | _(bundled)_ | Override the bundled server path. Useful when developing the lint engine locally. |
| `fusion-ts-lint.trace.server` | `"off"` | LSP message tracing. Set to `"messages"` or `"verbose"` when debugging. |

To disable a rule or change its severity, add a `fusion-lint.config.js` (or
`.fusion-lintrc.json`) to your project root:

```json
{
  "rules": {
    "require-intent-comment/flow": "error",
    "no-todo-without-issue": "off"
  }
}
```

---

> [!TIP]
> **For newcomers:** Install from the Marketplace and open a `.ts` or `.tsx` file. The bundled
> server starts automatically; you do not need a separate server installation.

## How it works

On activation the extension spawns the bundled LSP server using VS Code's own
Node.js runtime. The server runs the lint engine on every document open and
change, then pushes diagnostics back via the Language Server Protocol.

WASM-based tree-sitter grammars are used for parsing — the analysis is
TypeScript-version-independent and works on any valid `.ts` or `.tsx` file.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) or open an issue in the
[fusion-framework](https://github.com/equinor/fusion-framework) repository.

---

> [!NOTE]
> **For experts:** The server starts in the first workspace folder, resolves config upward to the
> repository root, and reloads open documents when the config watcher fires.

## License

[MIT](./LICENSE) © Equinor

## FAQ

### Do I need Node.js or a separate language-server install?

No separate server installation is needed. The extension starts its bundled server using VS Code's
Node.js runtime.

### How do I lint only when saving?

Set `fusion-ts-lint.runOn` to `"save"` in VS Code settings. The default `"change"` mode lints as
you type; documents are also linted when opened.

### How do I change rule severities?

Use a project `fusion-lint.config.*` or `.fusion-lintrc.*` file. The `serverPath` setting only
changes which server executable is started; it does not configure rule behavior.

### Why are config changes not reflected in another editor?

The VS Code extension watches the shared Fusion Lint config filenames and notifies the server.
Other LSP clients must send watched-file notifications or restart their server.

## Further reading

- [Standalone LSP setup and config discovery](../lsp/README.md)
- [Rule catalogue](../rules/README.md)
- [Severity presets and configuration](../config/README.md)

