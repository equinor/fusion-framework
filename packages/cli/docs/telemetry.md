# CLI telemetry and request identity

The Fusion Framework CLI collects one anonymous usage record per invocation
to help maintainers understand command usage and failures. Telemetry is best
effort and does not change the command's output, error handling, or exit code.

## Control telemetry

Telemetry is enabled by default. Disable it for the current environment with
either environment variable, or persist the preference for the current user:

```sh
FUSION_CLI_TELEMETRY_OPTOUT=1 pnpm exec ffc app build
DO_NOT_TRACK=1 pnpm exec ffc app build
pnpm exec ffc telemetry disable
```

> [!TIP]
> **For newcomers:** Run `pnpm exec ffc telemetry status` to see whether telemetry is enabled and
> which setting controls it.

`ffc telemetry enable` persists an enabled preference, but an environment
opt-out still takes precedence.

The stored preference is written to
`fusion-framework-cli/telemetry.json` under `$XDG_CONFIG_HOME` (default
`~/.config`) or `%APPDATA%` on Windows. The first interactive run may print a
short notice; it is not shown in CI or when stderr is not a terminal.

## Recorded fields and privacy boundaries

The invocation record includes the CLI name and version, static command path,
option names (not values), exit code, outcome, duration, error type, operating
system, architecture, Node.js version, CI status, a known Fusion environment,
and a SHA-256 hash of the machine ID.

The CLI does not collect argument or option values, file paths, URLs, error
messages, user names, host names, or tokens. The client IP tag is sent as
`0.0.0.0`.

Set `FUSION_CLI_TELEMETRY_CONNECTION_STRING` to send records to another
Application Insights connection string. Export is best effort, and the CLI
does not wait longer than three seconds for delivery. Commands that call
`process.exit()` directly may exit before a record is sent.

## Fusion request headers

Requests made by CLI-owned Fusion clients include:

| Header | Value |
| --- | --- |
| `X-Fusion-CLI-Name` | `fusion-framework-cli` |
| `X-Fusion-CLI-Version` | Installed CLI version |
| `User-Agent` | `fusion-framework-cli/<version>` |

> [!NOTE]
> **For experts:** These headers identify the caller for diagnostics only; they are not an
> authentication or authorization mechanism. Requests forwarded by the local development server
> use the separate `X-Fusion-Dev-Server-*` headers described in the
> [Dev Server README](../../dev-server/README.md#requirements-and-boundaries).

## Further reading

- [CLI command overview](../README.md#command-overview)
- [Authentication in CI/CD](auth.md#cicd)
