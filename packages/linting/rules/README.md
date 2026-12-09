# @equinor/fusion-framework-lint-rules

`@equinor/fusion-framework-lint-rules` provides Fusion Framework's TypeScript rules, implemented
with tree-sitter. Use it with `@equinor/fusion-framework-lint-core` when building a linter, or use
the CLI/config packages to apply the curated presets. It is not a replacement for TypeScript
type-checking, formatting, or general-purpose lint rules.

```mermaid
flowchart LR
    A["TypeScript source"] --> B["tree-sitter"]
    B --> C["Fusion rule factories"]
    D["LintContext and severity"] --> C
    C --> E["Diagnostics"]
```

## Installation

```bash
pnpm add -D @equinor/fusion-framework-lint-rules
```

## Run a rule programmatically

```typescript
import { LintEngine } from '@equinor/fusion-framework-lint-core';
import { requireIntentCommentFlow } from '@equinor/fusion-framework-lint-rules';

const engine = new LintEngine(
  [requireIntentCommentFlow()],
  { 'require-intent-comment/flow': 'error' },
);
const diagnostics = engine.lint(source, '/project/src/example.ts');
```

The rule checks the source and returns diagnostics; `LintEngine` applies the configured severity.
The factory's `defaultSeverity` is a fallback, and a preset may override it. The table below lists
each factory's own fallback severity, not the effective severity in every preset.

> [!TIP]
> **For newcomers:** Install the CLI for the simplest way to run these rules; you do not need to
> construct a rule engine yourself.

## Rule catalogue

| Exported factory | Rule ID | Default severity | What it checks |
|---|---|---:|---|
| `requireIntentCommentFlow` | `require-intent-comment/flow` | `warn` | Control-flow branches and loops have a preceding comment explaining why they exist. |
| `requireIntentCommentIterators` | `require-intent-comment/iterators` | `warn` | Iterator calls such as `.map()` or `.filter()` have a preceding rationale. |
| `requireIntentCommentRxjs` | `require-intent-comment/rxjs` | `warn` | RxJS operator chains have a preceding rationale. |
| `requireIntentCommentBreakContinue` | `require-intent-comment/break-continue` | `warn` | `break` and `continue` statements have a preceding rationale. |
| `requireIntentCommentTypeAssertion` | `require-intent-comment/type-assertion` | `error` | Type assertions and non-null assertions have a preceding rationale. |
| `requireIntentCommentObjectMerge` | `require-intent-comment/object-merge` | `warn` | Object/array spread merges and `Object.assign()` calls have a preceding rationale. |
| `requireTsDoc` | `require-tsdoc` | `warn` | Exported API declarations have TSDoc. |
| `requireComponentTsDoc` | `require-component-tsdoc` | `warn` | Exported React components have TSDoc. |
| `requireHookTsDoc` | `require-hook-tsdoc` | `warn` | Exported React hooks have TSDoc. |
| `requirePropertyTsDoc` | `require-property-tsdoc` | `warn` | Public properties have TSDoc. |
| `requireNodeProtocol` | `require-node-protocol` | `error` | Node built-in imports use the `node:` protocol. |
| `noClassComponents` | `no-class-components` | `error` | React class components are not used. |
| `noTodoWithoutIssue` | `no-todo-without-issue` | `warn` | TODO, FIXME, HACK, and XXX comments include an issue reference. |
| `noEmptyCatch` | `no-empty-catch` | `error` | `catch` blocks are not empty. |
| `noSeparateExport` | `no-separate-export` | `error` | Exported declarations use an inline export declaration. |
| `singleExportPerFile` | `single-export-per-file` | `warn` | A file has a single public export. |
| `filenameConvention` | `filename-convention` | `warn` | Checks naming conventions for exported declarations and their files. |

Severity presets can differ from these factory defaults. For example, the default config disables
several intent and structural checks for application code; see
[`@equinor/fusion-framework-lint-config`](../config/README.md).

## Write and configure a custom rule

Every factory accepts optional rule-specific options and the common `options.match` property.
`include` and `exclude` use basename patterns with `*`; `exclude` wins. A `fn` matcher overrides
both lists.

```typescript
import type { RuleDef } from '@equinor/fusion-framework-lint-core';
import { resolveMatch } from '@equinor/fusion-framework-lint-core';

const myRule: RuleDef = (options = {}) => ({
  id: 'my-rule',
  defaultSeverity: 'warn',
  match: resolveMatch(options.match),
  check: () => [],
});

const rule = myRule({ match: { exclude: ['*.generated.ts'] } });
```

## Public exports

The package has one root entry point, `@equinor/fusion-framework-lint-rules`. It exports the 17
factories in the catalogue above, plus the option types `RequireTsDocOptions` and
`RequirePropertyTsDocOptions`.

> [!NOTE]
> **For experts:** Each exported rule is a `RuleDef` factory. Call it to create a `Rule`, and use
> the shared `options.match` contract to scope it to file basenames.

## FAQ

### Does this package run over files?

No. It exports rule factories. Use `@equinor/fusion-lint` to discover files and print or report
diagnostics.

### Are factory defaults the same as the CLI's default preset?

Not necessarily. The config preset sets effective severities by rule ID and may turn a rule off or
change its factory default.

### How do I register a custom rule alongside these rules?

Call the built-in factory, then pass the resulting rules and your custom `Rule` to
`LintEngine`. For config-file-based registration, use `ConfigBuilder.addRule` from the config
package.

### What does an intent comment need to say?

It should explain the rationale for the branch, iteration, assertion, merge, or operator chain—not
restate what the syntax does.

## Further reading

- [Lint engine and `Rule` contract](../core/README.md)
- [Presets and custom-rule configuration](../config/README.md)
- [CLI usage](../cli/README.md)
