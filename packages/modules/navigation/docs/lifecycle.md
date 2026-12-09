# Navigation lifecycle, history, and blockers

This guide covers path localization, history ownership, navigation blockers, and legacy router support in `@equinor/fusion-framework-module-navigation`.

## Basename localization

Configure `basename` to match the URL prefix where the application is hosted. Consumer-facing paths omit that prefix; `NavigationProvider` applies it to the underlying history and strips it from `path` and `state$` values.

> [!TIP]
> **For newcomers:** Pass app-relative paths such as `/reports`;
> `NavigationProvider` adds the configured basename for you.

```ts
enableNavigation(configurator, {
  configure: (builder) => {
    builder.setBasename('/apps/my-app');
    builder.setHistory(createHistory('browser'));
  },
});
```

Use app-relative paths consistently. Passing the basename again can create duplicated prefixes.

## History choices and ownership

`createHistory('browser')` uses pathname history, `'hash'` stores the route in the fragment, and `'memory'` keeps navigation state in memory. When no history is configured, the module selects browser history when `window` exists and memory history otherwise.

When a caller supplies a `History` object, `NavigationConfigurator.setHistory` wraps it in a `ProxyHistory` by default. The proxy gives the module a disposable handle without disposing caller-owned history state. Pass `{ proxy: false }` only when the module should directly own the history instance.

The module disposes its own history handle and internal subscriptions during framework teardown. Callers remain responsible for unsubscribing observers they create from `state$`.

> [!NOTE]
> **For experts:** A supplied history is caller-owned by default. Use
> `{ proxy: false }` only when the module should dispose that instance directly.

## Block navigation

The `History` interface includes a blocker API. Unblock before retrying a transition so the same guard does not intercept its own retry:

```ts
const unblock = navigation.history.block((transition) => {
  if (hasUnsavedChanges) {
    showConfirmation(() => {
      unblock();
      transition.retry();
    });
  }
});
```

Release the blocker when the guarded component or workflow is disposed. A canceled or abandoned prompt should not leave a global navigation blocker installed.

## Router integration

`NavigationProvider.createRouter(routes)` remains available for compatibility with existing Remix/React Router integrations, but it is deprecated. New React applications should use `@equinor/fusion-framework-react-router`, which owns the current route integration.

## Events and operational telemetry

The event module receives `NavigateEvent` before navigation and `NavigatedEvent` after navigation. Navigation also connects to host telemetry after initialization, without waiting for telemetry during startup.

Automatic host telemetry reports `Navigation::navigated` without per-action debug chatter. When an explicit telemetry provider is configured, detailed action events use the static `Navigation::action` name and controlled action type only. Telemetry does not include locations, previous locations, route state, or action payloads. Routing behavior and business events are unchanged.
