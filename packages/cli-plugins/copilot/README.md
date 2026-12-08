# @equinor/fusion-framework-cli-plugin-copilot

`@equinor/fusion-framework-cli-plugin-copilot` adds
`ffc copilot app eval`, which uses the GitHub Copilot SDK and `agent-browser`
to evaluate a running Fusion application against Markdown criteria. Each eval
uses a plan, browser execution, and a final judge phase, then writes a verdict
and evidence files.

## Evaluation workflow

```mermaid
flowchart LR
  CLI["ffc copilot app eval"] --> Files["Resolve eval Markdown"]
  CLI --> Server["Start or connect to app"]
  Files --> Session["Copilot SDK session"]
  Server --> Session
  Session --> Plan["Plan criteria"]
  Plan --> Browser["agent-browser execution"]
  Browser --> Judge["Judge evidence"]
  Judge --> Output["Verdict and artifacts"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-cli \
  @equinor/fusion-framework-cli-plugin-copilot
```

Register the plugin in `fusion-cli.config.ts`:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-copilot'],
}));
```

Use Node.js `>=22.22.2`, make `agent-browser` available on `PATH`, and ensure
the GitHub Copilot SDK can authenticate in the CLI environment.

## Quick start

Create `eval/smoke.md` in an app:

```markdown
## Acceptance criteria

- The page shows the app heading.
- The main navigation is visible.
- No JavaScript errors appear in the browser console.
```

Run all Markdown evals or select one by name:

```sh
pnpm exec ffc copilot app eval ./my-app
pnpm exec ffc copilot app eval ./my-app --eval smoke
```

The positional argument can also be a direct eval Markdown file. To reuse an
already-running app, pass its URL:

```sh
pnpm exec ffc copilot app eval ./my-app \
  --url http://localhost:3333/apps/my-app
```

> [!TIP]
> **For newcomers:** write the expected user-visible behavior in
> `eval/*.md`, then run the command against the app directory.

## Command options

| Option | Default | Description |
| --- | --- | --- |
| `<path-or-eval>` | Required | App directory or direct eval Markdown file |
| `--eval <name-or-path>` | All `eval/*.md` | Select one file by name or path |
| `--port <port>` | `3333` | Local app server port |
| `--host <host>` | `0.0.0.0` | Local app server host |
| `--url <url>` | Not set | Reuse an already-running app |
| `--verbose` | `false` | Show detailed app-server and browser-tool output |
| `--login`, `--logon` | `false` | Open a headed browser for interactive MSAL login |
| `-m, --model <model>` | Copilot SDK default | Select the model |
| `-r, --reasoning <effort>` | Not set | `low`, `medium`, `high`, or `xhigh` |
| `-o, --output <dir>` | `.tmp/copilot/` | Parent directory for run artifacts |

`--eval` accepts an eval name or path. Do not combine a positional Markdown
file with `--eval`. `--login` and `--logon` are aliases; the command opens a
headed browser for interactive MSAL sign-in.

## Results and CI

Each eval creates a timestamped directory below the selected output directory.
It contains `plan.json`, `verdict.json`, agent logs, and browser evidence such
as screenshots, snapshots, console errors, URL captures, and styles.

The command exits with status `0` when all evaluations pass and `1` when an
evaluation fails or cannot produce a plan or verdict. Use that result as a
CI gate, and retain the output directory as a build artifact when the evidence
is needed for review.

## Public export

The package root exports `registerCopilotPlugin` as its named and default
export. It registers the `copilot` command group; the eval command is accessed
through the CLI rather than a separate package subpath.

> [!NOTE]
> **For experts:** one Copilot session is created per evaluation file. The
> command starts and cleans up the app server unless `--url` points to an
> already-running app.

## FAQ

### Can I pass a single eval file directly?

Yes. Use the positional argument for an eval Markdown path, or pass an app
directory with `--eval <name-or-path>`.

### Does this require a running app server?

No. By default the command starts one for the app. Use `--url` to connect to a
server managed by another process or CI service.

### How do I perform the initial MSAL sign-in?

Run `ffc copilot app eval <app> --login` (or `--logon`) to open a headed
browser for interactive sign-in.

### Where are screenshots and verdicts written?

Under `.tmp/copilot/` by default, in a timestamped directory per eval. Pass
`--output <dir>` to choose another parent directory.

## Further reading

- [Copilot evaluation workflow](./docs/eval-workflow.md)
- [CLI application development](../../cli/docs/application.md)
- [Fusion Dev Server](../../dev-server/README.md)
