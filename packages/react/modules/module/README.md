# @equinor/fusion-framework-react-module

`@equinor/fusion-framework-react-module` provides the React context boundary for initialized Fusion
modules. Use `ModuleProvider` to expose an existing module instance, `useModules` to read the whole
scope, and `useModule` to read one module by key. `createModuleProvider` initializes a
`ModulesConfigurator` asynchronously and creates a lazy provider.

```mermaid
flowchart TD
    Config["ModulesConfigurator"] --> Factory["createModuleProvider"]
    Factory --> Lazy["Lazy provider"]
    Lazy --> Context["ModuleProvider context"]
    Context --> Hook["useModule or useModules"]
    Hook --> Consumer["Descendant React component"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-module
```

React and React DOM 18 or 19, plus `@types/react` 18 or 19, are peer dependencies. This package
provides React bindings; module definitions and initialization come from
`@equinor/fusion-framework-module`.

## Read modules from React

Use these hooks beneath a `ModuleProvider` or a provider created by `createModuleProvider`.

```tsx
import { useModule } from '@equinor/fusion-framework-react-module';
import type { HttpModule } from '@equinor/fusion-framework-module-http';

export function HttpStatus() {
  const http = useModule<HttpModule>('http');
  const configured = http.hasClient('portal');
  return <p>{configured ? 'Portal client is configured.' : 'Portal client is unavailable.'}</p>;
}
```

`useModules<TModules>()` returns the current module instance map. `useModule<T>(key)` selects one
registered module and uses the module key/type mapping for inference.

> [!TIP]
> **For newcomers:** Use the framework or app host's module provider when one is already available;
> create a separate provider only for a deliberately isolated module scope.

## Initialize modules asynchronously

`createModuleProvider(configurator, ref?)` returns a promise for a lazy React component. Render that
component under `<Suspense>` and keep its identity stable rather than creating it on every render.
When using it, initialization/disposal is owned by the generated provider. `ModuleProvider` is the
lower-level context provider for an already-initialized module instance.

The root exports `createModuleProvider`, `ModuleProvider`, `useModules`, `useModule`, and the types
`Modules`, `ModulesInstanceType`, `AnyModule`, and `ModulesInstance`.

## Provider responsibilities

| API | Responsibility |
| --- | --- |
| `createModuleProvider(configurator, ref?)` | Initializes modules and resolves a lazy provider component asynchronously. |
| `ModuleProvider` | Exposes an already initialized module instance map to descendants. |
| `useModules<TModules>()` | Reads the complete module instance map from React context. |
| `useModule<T>(key)` | Reads one module by key from the same context. |

The provider boundary determines which module instance a consumer sees. Nested providers can scope a
different module collection to a subtree; make that boundary explicit when embedding isolated
features, and do not assume modules in a sibling tree are visible.

The module hooks return context values synchronously. Asynchronous initialization belongs to
`createModuleProvider`; render its lazy component below Suspense and put an error boundary outside
that boundary for initialization errors. Do not call `useModule` conditionally while waiting for a
module, because it is a React hook and module presence is determined by the provider tree.

```tsx
import { Suspense } from 'react';
import { createModuleProvider } from '@equinor/fusion-framework-react-module';
import { ModulesConfigurator } from '@equinor/fusion-framework-module';
import http from '@equinor/fusion-framework-module-http';

const configurator = new ModulesConfigurator([http]);
export const ModulesRoot = await createModuleProvider(configurator);

export function Root() {
  return (
    <Suspense fallback={<p>Loading modules…</p>}>
      <ModulesRoot><Feature /></ModulesRoot>
    </Suspense>
  );
}
```

In a host where top-level `await` is not available, resolve the provider during bootstrap and pass
it into the rendered application.

> [!NOTE]
> **For experts:** Module context is scoped by the React tree. A provider in another root or sibling
> tree cannot satisfy a hook here. Keep configurators and lazy provider identities stable.

## FAQ

### What does `useModule` return when a key is missing?

The hook reads that key from the current module context. Register the module in the configurator and
provide it above the component before accessing it.

### Does `createModuleProvider` return a component immediately?

It returns a `Promise` for a lazy component. Resolve it in the host setup, then render it beneath
`Suspense`.

### Who disposes initialized modules?

The lazy provider created by `createModuleProvider` owns the initialized instance's disposal.
Avoid disposing it independently while descendants still use it.

### Does `ModuleProvider` initialize modules?

No. It only provides a value. Use the module system's configurator/initializer for initialization.

## Further reading

- [Provider setup, Suspense, and disposal](./docs/provider-lifecycle.md)
- [Module system package](../../../modules/module/README.md)
