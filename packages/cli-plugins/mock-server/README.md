# @equinor/fusion-framework-cli-plugin-mock-server

`@equinor/fusion-framework-cli-plugin-mock-server` adds the optional
`ffc mock-server` command. It serves OpenAPI-backed responses from bundled
presets and executable `<name>.mock.ts` service definitions. Use it for local
development and browser tests when backends are unavailable or need
deterministic responses.

**Security boundary:** mock-auth tokens are unsigned test tokens. They must
never be sent to production services or treated as real credentials.

## Mock-server flow

```mermaid
flowchart LR
  Preset["Fusion preset"] --> Server["ffc mock-server"]
  Modules["Local mock modules"] --> Server
  Server --> Discovery["Local service definitions"]
  App["Fusion app"] -->|"normal dev or --mock"| Server
  Server --> Responses["Deterministic API responses"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-cli-plugin-mock-server
```

The CLI can discover the installed optional plugin. Explicitly register
`mockServerPlugin()` when you want command defaults in `fusion-cli.config.ts`.

## Quick start

Create a module for a service:

```ts
import schema from './inventory.openapi.json' with { type: 'json' };
import { defineService } from
  '@equinor/fusion-openapi-mock-server/discovery';

export default defineService({
  key: 'inventory',
  serviceDiscovery: 'new',
  schema,
});
```

Start the server, then run the app:

```sh
pnpm exec ffc mock-server ./mocks --port 4010
pnpm exec ffc app dev
```

Normal development keeps real service discovery and overlays local mock
definitions. For isolated development against only local services, use:

```sh
pnpm exec ffc app dev --mock http://localhost:4010
```

`--mock` does not fall back to real service discovery; provide every required
service through a preset or local module.

> [!TIP]
> **For newcomers:** start the mock server in one terminal and the app in
> another. It is a standalone foreground process; `ffc app dev` does not
> start it for you.

## Configure defaults

`dev-server.config.ts` can define typed `mockServer` defaults. Import the
package's type augmentation:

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

Command-line options override config values. Direct plugin registration can
also set defaults:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';
import mockServerPlugin from
  '@equinor/fusion-framework-cli-plugin-mock-server';

export default defineFusionCli(() => ({
  plugins: [mockServerPlugin({ port: 4010, preset: ['fusion'] })],
}));
```

The package root exports `mockServerPlugin` as its named and default export,
plus `MockServerCommandDefaults` and the `MockServerDevServerOptions`,
`MockServerAnalyticsOptions`, and `DevServerMockOptions` types.

## Common tasks and options

| Option | Purpose |
| --- | --- |
| `[dirs...]` | Directories of mock modules, applied in order |
| `--preset <name>` | Repeatable bundled preset; defaults to `fusion` |
| `--port <port>` / `--host <host>` | Bind address; defaults to `4010` and `localhost` |
| `--seed <seed>` | Make generated fake responses deterministic |
| `--allow-origin <origin>` | Allow an additional non-loopback origin for credentialed mock-auth requests |
| `--help-docs <dir>` / `--no-help-docs` | Serve or disable local help articles |
| `--analytics-record <file>` / `--no-analytics-record` | Persist received analytics or keep them in memory |
| `--analytics-seed <path>` | Load earlier analytics records |
| `--no-analytics` | Disable analytics receipt and app-feature events query |

Loopback origins (`localhost`, `127.0.0.1`, and `[::1]`) are allowed for
credentialed mock-auth requests on every port. Extra origins are matched
exactly.

The server can also serve local Help articles and receive app analytics. A
local `help.mock.ts` or `monitor.mock.ts` may replace those built-in layers;
see the configuration guide for discovery modes and precedence.

> [!NOTE]
> **For experts:** bundled presets are applied before help and analytics
> layers, which are applied before local mock directories. Later definitions
> can replace an earlier service by key.

## FAQ

### Does installing the plugin start the server?

No. Run `ffc mock-server` in a foreground terminal or let a test runner such
as Playwright own the process lifecycle.

### Should I add my app's service mock to `dev-server.config.ts`?

Use executable `mocks/<service>.mock.ts` modules for application APIs. The
lower-level API-service routes are intended for host-owned endpoints.

### Why is a service missing in `--mock` mode?

That mode is isolated from real service discovery. Add the service to a
configured preset or local mock module.

### Where are analytics recordings stored?

By default, `.fusion-mock/analytics.jsonl` in the project root. The directory
is added to `.gitignore`; use `--analytics-record` to select another file.

## Further reading

- [Mock-server configuration and testing](./docs/configuration-and-testing.md)
- [Develop with mock services](../../dev-server/docs/mocking.md)
- [OpenAPI mock-server getting started](../../utils/openapi-mock-server/docs/getting-started.md)
- [Test help articles](../../utils/openapi-mock-server/docs/testing-help-articles.md)
- [Test analytics](../../utils/openapi-mock-server/docs/testing-analytics.md)
