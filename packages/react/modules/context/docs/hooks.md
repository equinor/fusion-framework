# React context hook reference

`@equinor/fusion-framework-react-module-context` has two hook styles: provider injection for
reusable components and module-context lookup for components already inside a Fusion module scope.

| Hook | Provider source | Result |
| --- | --- | --- |
| `useCurrentContext(provider)` | Explicit `IContextProvider` argument | `currentContext`, `setCurrentContext`. |
| `useModuleCurrentContext()` | `ContextModule` in the nearest module context | Same current-context result. |
| `useQueryContext(provider, options?)` | Explicit provider | `value`, `querying`, `query`. |
| `useModuleQueryContext(options?)` | `ContextModule` in module context | Same query result. |

`setCurrentContext` accepts a context item, an ID string, or `null` to clear. The query options
support `{ debounce?: number }`, defaulting to 500 ms. Query results are emitted through
`useObservableState`; this package's query hook does not return a separate error field.

The hooks subscribe to observable context state through React-aware hooks, which handle subscription
cleanup as component dependencies change or the component unmounts. For custom provider injection,
keep the provider identity stable so the observation does not need to be recreated each render.

> [!NOTE]
> **For experts:** The module hook resolves the nearest `ContextModule`, while `useCurrentContext(provider)` stays bound to the explicit provider. Keep that distinction clear in components shared across module trees.

For application-specific convenience, use
`@equinor/fusion-framework-react-app/context`. See the [underlying context module](../../../modules/context/README.md)
for configuration and provider behavior.
