# React framework provider lifecycle

`@equinor/fusion-framework-react` provides the framework instance and its modules through React
contexts. Bootstrap once at a host boundary and keep provider identity stable.

## Declarative bootstrap

`<Framework configure={...} fallback={...}>` calls the framework provider factory and renders it
inside a Suspense boundary. The fallback covers pending asynchronous initialization. Put a React
error boundary around the host to render initialization failures; Suspense fallbacks do not handle
errors.

```tsx
<Framework configure={configure} fallback={<p>Initializing Fusion…</p>}>
  <Portal />
</Framework>
```

## Factory bootstrap

`createFrameworkProvider(configure, parent?)` returns a `React.lazy` component that must be rendered
inside `<Suspense>`. It initializes the `FrameworkConfigurator`, calls the supplied callback, and
then provides the resolved Fusion instance and module collection. Create the lazy component outside
repeated render execution, or memoize it with stable dependencies.

## Hook scope

- `useFramework()` reads `FrameworkProvider` context and falls back to `window.Fusion` when no
  context value is present.
- `useFrameworkModule<T>(name)` retrieves a module by its configured key and may return
  `undefined` if the module is absent.
- Hooks must run below the provider in the same React tree. A sibling root does not inherit context.
- Configuring or registering a module is separate from applying a TypeScript generic to a hook.

> [!IMPORTANT]
> A `FrameworkProvider` only supplies context to descendants in its React tree. Mount components that call framework hooks below it; a separate root cannot read that provider.

Use the `/app` subpath for app-scoped APIs such as `useApps`; use
`@equinor/fusion-framework-react-app` for a Fusion-loaded application rather than bootstrapping a
second framework inside that app.
