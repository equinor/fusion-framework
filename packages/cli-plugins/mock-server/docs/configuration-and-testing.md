# Configure and test the mock server

`ffc mock-server` runs a standalone, foreground HTTP server from bundled
presets and executable `<name>.mock.ts` service definitions. This guide covers
the configuration layers and the local app/test workflows.

## Configuration precedence

The command resolves defaults in this order:

1. Command-line options.
2. `mockServer` values in `dev-server.config.ts`.
3. Explicit `mockServerPlugin()` defaults in `fusion-cli.config.ts`.
4. Built-in defaults (`fusion` preset, `localhost`, port `4010`, unseeded).

Local mock modules are applied after presets. Later directories have higher
precedence, so a project-specific definition can replace a preset definition
for the same service key.

```ts
import type {} from '@equinor/fusion-framework-cli-plugin-mock-server';
import { defineDevServerConfig } from '@equinor/fusion-framework-cli';

export default defineDevServerConfig(() => ({
  mockServer: {
    path: 'mocks',
    host: 'localhost',
    port: 4010,
    seed: 42,
    allowedOrigins: ['https://preview.example.test'],
    helpDocs: '../docs/my-app',
    analytics: { seed: ['recordings/analytics.jsonl'] },
  },
}));
```

Paths in `path`, `helpDocs`, analytics `record`, and analytics `seed` are
resolved relative to the project root.

## Command options

| Option | Behavior |
| --- | --- |
| `[dirs...]` | Mock-module directories, applied in order |
| `--preset <name>` | Repeatable preset selector; first explicit value replaces the default `fusion` preset |
| `--port <port>` | Listening port; default `4010` |
| `--host <host>` | Bind hostname; default `localhost` |
| `--seed <seed>` | Deterministic generated response seed |
| `--allow-origin <origin>` | Additional exact, non-loopback origin for credentialed mock-auth requests |
| `--help-docs <dir>`, `--no-help-docs` | Serve help docs or disable them |
| `--analytics-record <file>`, `--no-analytics-record` | Record received analytics or keep them in memory |
| `--analytics-seed <path>` | Repeatable recording or landing-zone input |
| `--no-analytics` | Disable analytics receipt and app-feature events query |

`localhost`, `127.0.0.1`, and `[::1]` are permitted for mock-auth requests on
any port. Add `--allow-origin` only for app origins outside loopback.

## Connect an app

Run the mock server in one terminal and select the desired app mode in another:

```sh
pnpm exec ffc mock-server ./mocks --port 4010
pnpm exec ffc app dev
```

> [!TIP]
> **For newcomers:** Plain `ffc app dev` keeps real service discovery and overlays local
> definitions. Use `--mock` only when you want an isolated mock environment.

For an isolated mock environment, use:

```sh
pnpm exec ffc app dev --mock http://localhost:4010
```

`--mock` uses the standalone server for service discovery and authentication;
it does not fall back to real discovery. Supply every service the app needs
through a preset or local module.

## Help articles and analytics

The server can serve local help articles as a `help` service and receive app
analytics as a `monitor` service. Local definitions named `help` or `monitor`
may merge with or replace these layers according to their `serviceDiscovery`
mode. A replacement `monitor.mock.ts` means the built-in analytics recorder
does not receive events.

Playwright tests can read, wait for, and clear analytics with
`createMockAnalytics()` from `@equinor/fusion-openapi-mock-server`. See the
linked testing guides below for article frontmatter, recording formats, and
test helpers.

> [!CAUTION]
> Mock-auth tokens are unsigned test tokens. Do not send them to production
> services or treat them as real credentials.

## Further reading

- [Develop with mock services](../../../dev-server/docs/mocking.md)
- [OpenAPI mock-server getting started](../../../utils/openapi-mock-server/docs/getting-started.md)
- [Test help articles locally](../../../utils/openapi-mock-server/docs/testing-help-articles.md)
- [Test analytics locally](../../../utils/openapi-mock-server/docs/testing-analytics.md)
