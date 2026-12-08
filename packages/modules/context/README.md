# `@equinor/fusion-framework-module-context`

Fusion Framework context module for selecting, querying, validating, and resolving context items such as projects, facilities, and contracts. It can synchronize context between a portal and its child app.

Use this package when framework modules need shared context state or context API access. React applications may prefer the higher-level React context providers and hooks. Do not treat this module as general application state or as a replacement for URL routing.

```mermaid
flowchart TD
  portal["Portal ContextProvider"] <-->|"parent synchronization"| app["App ContextProvider"]
  app --> query["Query and resolve context"]
  query --> service["Fusion context service"]
  app --> events["Context lifecycle events"]
  app --> navigation["Optional navigation integration"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-context
```

## Quick start

```ts
import { enableContext } from '@equinor/fusion-framework-module-context';

export const configure = (configurator) => {
  enableContext(configurator, (builder) => {
    builder.setContextType(['ProjectMaster']);
  });
};
```

Once initialized, query and select context through the provider:

```ts
const items = await modules.context.queryContextAsync('Johan');
const [firstMatch] = items;
if (firstMatch) {
  await modules.context.setCurrentContextAsync(firstMatch);
}

modules.context.currentContext$.subscribe((context) => {
  console.log('Current context:', context);
});
```

The module uses the services module for its default HTTP client. The event and navigation modules are used when present; `enableContext` does not require either one to be configured manually.

> [!TIP]
> **For newcomers:** Call `enableContext` during module configuration, then read or change the active value through `modules.context`.

## Core concepts

| Export or concept | Purpose |
|---|---|
| `ContextModuleConfigurator` | Configure accepted types, filters, resolvers, client, and parent connection. |
| `ContextProvider` / `IContextProvider` | Query, set, validate, resolve, and observe context. |
| `ContextItem` | Typed context record, described in the [data model](./docs/data-model.md). |
| `enableContext` | Register the context module on a modules configurator. |

`setCurrentContext` validates or resolves an item according to configured behavior. Parent/child synchronization and initial URL resolution are part of the lifecycle; see [Lifecycle](./docs/lifecycle.md).

## Portal and application boundaries

Enable the module on both the portal and hosted app when they need shared context. The app provider connects to its parent by default and mirrors parent changes through its own event lifecycle. Disable that connection only when the app must own an independent context selection.

The module does not own portal navigation. The context-navigation plugin reads app manifest routing metadata and updates the URL; see [Configuration and URL routing](./docs/configuration-and-routing.md).

| Task | Provider entry point |
|---|---|
| Observe current selection | `currentContext$` |
| Query matching items | `queryContext` / `queryContextAsync` |
| Select an item or clear selection | `setCurrentContext` / `clearCurrentContext` |
| Resolve a context by id | `setCurrentContextById` / `setCurrentContextByIdAsync` |
| Validate or resolve an item explicitly | `validateContext` / `resolveContext` |

## Package exports

| Import path | Contents |
|---|---|
| `@equinor/fusion-framework-module-context` | Provider, configurator, module, types, and `enableContext` |
| `@equinor/fusion-framework-module-context/errors.js` | `FusionContextSearchError` |
| `@equinor/fusion-framework-module-context/utils` | Initial/path context resolution utilities |
| `@equinor/fusion-framework-module-context/mock` | `enableContextMock` and `ContextMockConfigurator` |
| `@equinor/fusion-framework-module-context/mock/fixtures` | `createContextItemFactory` and `createContextItems` |

> [!NOTE]
> **For experts:** Context synchronization is hierarchy-aware by default. The `app` provider can mirror the portal provider; `connectParentContext(false)` disables that boundary for a specific configuration.

## FAQ

### Does enabling context also register navigation?

No. Navigation integration is optional and is picked up when the navigation module is present. Portal URL synchronization is usually provided by the context-navigation plugin.

### What happens when the app context module starts?

It resolves initial context from its configured resolver and, by default, can mirror its parent context provider. See [Lifecycle](./docs/lifecycle.md).

### How do I customize accepted context types or queries?

Use `ContextModuleConfigurator` methods such as `setContextType`, `setContextFilter`, and `setContextParameterFn`; see [Configuration and routing](./docs/configuration-and-routing.md).

### How should search errors be handled?

Catch `FusionContextSearchError` from the `/errors.js` subpath and inspect its `title` and `description`; see [provider reference](./docs/provider-reference.md).

### How do I test without the context API?

Use `enableContextMock` with seeded items. Use HTTP middleware instead when the test must cover the real service/HTTP pipeline; see [Testing](./docs/testing.md).

## Further reading

- [Data model](./docs/data-model.md)
- [Lifecycle](./docs/lifecycle.md)
- [Configuration and URL routing](./docs/configuration-and-routing.md)
- [Recipes](./docs/recipes.md)
- [Provider events, errors, and telemetry](./docs/provider-reference.md)
- [Testing](./docs/testing.md)
