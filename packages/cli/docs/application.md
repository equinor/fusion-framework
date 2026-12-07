The Fusion Framework CLI empowers you to rapidly build, configure, and deploy modern applications with ease. Whether you’re starting a new project or maintaining an existing app, this CLI streamlines your workflow—from local development to production deployment.

This guide will help you get set up, understand the most important commands, and follow best practices for configuration and CI/CD. Let’s get started building robust, scalable apps with Fusion Framework!

> [!TIP]
> The CLI exposes two binary aliases: `fusion-framework-cli` and `ffc`. All examples below use the long form, but you can substitute `ffc` anywhere — e.g. `ffc app dev`, `ffc app build`, `ffc app publish`.

## Getting Started

### Install the CLI

```sh
pnpm add -D @equinor/fusion-framework-cli
# or
npm install --save-dev @equinor/fusion-framework-cli
```

### Scaffold a New App (if supported)

> **Tip:** If you have a template or starter, clone it. Otherwise, create a new directory and initialize your project as below.

```sh
mkdir my-fusion-app && cd my-fusion-app
pnpm init
```

### Create Required Files

#### Minimal `package.json` Example

```json
{
  "name": "@equinor/fusion-framework-app",
  "version": "0.0.0",
  "description": "Fusion Framework App",
  "main": "dist/index.js",
  "files": [
    "dist/"
  ]
}
```

> **Build Output Configuration:**
> The CLI uses the `main` field (or `module` field) in your `package.json` to determine where to output the built application bundle. If neither field is specified, it defaults to `./dist/bundle.js`.
>
> **Why this approach?** Using the `main`/`module` fields ensures your package works correctly when served directly or when developing portals with internal references. This follows Node.js package conventions and enables proper module resolution.
>
> **Important:** The output directory cannot be the project root, the `src` directory, or the current working directory. Always specify a dedicated build directory like `dist/`, `build/`, or similar.
>
> **Examples:**
> - `"main": "dist/index.js"` → outputs to `dist/index.js`
> - `"module": "build/app.esm.js"` → outputs to `build/app.esm.js`
> - No `main`/`module` specified → defaults to `dist/bundle.js`

#### Example `app.manifest.ts`

```ts
import { defineAppManifest } from '@equinor/fusion-framework-cli/app';

export default defineAppManifest(async (env, { base }) => ({
  ...base,
  appKey: 'my-app',
  displayName: 'My First Awesome Fusion App'
  // Add more manifest fields as needed
}));
```

#### Example `app.config.ts`

```ts
import { defineAppConfig } from '@equinor/fusion-framework-cli/app';

export default defineAppConfig((env, args) => ({
  environment: {
    featureFlag: env === 'dev', // Example: enable feature in dev
    logLevel: 'info',
    customSetting: process.env.CUSTOM_SETTING || 'default-value',
  },
  endpoints: {
    // Define endpoints here if needed, or leave empty
  },
}));
```

### Start the Development Server

```sh
pnpm fusion-framework-cli dev
# or using the short alias
ffc app dev
```

### Authentication

> [!NOTE]
> **All HTTP requests to Fusion services require an authorized user.**
> - **Local development:** use `fusion-framework-cli auth login` to authenticate interactively. This launches a browser-based login and caches your credentials locally — run it once before issuing other CLI commands.
> - **CI/CD:** use `azure/login` to establish ambient credentials. The CLI picks them up automatically via `DefaultAzureCredential`. The `auth login` command requires an interactive browser session and is **not applicable** in CI.
>
> See [Authentication](auth.md) for full setup details.

```sh
# Local development — launches interactive browser login
pnpm fusion-framework-cli auth login
```

### 6. Build, Publish, and Upload Config

```sh
# Publish and upload config in one command
pnpm fusion-framework-cli publish --env <environment> --config
# or using the short alias
ffc app publish --env <environment> --config

# Or separately
pnpm fusion-framework-cli publish --env <environment>
pnpm fusion-framework-cli app config --publish --env <environment>
```

> **Tip:** For CI/CD and automation, prefer Azure OIDC with `azure/login`; `FUSION_TOKEN` remains an optional explicit override. See [Authentication](auth.md) for details.

---

## Prerequisites

### For Development
- **Node.js** (LTS recommended)
- **pnpm** (or npm/yarn)
- A Fusion Framework app template or an existing project

### For Deployment
- Your application team must have registered an app in the Fusion Application Service (App Admin)
- A service principal must be set up for deployment and publishing

---

## Troubleshooting & FAQ

