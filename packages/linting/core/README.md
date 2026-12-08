# @equinor/fusion-framework-lint-core

`@equinor/fusion-framework-lint-core` is the small, editor- and CLI-independent engine behind
Fusion Lint. Use it when you are implementing a lint runner, writing a custom rule, or integrating
Fusion diagnostics into another tool. It accepts source text and rules; file discovery, config
loading, parsing, and output formatting belong to the surrounding packages.

Use the TypeScript compiler for type-checking and a formatter for formatting. This engine does not
replace either: it runs the rules supplied to it and returns diagnostics.

```mermaid
flowchart LR
    A["Source text and file path"] --> B["LintEngine"]
    C["Rules and severity config"] --> B
    B --> D["Rule checks"]
    D --> E["Suppression filtering"]
    E --> F["Diagnostics"]
```

## Installation

```bash
pnpm add -D @equinor/fusion-framework-lint-core
```

## Quick start: run a rule

Each `Rule` has a unique `id`, a `defaultSeverity`, and a `check` function that returns
`Diagnostic[]`. The engine stamps each result with the effective severity from `LintConfig`.

```typescript
import { LintEngine, type Rule } from '@equinor/fusion-framework-lint-core';

const noDebugger: Rule = {
  id: 'no-debugger',
  defaultSeverity: 'warn',
  check(source, context) {
    if (!source.includes('debugger;')) return [];
    return [{
      file: context.filePath,
      line: 1,
      col: 1,
      rule: 'no-debugger',
      message: 'Remove the debugger statement.',
      severity: context.severity ?? 'warn',
    }];
  },
};

const engine = new LintEngine([noDebugger], { 'no-debugger': 'error' });
const diagnostics = engine.lint('debugger;', '/project/src/example.ts');
```

`lint(source, filePath)` returns an array; it does not read files or print output. `filePath`
should be the absolute path used in diagnostics. The CLI wraps the same engine with file discovery,
configuration, and reporters.

> [!TIP]
> **For newcomers:** Start with the CLI package if you only need to lint files. Use this core
> package directly when you need to call the engine from your own code.

## Rule and configuration model

| Type | Meaning |
|---|---|
| `Rule` | Rule contract: `id`, `defaultSeverity`, optional `match(filePath)`, and `check(source, context)`. |
| `LintContext` | Per-file `filePath` and engine-resolved `severity` passed to `check`. |
| `Diagnostic` | Finding with `file`, 1-based `line` and `col`, `rule`, `message`, optional `detail`, and severity. |
| `Severity` | `'warn'` or `'error'`. |
| `SeverityConfig` | `'off'`, `'warn'`, or `'error'`; `off` disables a rule. |
| `LintConfig` | Flat map of rule IDs to `SeverityConfig`. |

If a rule has no config entry, its `defaultSeverity` is used. A configured severity overrides that
default; `off` skips the rule entirely. Inline `// fusion-lint-disable-line` and
`// fusion-lint-disable-next-line` comments suppress diagnostics on the relevant line. Append
comma-separated rule IDs to limit a suppression, for example
`// fusion-lint-disable-next-line no-debugger`.

## File matching and rule factories

`RuleDef` is the rule-factory type used by the built-in rules. `resolveMatch` turns the common
`RuleOptions.match` shape into a matcher:

```typescript
import { resolveMatch, type RuleDef } from '@equinor/fusion-framework-lint-core';

const myRule: RuleDef = (options = {}) => ({
  id: 'my-rule',
  defaultSeverity: 'warn',
  match: resolveMatch(options.match),
  check: () => [],
});

const rule = myRule({ match: { exclude: ['*.generated.ts'] } });
```

`RuleMatchOptions.include` and `exclude` match basenames using `*` patterns; `exclude` takes
precedence. Supply `fn` for a custom matcher; it takes precedence over both pattern lists.
`createMatcher` and `matchesBasenamePattern` are also exported when a rule needs lower-level
matching behavior.

## Public exports

All exports are available from the package root; there are no documented subpath exports.

| Export | Purpose |
|---|---|
| `LintEngine` | Run an array of rules against source text. |
| `Diagnostic`, `Rule`, `LintContext` | Core lint result, rule, and execution-context types. |
| `Severity`, `SeverityConfig`, `LintConfig` | Severity and per-rule configuration types. |
| `collectSuppressions`, `SuppressionMap`, `isSuppressed` | Parse and apply inline suppression comments. |
| `createMatcher`, `MatcherFn`, `matchesBasenamePattern` | Build and evaluate basename matchers. |
| `resolveMatch`, `RuleMatchOptions`, `RuleOptions`, `RuleDef` | Define rule factories and resolve their file-matching options. |

> [!NOTE]
> **For experts:** `LintEngine` is deliberately synchronous and transport-neutral. Rules receive
> raw source text; a rule may provide a `match` predicate to skip files before `check` runs.

## FAQ

### Does `LintEngine` parse TypeScript or find files?

No. Pass it source text and a file path. The CLI and language server own file discovery and use the
same engine and rule packages.

### How do I add a custom rule?

Create a `Rule` with an `id`, `defaultSeverity`, and `check` function, then pass it to the
`LintEngine` constructor. Use `RuleDef` when the rule needs per-instance options.

### How do I turn a rule off?

Pass its ID with value `'off'` in the `LintConfig` object. An absent entry uses the rule's own
`defaultSeverity`.

### Are diagnostic line and column numbers zero-based?

No. The core diagnostic contract uses 1-based `line` and `col`. LSP clients convert these to
protocol positions.

## Further reading

- [Built-in Fusion rules](../rules/README.md)
- [Configuration presets and custom rules](../config/README.md)
- [CLI usage and reporters](../cli/README.md)
