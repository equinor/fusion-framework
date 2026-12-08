---
title: Linting
description: Configure Biome and Fusion Lint for JavaScript and TypeScript applications.
category: Guide
tag:
  - lint
  - biome
  - fusion-lint
---

# Linting

Fusion apps use two linters together, each catching different things:

- **[Biome](https://biomejs.dev/)** — general JavaScript/TypeScript formatting and correctness (unused variables, dead code, style)
- **[Fusion Lint](https://www.npmjs.com/package/@equinor/fusion-lint)** — Fusion Framework-specific conventions (intent comments on control flow, TSDoc on exported APIs, no class components, and more)

Run both, in that order — Biome catches general issues, Fusion Lint catches Fusion-specific ones.

[Install Fusion TS Lint in VS Code](vscode:extension/equinor-fusion.fusion-ts-lint-vscode) for inline squiggles as you type — no separate server to configure.

> [!TIP]
> **For newcomers:** Use the generated Biome configuration as the starting point for an
> app. Run Biome first, then use Fusion Lint to catch framework-specific conventions.

<!-- @include: @repo/packages/linting/README.md -->

## Biome

Biome formats and lints general JS/TS issues. A Fusion app's generated `biome.json` (via `@equinor/fusion-framework-cli`) is a good starting point — extend or copy it into your own project.

```jsonc
// biome.json
{
  "$schema": "https://biomejs.dev/schemas/2.2.5/schema.json",
  "formatter": {
    "enabled": true,
    "lineWidth": 100,
    "indentStyle": "space"
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "javascript": {
    "formatter": {
      "semicolons": "always",
      "quoteStyle": "single"
    }
  }
}
```

Install the [Biome VS Code extension](vscode:extension/biomejs.biome) and set it as your default formatter:

```jsonc
// .vscode/settings.json
{
  "editor.defaultFormatter": "biomejs.biome",
  "editor.formatOnSave": true
}
```

Useful commands once Biome is added to your `package.json` scripts:

| Command | What it does |
|---|---|
| `biome check` | Format + lint check (read-only) |
| `biome format --write` | Format files in place |
| `biome lint` | Lint only |

> [!NOTE]
> **For experts:** Fusion Lint checks intent and framework patterns that general-purpose
> formatting rules do not know about. Keep its diagnostics enabled alongside Biome.

## FAQ

### Do Biome and Fusion Lint replace one another?

No. Biome handles general JavaScript and TypeScript formatting and linting; Fusion Lint
checks Fusion-specific conventions.

### Where can I get editor diagnostics?

Install the Fusion TS Lint and Biome VS Code extensions linked above. Configure Biome as
the default formatter if you want format-on-save.

### Where is the full Fusion Lint configuration documented?

The Fusion Lint package README is included above this section and documents its CLI, rules,
and configuration options.
