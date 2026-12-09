# Evaluate an application with Copilot

`@equinor/fusion-framework-cli-plugin-copilot` adds
`ffc copilot app eval <path-or-eval>`. For each Markdown evaluation, the
command starts or connects to an app, creates a GitHub Copilot SDK session,
and runs planning, browser execution, and judging phases.

## Prepare an evaluation

Install the plugin beside the Fusion CLI and register it in
`fusion-cli.config.ts`:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-copilot'],
}));
```

Place Markdown files in the application's `eval/` folder:

```text
my-app/
├── eval/
│   └── smoke.md
└── src/
```

Write user-visible acceptance criteria. The content is passed to the agent as
evaluation instructions; the command does not parse a required frontmatter
schema.

```markdown
## Acceptance criteria

- The page shows the application heading.
- The main navigation is visible.
- No JavaScript errors appear in the browser console.
```

## Run and select evaluations

```sh
pnpm exec ffc copilot app eval ./my-app
pnpm exec ffc copilot app eval ./my-app --eval smoke
pnpm exec ffc copilot app eval ./my-app/eval/smoke.md
pnpm exec ffc copilot app eval ./my-app --url http://localhost:3333/apps/my-app
```

> [!TIP]
> **For newcomers:** Pass one evaluation's Markdown path directly to run just that file; omit
> `--eval` to run every sorted `*.md` file in the app's `eval/` folder.

Without `--eval`, the command runs sorted `*.md` files in `eval/`. A
positional Markdown file selects one evaluation directly; do not combine that
form with `--eval`.

## Options

| Option | Default | Purpose |
| --- | --- | --- |
| `<path-or-eval>` | Required | Application directory or an eval Markdown file |
| `--eval <name-or-path>` | All `eval/*.md` | Select one file by name or path |
| `--port <port>` | `3333` | Local app server port |
| `--host <host>` | `0.0.0.0` | Local app server host |
| `--url <url>` | Not set | Use an already-running app instead of starting one |
| `--verbose` | `false` | Show app-server and browser-tool details |
| `--login`, `--logon` | `false` | Open a headed browser for interactive MSAL login |
| `-m, --model <model>` | Copilot SDK default | Select the model |
| `-r, --reasoning <effort>` | Not set | Set `low`, `medium`, `high`, or `xhigh` reasoning |
| `-o, --output <dir>` | `.tmp/copilot/` | Parent directory for run artifacts |

Each eval creates a timestamped subdirectory containing agent output,
`plan.json`, `verdict.json`, execution logs, and collected evidence. The
command exits non-zero when an evaluation fails or does not produce a verdict.

## Requirements and troubleshooting

> [!IMPORTANT]
> Authenticate the GitHub Copilot SDK in the CLI environment before starting an evaluation; the
> command creates a Copilot SDK session for each run.

- Use Node.js `>=22.22.2`.
- Make `agent-browser` available on `PATH`.
- Use `--url` when the app is already served; otherwise the plugin starts and
  cleans up its own app server.
- If no evals are found, create `eval/*.md` or pass a direct Markdown path.

## Further reading

- [Fusion CLI plugin registration](../../../cli/README.md#configure-optional-plugins)
- [Fusion CLI application development](../../../cli/docs/application.md)
