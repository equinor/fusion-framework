# React module provider lifecycle

`@equinor/fusion-framework-react-module` connects initialized modules to a React subtree.
`ModuleProvider` provides an existing instance map; `createModuleProvider` initializes modules from
a `ModulesConfigurator` and returns a promise for a lazy component.

## Use an existing module instance

Pass the module instance map to `ModuleProvider` when initialization is already owned by a host:

```tsx
<ModuleProvider value={modules}>
  <Feature />
</ModuleProvider>
```

Descendants may use `useModules()` for the map or `useModule('key')` for one module. Hooks read only
the nearest provider in the same React tree.

> [!TIP]
> **For newcomers:** Use `ModuleProvider` when a host already initialized the module map; use `createModuleProvider` when this subtree owns initialization.

## Use the lazy provider factory

`createModuleProvider(configurator, ref?)` initializes the configured modules and creates a lazy
React component. Resolve the factory outside component render and mount its result inside
`<Suspense>`. The generated provider installs a React cleanup for the initialized module instance.
Do not independently dispose that instance while consumers still use it.

> [!IMPORTANT]
> The lazy provider needs a surrounding `<Suspense>` for initialization and an error boundary for rejected initialization; the fallback does not handle errors.

`useModules<TModules>()` and `useModule<T>(key)` are hooks and must be called unconditionally at the
top level of a function component or custom hook. A TypeScript generic improves type inference; it
does not add a module to the configurator.

## Error and Strict Mode considerations

Suspense handles pending async initialization only. Render an error state through an outer React
error boundary if initialization rejects. Keep configurator and lazy-component identities stable;
Strict Mode effect replay makes cleanup behavior observable during development, so module disposal
should follow the lifecycle contract of the underlying module system.
