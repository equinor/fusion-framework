# @equinor/fusion-framework-cli

`@equinor/fusion-framework-cli` is the command-line toolkit for creating,
developing, building, packaging, and publishing Fusion applications and portal
templates. Its `ffc` executable delegates local development to the Fusion Dev
Server and loads optional packages as CLI plugins.

## CLI workflow

```mermaid
flowchart LR
  Developer["Developer or CI"] --> CLI["ffc CLI"]
  CLI --> Config["Resolve app or portal config"]
  Config --> Plugin["Optional CLI plugins"]
  CLI --> Dev["Dev Server for local development"]
  CLI --> Build["Build, pack, publish, and tag"]
  Build --> Fusion["Fusion services"]
```

## Install

```sh
pnpm add -D @equinor/fusion-framework-cli
```

The package exposes the `ffc` and `fusion-framework-cli` binary aliases and
requires Node.js `>=22.22.2`.

## Quick start

```sh
pnpm exec ffc --help
pnpm exec ffc app dev
pnpm exec ffc app build
pnpm exec ffc app pack
```

For interactive local authentication, use `ffc auth login`. In CI, configure
Azure Identity credentials (for example with the Azure login action); the CLI
uses `DefaultAzureCredential` by default. `FUSION_TOKEN` or `--token` can
provide an explicit bearer token when required.

> [!TIP]
> **For newcomers:** add the CLI to an app workspace and start with
> `pnpm exec ffc app dev`. Run any command with `--help` for its exact options.

## Command overview

| Command | Purpose |
| --- | --- |
| `ffc app create <name>` | Create an application from a template |
| `ffc create app <name>` | Create an application through the top-level create group |
| `ffc app dev` / `ffc app serve` | Develop an app or serve a production build locally |
| `ffc app build` / `ffc app pack` | Build and package an app |
| `ffc app publish` / `ffc app upload` | Publish an app or upload a prebuilt bundle |
| `ffc app config` / `ffc app manifest` | Generate, publish, or inspect app configuration and manifests |
| `ffc app check` / `ffc app tag` | Check app registration or tag a published version |
| `ffc portal dev` / `ffc portal serve` | Develop or serve a portal template |
| `ffc portal build` / `ffc portal pack` | Build and package a portal template |
| `ffc portal publish` / `ffc portal upload` | Publish a portal or upload a bundle |
| `ffc portal config` / `ffc portal manifest` / `ffc portal schema` | Configure, describe, or validate a portal template |
| `ffc portal tag` | Tag a published portal version |
| `ffc auth login` / `logout` / `token` | Authenticate, clear credentials, or acquire a token |
| `ffc disco resolve` | Resolve a Fusion service endpoint |
| `ffc telemetry status` / `enable` / `disable` | Inspect or change CLI usage telemetry |
| `ffc mock-server` | Optional standalone OpenAPI-backed mock server |
| `ffc ai ...` / `ffc copilot ...` | Commands provided by optional CLI plugins |

Use `ffc <command> --help` for each command's arguments, flags, and defaults.
Optional commands appear only when their plugin package is installed or
registered.

## Configure optional plugins

Add a plugin package as a development dependency, then list it in
`fusion-cli.config.ts`:

```ts
import { defineFusionCli } from '@equinor/fusion-framework-cli';

export default defineFusionCli(() => ({
  plugins: ['@equinor/fusion-framework-cli-plugin-ai-chat'],
}));
```

The CLI also discovers plugin packages with supported registration exports.
Use explicit plugin registration when defaults should be supplied by project
configuration; see the [mock-server plugin](../cli-plugins/mock-server/README.md)
for an example.

## Programmatic entry points

| Import path | Main API |
| --- | --- |
| `@equinor/fusion-framework-cli` | `defineFusionCli`, `defineDevServerConfig`, `loadDevServerConfig`, `resolvePackage`, `resolveEntryPoint`, `RuntimeEnv` |
| `@equinor/fusion-framework-cli/app` | Define, load, merge, and validate app manifests and configuration |
| `@equinor/fusion-framework-cli/portal` | Define, load, merge, and validate portal manifests, schemas, and configuration |
| `@equinor/fusion-framework-cli/dev-server` | `processServices`, `defineDevServerConfig`, `loadDevServerConfig`, `mergeDevServerConfig` |
| `@equinor/fusion-framework-cli/bin` | Programmatic build, pack, upload, publish, tag, and framework bootstrap helpers |
| `@equinor/fusion-framework-cli/utils` | File, package-resolution, annotation, and snapshot-version helpers |

The root export retains legacy `defineAppConfig` and `defineAppManifest`
helpers. New code should import app helpers from the `/app` subpath.

## Common tasks

- **Local app development:** use `ffc app dev`; the CLI delegates to the Dev
  Server and local portal. Development and preview servers (`ffc app dev`,
  `ffc app serve`, `ffc portal serve`) bind to `localhost` by default — avoid
  exposing them on untrusted networks with `--host` or `server.host`.
- **CI/CD publishing:** build and pack before upload/publish as appropriate;
  use ambient identity credentials where possible.
- **Local API fixtures:** install `@equinor/fusion-framework-cli-plugin-mock-server`
  and run `ffc mock-server` separately.
- **Command debugging:** run `ffc <command> --help`; use the relevant
  `fusion-cli.config.ts` plugin registration and `--verbose` options.
- **Request diagnostics:** CLI-owned service requests include
  `X-Fusion-CLI-Name` and `X-Fusion-CLI-Version`. Dev-server requests use
  distinct `X-Fusion-Dev-Server-*` headers.

The CLI collects anonymous usage telemetry by default. See
[Telemetry and request identity](docs/telemetry.md) for opt-out controls,
recorded fields, and privacy boundaries.

> [!NOTE]
> **For experts:** the CLI exposes programmatic helpers through package
> subpaths as well as a Commander plugin system. Use `defineFusionCli` to load
> optional plugins and their project-specific defaults.

## FAQ

### Which executable should I use?

Both `ffc` and `fusion-framework-cli` point to this package's CLI binary.
Examples use `ffc`.

### How do I create a new app?

Use `ffc app create <name>` or `ffc create app <name>`. Run the command with
`--help` to see available templates and options.

### How do I authenticate in CI?

Configure Azure Identity in the job environment. The CLI uses
`DefaultAzureCredential`; interactive `auth login` is for local use.

### Does the CLI start `ffc mock-server` with `ffc app dev`?

No. The optional mock server is a separate foreground process. Start it in a
second terminal or let a test runner manage it.

## Further reading

- [Developing applications](docs/application.md)
- [Developing portal templates](docs/portal.md)
- [Creating apps](docs/creating-apps.md)
- [Authentication](docs/auth.md)
- [Dev Server configuration](docs/dev-server-config.md)
- [Dev Server guide](docs/dev-server.md)
- [AI commands](docs/ai-commands.md)
- [CLI telemetry](docs/telemetry.md)
- [Migration from v10 to v11](docs/migration-v10-to-v11.md)