- **Node.js version error:** Ensure you are using a supported Node.js version (LTS recommended).
- **Authentication issues:** Make sure you are logged in and have the correct permissions for publishing. Use `pnpm fusion-framework-cli auth login`.
- **Missing manifest/config:** Ensure `app.manifest.ts` and `app.config.ts` exist in your project root.
- **Environment variables:** Use `.env` files or your CI/CD system to inject secrets and config values.
- **Command help:** Run any command with `--help` for detailed usage and options.
- **Still stuck?** See [Troubleshooting](#troubleshooting--faq) or [Authentication](auth.md).

---

## Configuration

Fusion Framework apps are configured using two main files:

- **Application Manifest (`app.manifest.ts`)**: Defines your app's metadata, capabilities, and integration points. Supports environment-specific variants (e.g., `app.manifest.dev.ts`).
- **Application Config (`app.config.ts`)**: Contains runtime configuration, such as environment variables and endpoints. Also supports environment-specific files (e.g., `app.config.dev.ts`).

These files allow you to tailor your app for different environments and deployment scenarios. See the sections below for details and examples.

### Application Manifest

> [!IMPORTANT]
> The application manifest is bundled with your app during the build process. It should only be generated or referenced as part of the build step in your CI/CD pipeline. The environment-specific variants (e.g., `app.manifest.dev.ts`) are for convenience—useful for local development or testing different configurations, but only the manifest present at build time is included in the final bundle.

> [!TIP]
> If no environment-specific file is found, `app.manifest.ts` is used as a fallback.
> For environment-specific setup, add files like `app.manifest.dev.ts` for development or `app.manifest.ci.ts` for CI environments.

Create an `app.manifest.ts` file to define your app's manifest. This file describes your app's metadata and configuration:

> [!IMPORTANT]
> The function passed to `defineAppManifest` should either:
> - Return a new manifest object, **or**
> - Return `void` after mutating the provided `base` manifest (which is generated from your `package.json` and environment).
>
> Mutating the `base` manifest is useful if you want to extend or override values from your package metadata or environment, while returning a new object allows you to fully customize the manifest.

```ts
import { defineAppManifest } from '@equinor/fusion-framework-cli/app';

export default defineAppManifest(async (env, { base }) => ({
  // You can mutate the base object and return void,
  // or return a new manifest object.
}));
```

> [!NOTE]
> The CLI will only include the first matching manifest file based on the environment (e.g., `app.manifest.dev.ts`). It will not merge multiple files. If you need to combine settings from different files, you must handle the merging logic yourself within your manifest or config code. You can use the provided `mergeAppManifest` utility from the CLI package to help merge manifest objects when needed.

When `routes` is omitted, the CLI looks for `src/routes.ts` and generates the
existing serialized `routes` sitemap without importing or executing page modules.
If it is missing, the CLI warns with a documentation link and continues without
a generated sitemap. To use another registry, return `routes: 'src/custom-routes.ts'`
from `defineAppManifest`; JSON manifests accept the same pointer. Explicit pointers
and serialized route entries take precedence over the default registry.
Use `routes: []` or `routes: null` to opt out of lookup and its warning. See
[explicit registries and manifest sitemaps](../../react/router/docs/route-sitemap.md)
for the supported registry shape and source-only metadata constraints.

### Application Config

> [!TIP]
> If no environment-specific file is found, `app.config.ts` is used as a fallback.
> For environment-specific setup, add files like `app.config.dev.ts` for development or `app.config.ci.ts` for CI environments.

Create an `app.config.ts` file to define your app's configuration. This file can export a function or object with your app's runtime configuration:

```ts
import { defineAppConfig, mergeAppManifests } from '@equinor/fusion-framework-cli/app';
import createBaseConfig from './app.config';

export default defineAppConfig((env, args) => {
  const base = createBaseConfig(env, args);
  return mergeAppManifests(base, {
    environment: {
      someAttr: 'some value',
    },
    endpoints: {
      'my-end-point': {
        url: 'https://my-api.com',
        scopes: ['https://my-api.com'],
      },
    },
  });
});
```

> [!IMPORTANT]
> Endpoints defined here are **automatically registered as named HTTP clients** when the application initializes. You do not need to call `configureHttpClient(name, ...)` in `config.ts` for these endpoints — they are ready to use via `framework.modules.http.createClient('my-end-point')`. See the [HTTP client configuration docs](../../modules/http/docs/client-configuration.md) for details.

> [!TIP]
> To mock an app-owned `endpoints` client locally, use a `serviceDiscovery: false` executable
> service and point `app.config.local.ts` at `http://<key>.localhost:4010`. See
> [Mock an application-config endpoint locally](../../app/docs/http-clients.md#mock-an-application-config-endpoint-locally).
> This direct workflow needs no `/@fusion-api` route or handwritten mock middleware. Restart
> `ffc app dev` after changing `app.config.<env>.ts`.

> [!TIP]
> In `endpoints` you can also override Service Discovery urls. This might be useful when you are
> testing in a PR-environment.
>
> i.e `app.config.pr.ts`:
>
> ```typescript
> export default defineAppConfig(() => ({
>   endpoints: {
>     admin: {
>       url: "MY_OVERRIDDEN_URL", // e.g. an url to a PR-environment for admin endpoint
>       scopes: [],
>     },
>   },
> }));
> ```
>
> **By overriding a key that is defined in Service Discovery, it will not check Service
> Discovery. Use with caution. Intended use is for PR-environments.**

> [!NOTE]
> If the key of an endpoint is defined, it will not check Service Discovery for that key.
> Service Discovery is the fallback.
>
> The full resolution priority (highest wins) is:
> 1. **Session overrides** — user-specific URL / scopes set at runtime
> 2. **Application config endpoints** — `endpoints` in `app.config.ts`
> 3. **Service-discovery registry** — resolved via `useFrameworkServiceClient`
> 4. **Explicit registration** — `configureHttpClient(name, options)` in `config.ts`

> [!NOTE]
> The CLI will only include the first matching config file for the environment (e.g., `app.config.dev.ts`). It will not merge `app.config.ts` and `app.config.dev.ts` automatically. If you want to combine base and environment-specific settings, you must implement the merging logic yourself in your configuration code. The CLI provides utilities such as `mergeAppManifests` to assist with merging configuration objects.

---

## CI/CD

Continuous Integration and Continuous Deployment (CI/CD) automate the process of building, testing, and deploying your application. By integrating CI/CD pipelines, you ensure that code changes are validated and delivered to your environments efficiently and reliably. This section outlines how to set up CI/CD workflows for Fusion Framework apps.

### Best Practice: Build Once, Deploy Many

A recommended approach for CI/CD with Fusion Framework apps is to build your application once and reuse the generated artifact for deployments to multiple environments. This ensures consistency across environments and speeds up your pipeline by avoiding redundant builds.

**Artifact-based Publishing:**  
The CLI now supports publishing directly from build artifacts without requiring the original source code structure. This enables true "build once, deploy many" workflows where the same bundle can be deployed from any directory, including CI/CD agents that only have access to the built artifact.

**Workflow Overview:**

1. **Build Stage:**
  Build and bundle your application a single time. Upload the resulting artifact (e.g., `app-bundle.zip`) as a pipeline artifact.

2. **Deploy Stage (Matrix):**
  Use a matrix strategy to deploy the same artifact to multiple environments (such as `ci`, `fqa`, `fprd`). For each environment, generate and upload the appropriate configuration using environment-specific variables or secrets.

This pattern minimizes discrepancies between environments and leverages CI/CD efficiency by separating build and deploy concerns.

### Example CI/CD Workflow

Below is an example workflow that demonstrates the recommended "build once, deploy many" pattern for Fusion Framework apps. This workflow assumes you are familiar with setting up Node.js and managing pipeline artifacts in your CI/CD system.

```yml
jobs:
  build:
   steps:
    - name: Setup node
    - name: Bundle application
      id: bundle
      working-directory: ${{ env.working-directory }}
      run: pnpm exec fusion-framework-cli app pack
    - name: Upload artifact
  deploy:
    environment: ${{ matrix.env }} # use deployment environments
    strategy:
      max-parallel: 1
      matrix:
        env: ['ci', 'fqa', 'fprd'] # Fusion Environments
    steps:
      - name: Setup node
      - name: Download Artifact
      - name: Set Fusion token
      - name: Publish application with config
        run: pnpm exec fusion-framework-cli app publish --env ${{ matrix.env }} app-bundle.zip --config
```

> [!TIP]
> see [setting-the-fusion-token-in-github](auth.md#setting-the-fusion-token-in-github) for adding `FUSION_TOKEN` to your environment


### Example: Using Environment Variables in App Config

You can use environment variables in your app configuration to inject secrets or environment-specific values at build or deploy time. For example, to access values provided by your CI/CD pipeline:

```yml
step: Upload configuration
run: pnpm exec fusion-framework-cli app config --publish --env ${{ matrix.env }}
with:
  CONFIG_VALUE_FOO: ${{ VAR.ENVIRONMENT_CONFIG_VALUE }}
  CONFIG_VALUE_BAR: ${{ SECRETS.ENVIRONMENT_CONFIG_SECRET_VALUE }}
```

```ts
import { defineAppConfig, mergeAppManifests } from '@equinor/fusion-framework-cli/app';

export default defineAppConfig((env, args) => {
  return mergeAppManifests(args.base, {
    environment: {
      foo: process.env.CONFIG_VALUE_FOO,
      bar: process.env.CONFIG_VALUE_BAR,
    },
  });
});
```

> [!NOTE]
> if not `app.config.${{ENV}}.ts|js|json` is found it will fallback to `app.config.ts|js|json`

---

## Commands

## Command Overview

The Fusion Framework CLI provides a suite of commands to support the full application lifecycle, from development to deployment. Below is an overview of all available commands with quick links to their detailed usage:

- [Create](#create) — Create new Fusion applications from templates.
- [Dev](#dev) — Start the development server with hot reloading.
- [Serve](#serve) — Serve a built application with the dev-portal.
- [Publish](#publish) — Build, upload, and tag your app for deployment.
- [Config](#config) — Generate or upload your app configuration.
- [Build](#build) — Build your application and generate deployment artifacts.
- [Pack](#pack) — Bundle your app into a distributable archive.
- [Upload](#upload) — Upload your app bundle to the Fusion app store.
- [Tag](#tag) — Tag a published app version for release management.
- [Manifest](#manifest) — Generate your app manifest file.
- [Check](#check) — Verify your app's registration status.
- [Disco](#disco) — Service discovery operations.
- [Aliases](#aliases) — Deprecated commands and their replacements.

Refer to each section below for detailed options, usage, and examples.

### Create

Create new Fusion applications from predefined templates. This command provides an interactive way to scaffold new projects with proper structure and configuration.

```sh
# Create a new app with interactive template selection
pnpm fusion-framework-cli create app my-app

# Create with a specific template
pnpm fusion-framework-cli create app my-app --template react-app

# Create in a specific directory
pnpm fusion-framework-cli create app my-app --directory ./projects
```

**Options:**
- `-t, --template <type>` - Template type to use (will prompt if not specified)
- `-d, --directory <path>` - Directory to create the app in (default: current directory)

For detailed information about creating applications, see [Creating Apps](creating-apps.md).

### Disco

Service discovery operations for resolving and inspecting Fusion services.

#### Resolve

Resolve and display information about a service registered in Fusion service discovery.

```sh
# Resolve a service in the current environment
pnpm fusion-framework-cli disco resolve my-service

# Resolve in a specific environment
pnpm fusion-framework-cli disco resolve my-service --env prod

# Silent mode for scripting
pnpm fusion-framework-cli disco resolve my-service --silent
```

**Options:**
- `--env <environment>` - Environment to use (prod, test, etc.)
- `--silent` - Silent mode, outputs only JSON for scripting
- Authentication options: `--token`, `--tenantId`, `--clientId`

**Useful for:**
- Finding service endpoints for API calls
- Debugging service connectivity issues
- Getting service metadata and configuration

### Dev

Start your application in development mode with hot reloading and environment-specific configuration.

| Option              | Description                                                         | Default / Example |
| ------------------- | ------------------------------------------------------------------- | ----------------- |
| `--debug`           | Enable debug mode for verbose logging.                              | `false`           |
| `--manifest <path>` | Path to the app manifest file (`app.manifest[.env]?.[ts,js,json]`). | `app.manifest.ts` |
| `--config <path>`   | Path to the app config file (`app.config[.env]?.[ts,js,json]`).     | `app.config.ts`   |
| `--port <port>`     | Port for the development server.                                    | `3000`            |

**Usage:**
```sh
pnpm fusion-framework-cli dev [options]
# or: ffc app dev [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli dev
ffc app dev
pnpm fusion-framework-cli dev --port 4000
pnpm fusion-framework-cli dev --manifest ./app.manifest.local.ts --config ./app.config.ts
```

> **Tip:** Use `--debug` to get detailed logs for troubleshooting during development.

### Serve

Serve a built application using the dev-portal, providing a production-like preview environment.

The `serve` command serves your built application through the dev-portal, similar to the `dev` command but using production-built files. This is useful for testing your built application locally before deployment.

| Option              | Description                                                         | Default / Example |
| ------------------- | ------------------------------------------------------------------- | ----------------- |
| `--port <port>`     | Port for the preview server.                                        | `4173`            |
| `--host <host>`     | Host for the preview server.                                        | `localhost`       |
| `--dir <directory>` | Directory to serve (default: detected from build config).          |                   |
| `--manifest <path>` | Path to the app manifest file (`app.manifest[.env]?.[ts,js,json]`). | `app.manifest.ts` |
| `--config <path>`   | Path to the app config file (`app.config[.env]?.[ts,js,json]`).     | `app.config.ts`   |
| `--mock [endpoint]` | Use isolated service discovery and mock authentication from a manually started mock server. | `http://localhost:4010` |
| `-d`, `--debug`     | Enable debug mode for verbose logging.                              | `false`           |

**Usage:**
```sh
pnpm fusion-framework-cli app serve [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli app serve
pnpm fusion-framework-cli app serve --port 5000
pnpm fusion-framework-cli app serve --dir ./dist --host 0.0.0.0
pnpm fusion-framework-cli app serve --manifest app.manifest.prod.ts --config app.config.prod.ts
ffc app serve --mock
```

> [!IMPORTANT]
> **Prerequisites**: The application must be built first using `ffc app build` or `pnpm fusion-framework-cli app build`. The serve command will check if the build directory exists and provide an error message if it doesn't.
>
> **Build Directory Detection**: The build directory is automatically detected from your Vite configuration. If you need to serve a different directory, use the `--dir` option.
>
> **Preview Environment**: The serve command uses production mode and marks the environment as preview, so the manifest uses the compiled entry point from your build output.

> [!TIP]
> Start `ffc mock-server` in another foreground terminal before using `--mock`. The `serve`
> command does not own or start that process. Both `app dev` and `app serve` resolve the `local`
> environment; pass explicit `--manifest` or `--config` paths when another file is needed. Mock
> authentication signs in as `Test User` by default; see
> [Generate a mock user and update `.env`](../../vite-plugins/spa/README.md#generate-a-mock-user-and-update-env)
> to customize identity claims and token scopes.

### Publish

Publish your application to the Fusion app store (registry) for deployment.

This command uploads and tags your app for deployment. If no bundle is provided, it will build your app first before uploading and tagging. When a bundle is provided, the command validates app registration using metadata extracted from the bundle (`metadata.json`) instead of requiring local `package.json` and manifest files, enabling artifact-based publishing from any directory.

| Option/Argument    | Description                                                                                         | Default / Example |
| ------------------ | --------------------------------------------------------------------------------------------------- | ----------------- |
| `[bundle]`         | Path to the app bundle to upload. If omitted, the CLI will build and bundle your app automatically. When provided, app validation uses metadata from the bundle instead of local files. |                   |
| `-e`, `--env`      | Target environment for deployment (e.g., `ci`, `fqa`, `fprd`).                                      |                   |
| `-m`, `--manifest` | Manifest file to use for bundling (e.g., `app.manifest.ts`) (optional).                             | `app.manifest.ts` |
| `-t`, `--tag`      | Tag to apply to the published app (any string, commonly `latest` or `preview`).                    | `latest`          |
| `-c`, `--config`   | Upload application config after publishing. Accepts true for default config file or a path to a specific config file. |                   |
| `--allow-existing-version` | On a confirmed duplicate-version upload response, re-tag the exact existing bundle version instead of failing. | `false` |
| `-d`, `--debug`    | Enable debug mode for verbose logging.                                                              | `false`           |
| `--token`          | Authentication token for Fusion.                                                                    |                   |
| `--tenantId`       | Azure tenant ID for authentication.                                                                 |                   |
| `--clientId`       | Azure client ID for authentication.                                                                 |                   |

**Usage:**
```sh
pnpm fusion-framework-cli publish [bundle] [options]
# or: ffc app publish [bundle] [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli publish
ffc app publish
pnpm fusion-framework-cli publish --env prod --manifest app.manifest.prod.ts
pnpm fusion-framework-cli publish --tag latest app-bundle.zip
pnpm fusion-framework-cli publish --config --env prod
pnpm fusion-framework-cli publish --config app.config.prod.ts --env prod
```

> [!IMPORTANT]
> **Building Behavior**: The publish command behaves differently based on whether you provide a bundle:
> - **With bundle**: Uses bundle metadata for app validation, then uploads and tags the provided bundle (no building required)
> - **Without bundle**: Uses local files for app validation, builds the app, then uploads and tags it
>
> **Additional Notes**:
> - **Artifact-based publishing**: When providing a bundle, the command extracts app metadata from `metadata.json` within the bundle, enabling publishing from any directory without requiring local project files.
> - The `--tag` option lets you mark the published version with any custom tag (e.g., `latest`, `preview`, `dev`, `staging`, `v1.0`) for easier deployment targeting.
> - Authentication options (`--token`, `--tenantId`, `--clientId`) can be set via CLI flags or environment variables.
> - If any step fails (build, upload, or tagging), an error will be logged and the process will exit with a non-zero code.

#### Re-deploy an existing version

Use `ffc app publish --allow-existing-version` to re-run a deployment or move a tag
back to an older published bundle without generating another version:

```sh
# Restore latest to the exact version in a previously published artifact.
ffc app publish --env ci --tag latest --allow-existing-version previous.bundle.zip

# Restore a pull-request preview tag.
ffc app publish --env ci --tag pr-42 --allow-existing-version app.bundle.zip
```

The option is disabled by default. Omit it to retain duplicate-version failures.
An ordinary successful upload is unchanged when the option is enabled.

Recovery requires an HTTP **409 from bundle upload** whose JSON `error` has
`code: "ConflictError"`, `resourceIdentifier: "version"`, and
`message: "An app build with version <version> already exists"`. The version must
exactly match the lowercased, valid semantic version in the uploaded ZIP's
`app-manifest.json`. The app key is the same key used for that upload, resolved
from the bundle metadata or an explicit programmatic override. The CLI does not
guess from the working directory, a tag, `package.json`, or a log message.
Unknown, malformed or mismatched responses still fail.

On that specific response, the CLI does not retry the upload. It tags the existing
version with the original `--tag`, using the same initialized framework,
authentication and `--env`. If requested, `--config` generation and publication
still run for that version. Only after tagging and requested config publication
succeed does the CLI report that the existing version was re-tagged.

Authentication, discovery, network, validation, unrelated conflicts, tagging and
config failures remain failures. A config failure can occur after the tag has
already moved; publishing is not transactional. Reusing a version deploys the
**existing** registry contents, not the newly supplied ZIP contents, and does not
compare their bytes. Use a new version when the build contents have changed.

For programmatic callers, `uploadApplication({ ..., allowExistingVersion: true })`
returns `{ appKey, version, existingVersion: true }` only for the confirmed
duplicate response. This result is not a completed deployment: the caller must
still tag that version and complete any requested config publication. Successful
new uploads retain the existing `{ appKey, version }` result shape.

### Config

Upload your application configuration to the Fusion app store (registry).

Upload or generate your application configuration for the Fusion app registry.

The `config` command allows you to generate your app's configuration and either output it locally (to stdout or a file) or publish it directly to the Fusion app registry for a specific environment.

| Option/Argument     | Description                                                          | Default / Example |
| ------------------- | -------------------------------------------------------------------- | ----------------- |
| `[config]`          | Config build file to use (e.g., `app.config[.env]?.[ts,js,json]`).   | `app.config.ts`   |
| `-e`, `--env <env>` | Target environment for the configuration.                            |                   |
| `-o`, `--output`    | Output to `stdout` or a file path. Ignored with `--publish`.         | `stdout`          |
| `--publish`         | Publish the generated config to the Fusion app registry.             |                   |
| `--manifest <path>` | Path to the app manifest file (required with `--publish`).           |                   |
| `--debug`           | Enable debug mode for verbose logging.                               | `false`           |
| `--silent`          | Silent mode, suppresses output except errors.                        | `false`           |
| `--token`           | Authentication token for Fusion (only relevant with `--publish`).    |                   |
| `--tenantId`        | Azure tenant ID for authentication (only relevant with `--publish`). |                   |
| `--clientId`        | Azure client ID for authentication (only relevant with `--publish`). |                   |

**Usage:**
```sh
pnpm fusion-framework-cli app config [config] [options]
# or: ffc app config [config] [options]
```

**Examples:**
```sh
# Output config to stdout for the current environment
pnpm fusion-framework-cli app config

# Output config for 'prod' environment to a file
pnpm fusion-framework-cli app config --env prod --output ./dist/app.config.json

# Publish config for 'prod' environment to the registry
pnpm fusion-framework-cli app config --publish --manifest app.manifest.ts --env prod

# Use a custom config file for a specific environment
pnpm fusion-framework-cli app config my-custom.config.ts --env ci
```

> [!NOTE]
> - When using `--publish`, you must specify a manifest file with `--manifest` and cannot set `--env` to `dev`.
> - The `--output` option is ignored when publishing; the config is uploaded directly to the registry.
> - Authentication options (`--token`, `--tenantId`, `--clientId`) are only relevant when publishing and can be set via CLI flags or environment variables.
> - If any step fails, an error will be logged and the process will exit with a non-zero code.

### Build
Build your application and generate the necessary artifacts for deployment:

| Option/Argument | Description                                                                                                    | Default / Example                                         |
| --------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `[manifest]`    | Manifest file to use for building (e.g., `app.manifest.ts`). If omitted, searches for a default manifest file. | `app.manifest.ts`, `app.manifest.js`, `app.manifest.json` |
| `-d`, `--debug` | Enable debug mode for verbose logging.                                                                         | `false`                                                   |

**Usage:**
```sh
pnpm fusion-framework-cli build [manifest] [options]
# or: ffc app build [manifest] [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli build
ffc app build
pnpm fusion-framework-cli build app.manifest.dev.ts --debug
```

> [!NOTE]
> The build output location is determined by the `main` field (or `module` field) in your `package.json`. If neither field is specified, the CLI defaults to `./dist/bundle.js`. This approach ensures your package works correctly when served directly or when developing portals with internal references, following Node.js package conventions for proper module resolution. The output directory cannot be the project root, the `src` directory, or the current working directory.
>
> **Examples:**
> - `"main": "dist/index.js"` → builds to `dist/index.js`
> - `"module": "build/app.esm.js"` → builds to `build/app.esm.js`
> - No `main`/`module` specified → defaults to `dist/bundle.js`

### Pack

Build a distributable app bundle archive for deployment.

| Option/Argument   | Description                                                                                           | Default / Example                |
| ----------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------- |
| `[manifest]`      | Manifest file to use for bundling (e.g., `app.manifest.ts`). If omitted, searches for a default file. | `app.manifest.ts`, etc.          |
| `-a`, `--archive` | Name of the output archive file.                                                                      | `app-bundle.zip`                 |
| `-o`, `--output`  | Directory where the archive will be saved.                                                            | Current working directory (`./`) |
| `-d`, `--debug`   | Enable debug mode for verbose logging.                                                                | `false`                          |

**Usage:**
```sh
pnpm fusion-framework-cli pack [manifest] [options]
# or: ffc app pack [manifest] [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli pack
ffc app pack
pnpm fusion-framework-cli pack app.manifest.dev.ts --archive my-app.zip --output ./dist
```

> [!NOTE] The `pack` command will also build your application before bundling. It bundles your application and all necessary files into an archive for deployment. If no manifest is provided, it will search for a default `app.manifest.[ts|js|json]` in the current directory.
>
> Additionally, the `pack` command generates a `metadata.json` file alongside the archive. This file records the app name and version of the build, which can be useful for tracking and deployment automation.

With a nonempty route sitemap, `ffc app pack` writes a root `routes.json` file with
`{ "schemaVersion": 1, "routes": [...] }` and sets the build manifest's `routes`
field to `"routes.json"` in `app-manifest.json`. It validates the routes against
the Apps service upload rules before writing the ZIP, including the 1 MiB UTF-8
limit. With no route entries, both the file and the pointer are omitted.
`app-manifest.json` and `routes.json` at the archive root are reserved for the
packer; do not include them in `package.json` `files`.

### Upload

Upload your Fusion application bundle to the Fusion app store (registry).

| Option/Argument  | Description                                                                                       | Default / Example |
| ---------------- | ------------------------------------------------------------------------------------------------- | ----------------- |
| `[bundle]`       | Application bundle to upload (e.g., `app-bundle.zip`). If omitted, uses the default archive name. | `app-bundle.zip`  |
| `-k`, `--appKey` | Application key. If not provided, resolved from the manifest file.                                |                   |
| `-e`, `--env`    | Target environment for upload (e.g., `ci`, `fqa`, `fprd`).                                        |                   |
| `-d`, `--debug`  | Enable debug mode for verbose logging.                                                            | `false`           |
| `--token`        | Authentication token for Fusion.                                                                  |                   |
| `--tenantId`     | Azure tenant ID for authentication.                                                               |                   |
| `--clientId`     | Azure client ID for authentication.                                                               |                   |

**Usage:**
```sh
pnpm fusion-framework-cli app upload [bundle] [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli app upload
pnpm fusion-framework-cli app upload my-app-bundle.zip --appKey my-app
pnpm fusion-framework-cli app upload --env prod
pnpm fusion-framework-cli app upload --debug
```

> [!NOTE]
> The `upload` command uploads a distributable application bundle to the Fusion app registry. You can specify the application key directly or let the command resolve it from the manifest file. Supports environment selection and debug mode. If no bundle is provided, the CLI will use the default archive name (`app-bundle.zip`).
>
> If the upload fails, an error will be logged and the process will exit with a non-zero code.

### Tag

Tag a published application version in the Fusion app store (registry).

Tag a specific version of your Fusion application in the Fusion app registry for release management.

The `tag` command applies a tag (such as `latest`, `preview`, `dev`, `staging`, or any custom string) to a published application version. This helps you manage which version is considered the default for deployment or preview purposes.

| Argument/Option           | Description                                                        | Default / Example |
| ------------------------- | ------------------------------------------------------------------ | ----------------- |
| `<tag>`                   | Tag to apply (any string, e.g., `latest`, `preview`, `dev`, `staging`).     |                   |
| `-p, --package`           | Package to tag in format name@version.                              |                   |
| `-m, --manifest <string>` | Manifest file to use for resolving app key and version.            | `app.manifest.ts` |
| `--debug`                 | Enable debug mode for verbose logging.                             | `false`           |
| `--silent`                | Silent mode, suppresses output except errors.                      | `false`           |
| `-e, --env <env>`         | Target environment.                                                |                   |
| `--token`                 | Authentication token for Fusion.                                   |                   |
| `--tenantId`              | Azure tenant ID for authentication.                                |                   |
| `--clientId`              | Azure client ID for authentication.                                |                   |

**Usage:**
```sh
pnpm fusion-framework-cli app tag <tag> [options]
# or: ffc app tag <tag> [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli app tag latest
ffc app tag latest
pnpm fusion-framework-cli app tag preview --env prod --manifest app.manifest.prod.ts
pnpm fusion-framework-cli app tag latest --package my-app@1.2.3
```

> [!TIP] You can roll back a release by tagging a previous build as `latest`. Simply run the tag command with the desired version to make it the active release for deployment.

> [!NOTE]
> - The `tag` command requires a published application version. You can specify the package name and version using `--package`, or let the CLI resolve them from your manifest file.
> - Tags can be any string value. Common examples include `latest`, `preview`, `dev`, `staging`, or version numbers like `v1.0`.
> - Authentication options (`--token`, `--tenantId`, `--clientId`) can be set via CLI flags or environment variables.
> - If tagging fails, an error will be logged and the process will exit with a non-zero code.

### Manifest

Generate and output your application manifest for Fusion apps.

| Option/Argument       | Description                                                                | Default / Example |
| --------------------- | -------------------------------------------------------------------------- | ----------------- |
| `[manifest]`          | Manifest build file to use (e.g., `app.manifest[.env]?.[ts,js,json]`).   | `app.manifest.ts` |
| `-d, --debug`         | Enable debug mode for verbose logging.                                    | `false`           |
| `-o, --output <path>` | Write manifest to the specified file (default: stdout).                   | `stdout`          |
| `-s, --silent`        | Silent mode, suppresses output except errors.                             | `false`           |

**Usage:**
```sh
pnpm fusion-framework-cli app manifest [manifest] [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli app manifest
pnpm fusion-framework-cli app manifest app.manifest.prod.ts --output ./dist/app.manifest.json
pnpm fusion-framework-cli app manifest --debug
```

> **Tip:** By default, the manifest is printed to stdout. Use `--output` to write it to a file for use in CI/CD pipelines or for inspection.

### Check

Check if a Fusion application is registered in the Fusion app store (registry).

Checks if your application is registered in the Fusion app store and helps identify registration or configuration issues.

| Option/Argument       | Description                                           | Default / Example |
| --------------------- | ----------------------------------------------------- | ----------------- |
| `-d`, `--debug`       | Enable debug mode for verbose logging.                | `false`           |
| `-e`, `--env <env>`   | Specify the environment (see available environments). |                   |
| `--token <token>`     | Provide an authentication token (if required).        |                   |

**Usage:**
```sh
pnpm fusion-framework-cli app check [options]
```

**Examples:**
```sh
pnpm fusion-framework-cli app check
pnpm fusion-framework-cli app check --env prod --debug
```

> [!NOTE]
> - Use this command to verify your app's registration status in the Fusion app store.
> - Supports authentication and environment selection.
> - Use `--debug` for verbose output to help troubleshoot registration issues.

### Aliases (Deprecated Commands)

> [!IMPORTANT]
> **Deprecated Command Aliases:**
> The Fusion Framework CLI previously supported several `build-*` commands for app lifecycle tasks. These commands are now deprecated in favor of more consistent and future-proof command names (`pack`, `upload`, `manifest`, `publish`).
>
> **Why the change?**
> - The new command names are shorter, clearer, and better reflect their purpose.
> - This change aligns with industry standards and prepares for future CLI enhancements.
> - Deprecated commands will be removed in future versions—update your scripts and workflows now to avoid breaking changes.
>
> For a full migration guide, see [Migration v10 to v11](migration-v10-to-v11.md).

The CLI will warn you and redirect to the new command when you use a deprecated alias, applying any necessary options automatically. See the table below for mappings:

| Deprecated Command | New Command | Notes                                                                    |
| ------------------ | ----------- | ------------------------------------------------------------------------ |
| `build-pack`       | `pack`      | Warns and sets default archive if not specified.                         |
| `build-upload`     | `upload`    | Warns, maps `--service` to `--env`, and sets bundle argument if omitted. |
| `build-manifest`   | `manifest`  | Warns and redirects to the new command.                                  |
| `build-publish`    | `publish`   | Warns, maps `--service` to `--env`.                                      |

> [!NOTE]
> The `--service` option is deprecated and replaced by `--env`. Using `--service` will result in an error.

**Example:**
```sh
pnpm fusion-framework-cli build-pack
# Outputs a deprecation warning and runs 'pack' with compatible options.
```

> [!WARNING]
> The deprecated commands will be removed in future versions. Please update your scripts and workflows to use the new command names (`pack`, `upload`, `manifest`, `publish`) to ensure compatibility with v11 and beyond.
> For a full migration guide, see [Migration v10 to v11](migration-v10-to-v11.md).

---

> **Need more examples?**
> - See the [cookbooks directory in the GitHub repository](https://github.com/equinor/fusion-framework/tree/main/cookbooks) for real-world app examples.
> - For migration help, see [Migration v10 to v11](migration-v10-to-v11.md).
> - For advanced configuration, see [Authentication](auth.md) and [CI/CD](#ci-cd).