# @equinor/fusion-framework-vitest-plugin-react-app

`@equinor/fusion-framework-vitest-plugin-react-app` provides a Vite plugin and
Vitest helpers for testing Fusion React apps inside an initialized application
module scope. Use it when a component, hook, route, or app consumes Fusion
modules and needs production-shaped providers with deterministic mock
boundaries.

## Test lifecycle

```mermaid
flowchart LR
  Vitest["Vitest Browser Mode"] --> Config["defineProject"]
  Config --> Plugin["appTestVitePlugin"]
  Plugin --> Env["Resolve app manifest and config"]
  Env --> Scope["Initialize framework and app modules"]
  Scope --> Render["Render component or hook"]
  Render --> Assert["Assert browser behavior"]
```

## Install

Install the package and its browser-mode peers:

```sh
pnpm add -D vitest@^5 playwright @vitest/browser-playwright@^5 \
  vitest-browser-react@^2.3.0 \
  @equinor/fusion-framework-vitest-plugin-react-app
pnpm exec playwright install chromium
```

The package requires Vitest 5, Vite 8, React and React DOM 18 or 19, RxJS 7,
Playwright, `@vitest/browser-playwright` 5, and `vitest-browser-react` 2.3 or
newer within its declared peer ranges. TypeScript apps also need
`@types/react` 18 or 19. Fusion React apps normally already provide React,
Vite, and RxJS.

## Quick start

Create `vitest.config.ts` at the app root:

```ts
import { defineProject } from
  '@equinor/fusion-framework-vitest-plugin-react-app/config';

export default defineProject();
```

Then write a browser test using the app's resolved environment:

```tsx
import { expect } from 'vitest';
import { test } from
  '@equinor/fusion-framework-vitest-plugin-react-app/test';
import { App } from './App';

test('renders the app', async ({ render }) => {
  const screen = await render(<App />);
  await expect.element(screen.getByRole('heading')).toBeVisible();
});
```

`defineProject()` registers `appTestVitePlugin`, enables headless Chromium,
and includes `src/**/*.{test,spec}.{ts,tsx}` by default. The `/test` fixture
resolves the app manifest, `app.config.ts`, and module configurator through
virtual modules. Always await the render helpers because module initialization
is asynchronous.

> [!TIP]
> **For newcomers:** use the `/config` entry point for a ready-to-run browser
> project, then import the `test` fixture from `/test`.

## Public entry points

| Import path | Exports and purpose |
| --- | --- |
| `@equinor/fusion-framework-vitest-plugin-react-app` | `appTestVitePlugin`, `AppTestVitePluginOptions`; Vite plugin for app environment/config virtual modules |
| `@equinor/fusion-framework-vitest-plugin-react-app/test` | `test`, `render`, `renderAppHook`, `renderAppComponent`, `testApp`, `mergeEnvConfig`, and related types |
| `@equinor/fusion-framework-vitest-plugin-react-app/config` | `defineProject`, `AppTestConfigOverride` |

Use `renderAppHook` for a hook or `renderAppComponent` for a component when
each call needs explicit options. Use `testApp` when a test file shares seeded
fixture defaults without automatic app-file resolution. The `/test` subpath
also provides `test` and `render` with the app's manifest, config, and
module-configurator resolved by `appTestVitePlugin`.

## Configuration options

`defineProject(override?)` accepts an ordinary partial Vitest project config,
which is deep-merged with the defaults, or a function that receives and
replaces the full default config.

`appTestVitePlugin(options?)` accepts:

| Option | Purpose |
| --- | --- |
| `entrypoint` | Resolve the app package and files from this directory; defaults to the Vite project root |
| `manifest` | Manifest file path or `AppManifestFn`; defaults to the CLI app-manifest lookup |
| `config` | Config file path or `AppConfigFn`; defaults to the CLI app-config lookup |
| `configure` | Module-configurator file path; defaults to the first existing `src/config.ts`, `src/config.tsx`, or `src/config.js` |

An explicitly supplied file path that does not exist fails with
`FileNotFoundError`; convention-based lookups can fall back to defaults.

## Common tasks

| Goal | API |
| --- | --- |
| Configure browser mode and plugin | `defineProject()` from `/config` |
| Test with the app's own config | `test` or `render` from `/test` |
| Render a hook with explicit options | `renderAppHook` from `/test` |
| Render a component with explicit options | `renderAppComponent` from `/test` |
| Seed app or framework modules | `configureApp` and `configureFusion` fixtures |
| Override one endpoint URL without losing other config | `mergeEnvConfig` from `/test` |

App modules such as MSAL and event use their real module implementations;
mock helpers seed deterministic identities and domain state. HTTP calls need
matching mock middleware if a test must not reach the network. See
[Module mocks](docs/module-mocks.md).

## Choose a testing layer

- Use standard Vitest for pure functions and behavior that does not read a
  Fusion module.
- Use `renderAppHook` for a hook that consumes app or framework context.
- Use `renderAppComponent` or `/test`'s `render` for visible component behavior.
- Use `/test`'s `test` fixture when cases share the app's resolved manifest,
  configuration, and module configurator.

Prefer the smallest layer that proves the behavior. A component test should
not recreate the full portal; an app lifecycle test should not mock every
Fusion hook.

> [!NOTE]
> **For experts:** the helpers compose a parent `FrameworkProvider` with the
> app's `ModuleProvider`. Each test gets fresh Fusion and app instances; only
> configured defaults are shared.

## FAQ

### Does this use a real browser?

Yes. The default `/config` project uses Vitest Browser Mode with headless
Chromium through Playwright. It does not render through `jsdom` or `happy-dom`.

### Does `/test` require `appTestVitePlugin`?

Yes. `defineProject()` registers it by default. If building a custom Vitest
config, add `appTestVitePlugin()` to the Vite `plugins` array.

### Do app tests call real APIs?

Only when no matching HTTP mock answers a request. Seed the app's HTTP
middleware or use module-owned `/mock` helpers for deterministic tests.

### How do I test a hook that reads a Fusion module?

Use `renderAppHook` from the `/test` entry point and await it. The helper
creates the framework and app provider scope before the hook renders.

## Further reading

- [Overview and test-layer selection](docs/overview.md)
- [Getting started](docs/getting-started.md)
- [Configuration](docs/configuration.md)
- [Advanced fixtures and rendering](docs/advanced.md)
- [Module mocks](docs/module-mocks.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Why Browser Mode is the default](docs/why-browser-mode.md)
- [Migrate an existing app](docs/migrating-an-existing-app.md)
- [Choose a testing layer](../../framework/docs/testing-choosing-a-layer.md)
