# @equinor/fusion-framework-react-module-context

`@equinor/fusion-framework-react-module-context` provides React hooks for reading and updating the
current Fusion context and querying available contexts. It adapts the lower-level
`@equinor/fusion-framework-module-context`; the host must enable that module and expose it in the
React module context. Application developers can use the app subpath when its convenience API fits.

```mermaid
flowchart TD
    Config["Host enables context module"] --> Provider["Context module provider"]
    Provider --> Current["useModuleCurrentContext"]
    Provider --> Query["useModuleQueryContext"]
    Current --> UI["React context selector"]
    Query --> UI
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-module-context
```

React and React DOM 18 or 19, plus `@types/react` 18 or 19, are peer dependencies.

## Observe and update the current context

Use the module-scoped hook when the provider is available through the nearest `ModuleProvider`.
`currentContext` is the current item; `setCurrentContext` accepts a context item, an ID, or `null`
to clear it.

```tsx
import { useModuleCurrentContext } from '@equinor/fusion-framework-react-module-context';

export function ContextSummary() {
  const { currentContext, setCurrentContext } = useModuleCurrentContext();
  return (
    <section>
      <p>{currentContext?.title ?? 'No context selected'}</p>
      <button type="button" onClick={() => setCurrentContext(null)}>Clear context</button>
    </section>
  );
}
```

For reusable code that receives an explicit `IContextProvider`, use `useCurrentContext(provider)`
instead.

> [!TIP]
> **For newcomers:** Use `useModuleCurrentContext` and `useModuleQueryContext` inside a configured
> Fusion module tree. Show `querying` and an empty-results state in the search UI.

## Query available contexts

`useModuleQueryContext` returns `value`, `querying`, and `query`. Its default debounce is 500 ms;
pass `{ debounce }` to change it. The hook does not expose a distinct error field.

```tsx
import { useModuleQueryContext } from '@equinor/fusion-framework-react-module-context';

export function ContextSearch() {
  const { value, querying, query } = useModuleQueryContext();
  return (
    <section>
      <input aria-label="Search contexts" onChange={(event) => query(event.target.value)} />
      {querying ? <p>Searching…</p> : null}
      {!querying && value?.length === 0 ? <p>No contexts found.</p> : null}
      <ul>{value?.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
    </section>
  );
}
```

## Exports and boundaries

The root entry point exports `enableContext`, `ContextModule`, `ContextItem`, `ContextItemType`,
`IContextProvider`, `IContextModuleConfigurator`, `FusionContextSearchError`,
`useCurrentContext`, `useModuleCurrentContext`, `useQueryContext`, and `useModuleQueryContext`.
`useQueryContext(provider, options?)` and `useCurrentContext(provider)` support explicit provider
injection; their `useModule*` counterparts resolve the context module from React module scope.

Use explicit-provider hooks in a shared component that receives an `IContextProvider` prop. Use the
module-scoped variants when the component is already part of a Fusion app or host module tree. Keep
context selection separate from route navigation: selecting a context does not itself configure
React Router.

The hook returns current provider values rather than a fetch framework. For search, render the
`querying` status and distinguish an empty `value` from an outstanding query. Use the module's
error-reporting facilities for failures because `useQueryContext` intentionally does not include an
`error` member.

`useCurrentContext` observes `provider.currentContext$`; setting `null` or omitting the entry clears
the current context. Selecting by string delegates to the provider's asynchronous ID lookup, while
passing an item delegates to its item-based setter.

> [!NOTE]
> **For experts:** Query errors are not part of the hook's returned shape. Do not write a consumer
> that reads a nonexistent `error` property; use an API/provider-level error strategy.

## FAQ

### Why is the current context undefined?

No context may be selected yet, or the hook may be outside the configured context module scope.

### How do I clear a context?

Call `setCurrentContext(null)` (or omit the argument).

### Does context search expose loading and errors?

It exposes `querying` and `value`, but no explicit error member. Use a host-level error strategy for
provider failures.

### When should I pass a provider explicitly?

Use `useCurrentContext` or `useQueryContext` in a reusable component that is given an
`IContextProvider`; otherwise use the module-scoped hooks.

## Further reading

- [Context hook reference and lifecycle](./docs/hooks.md)
- [Underlying context module](../../../modules/context/README.md)
- [App context hooks](../../app/docs/context.md)
