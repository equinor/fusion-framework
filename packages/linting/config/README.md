# @equinor/fusion-framework-lint-config

Fusion lint configuration provides loose, balanced, and strict severity presets, a config-file loader, and a fluent `ConfigBuilder` API for extending the linter with custom rules.

Use this package when a linter needs a preset or project-specific rules; for one-off overrides use
the CLI's `--rule` option. It complements, rather than replaces, type-checking and formatting.

```mermaid
flowchart LR
    A["Project config file"] --> B["loadLintConfig"]
    C["Preset"] --> B
    B --> D["Rules and matchers"] --> E["LintEngine"]
```

## Installation

```bash
pnpm add -D @equinor/fusion-framework-lint-config
```

## When to use this package

- You want a preset matched to application, reusable component, or critical framework code.
- You want to load and resolve a project-level config file (`fusion-lint.config.ts`, `.fusion-lintrc.json`, etc.).
- You want a `defineConfig` helper for type-safe config files.
- You want to register custom rules or adjust built-in severities programmatically.

## Quick start

```typescript
import { LintEngine } from '@equinor/fusion-framework-lint-core';
import { recommendedRules, recommendedConfig } from '@equinor/fusion-framework-lint-config';

const engine = new LintEngine(recommendedRules, recommendedConfig);
const diagnostics = engine.lint(source, filePath);
```

`recommendedConfig` is a backwards-compatible alias for `defaultConfig`.

> [!TIP]
> **For newcomers:** No config file is required; the linter uses the `default` preset.

## Choose a preset

| Preset | Intended use | Behavior |
|---|---|---|
| `default` | Application code | Loose by design. Enforces correctness rules such as `no-empty-catch`; warns when exported functions, hooks, or components lack TSDoc or a TODO lacks an issue reference; and leaves intent and file-structure rules off. |
| `balanced` | Reusable components and public APIs | Keeps correctness rules strict and reports public API documentation and structural conventions as warnings. |
| `strict` | Fusion Framework and other critical libraries | Enforces intent comments, TSDoc, and maintainability conventions as errors. |

Select a preset in a rich JSON, YAML, JavaScript, or TypeScript config:

```json
{
  "preset": "balanced",
  "rules": {
    "require-tsdoc": "error"
  }
}
```

The `rules` map is applied after the preset, so projects can tune individual rules. With no
project config, Fusion lint uses the loose `default` preset.

For direct engine construction, import the corresponding severity map:

```typescript
import {
  balancedConfig,
  recommendedRules,
} from '@equinor/fusion-framework-lint-config';
import { LintEngine } from '@equinor/fusion-framework-lint-core';

const engine = new LintEngine(recommendedRules, balancedConfig);
```

## Config files

`loadLintConfig` searches the working directory for a config file and resolves it into a `LoadedLintConfig` containing merged severity config and any custom rules.

```typescript
import { loadLintConfig, recommendedRules, recommendedConfig } from '@equinor/fusion-framework-lint-config';
import { LintEngine } from '@equinor/fusion-framework-lint-core';

const loaded = await loadLintConfig({ base: recommendedConfig });

if (loaded) {
  const engine = new LintEngine(
    [...recommendedRules, ...loaded.customRules],
    loaded.config,
  );
}
```

### Supported config formats

Files are discovered in this order:

| Basename | Extensions |
|---|---|
| `fusion-lint.config` | `.ts`, `.js`, `.json` |
| `.fusion-lintrc` | `.ts`, `.js`, `.json`, `.yml`, `.yaml` |

### `defineConfig` — object form

```typescript
// fusion-lint.config.ts
import { defineConfig } from '@equinor/fusion-framework-lint-config';

export default defineConfig({
  'require-tsdoc': 'error',
  'require-intent-comment/flow': 'warn',
});
```

To also exclude files from linting entirely, use the rich object form with `rules` and `ignorePatterns`:

```typescript
// fusion-lint.config.ts
import { defineConfig } from '@equinor/fusion-framework-lint-config';

export default defineConfig({
  rules: {
    'require-tsdoc': 'error',
    'require-intent-comment/flow': 'warn',
  },
  // Glob patterns for files/directories to exclude from linting entirely
  ignorePatterns: ['**/__tests__/**', '**/*.generated.ts'],
});
```

### `defineConfig` — builder form

Use the builder form to register custom rules or adjust built-in severities fluently:

```typescript
// fusion-lint.config.ts
import { defineConfig } from '@equinor/fusion-framework-lint-config';
import { requireNodeProtocol } from '@equinor/fusion-framework-lint-rules';

export default defineConfig((args) => {
  args.recommended = true; // use the recommended preset as the base

  // override severity for a built-in rule
  args.configureRule('require-tsdoc', (rule) => {
    rule.severity = 'error';
  });

  // disable a built-in rule entirely
  args.removeRule('require-intent-comment/flow');

  // register a pre-built rule from the rules package
  args.addRule(requireNodeProtocol());

  // register an inline custom rule
  args.addRule({
    id: 'my-custom-rule',
    severity: 'warn',
    check: (source, ctx) => [],
  });

  // override the custom rule's severity after registration
  args.configureRule('my-custom-rule', (rule) => {
    rule.severity = 'error';
  });

  // exclude files/directories from linting entirely
  args.ignorePatterns = ['**/__tests__/**'];
});
```

## API reference

| Export | Description |
|---|---|
| `recommendedRules` | Array of built-in `Rule` objects |
| `defaultConfig` | Loose severity map used by default for application code |
| `balancedConfig` | Medium-strictness severity map for reusable public code |
| `strictConfig` | Strict severity map for critical framework code |
| `recommendedConfig` | Backwards-compatible alias for `defaultConfig` |
| `LintPreset` | Built-in preset name: `default`, `balanced`, or `strict` |
| `defineConfig(config)` | Type helper — object form |
| `defineConfig(factory)` | Type helper — builder form |
| `loadLintConfig(options?)` | Finds and resolves the nearest config file |
| `ConfigBuilder` | Fluent builder class passed to factory configs |
| `ConfigBuilder.addRule` | Register a pre-built or inline custom rule |
| `ConfigBuilder.configureRule` | Override the severity of any rule by ID |
| `ConfigBuilder.removeRule` | Disable a rule (built-in or custom) by ID |
| `ConfigBuilder.ignorePatterns` | Glob patterns for files/directories to exclude from linting entirely |
| `FusionLintFileConfig` | Type for the object config form |
| `FusionLintConfigFactory` | Type for the factory config form |
| `LoadedLintConfig` | Return type of `loadLintConfig` and `ConfigBuilder.resolve` |
| `CustomRuleDefinition` | Inline rule shape accepted by `ConfigBuilder.addRule` |
| `MutableRuleConfig` | Mutable severity view passed to `ConfigBuilder.configureRule` |

> [!NOTE]
> **For experts:** Rich entries support `includePattern`/`excludePattern`; builder configs do not.

## FAQ

### Which preset is used if I do not create a config file?

The CLI and LSP use the loose `default` preset, also exported as `recommendedConfig`. For a public
library, choose `balanced`; use `strict` for critical framework code.

### Can JSON and YAML configs register custom rule functions?

No. JSON and YAML can set presets, severity values, and `ignorePatterns`. `customRules` needs real
`Rule` objects and therefore requires a TypeScript or JavaScript config.

### How far does config discovery search?

`loadLintConfig` searches upward from `cwd` by default and stops after checking the directory that
contains `.git`. Set `findUp: false` to search only the supplied directory.

## Further reading

- [CLI config precedence and rule flags](../cli/README.md#rule-configuration)
- [LSP config resolution](../lsp/README.md#config-file)
