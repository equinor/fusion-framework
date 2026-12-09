# @equinor/fusion-framework-react-module-event

`@equinor/fusion-framework-react-module-event` connects React components to the Fusion Framework
event module. Use `useEventHandler` for callback-style subscriptions or `useEventStream` when you
need an RxJS `Observable`. The framework event module owns event definitions and dispatch.

```mermaid
flowchart TD
    Module["Fusion event provider"] --> Hook["useEventHandler or useEventStream"]
    Dispatch["Framework event dispatch"] --> Module
    Hook --> Component["React component"]
    Component --> Dispatch
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-module-event
```

React and React DOM 18 or 19, plus `@types/react` 18 or 19, are peer dependencies.

## Subscribe to an event

`useEventHandler` registers the callback in an effect and uses the event provider's cleanup when the
callback changes or the component unmounts. Keep callback identity stable when avoidable.

```tsx
import { useCallback, useState } from 'react';
import { useEventHandler } from '@equinor/fusion-framework-react-module-event';

export function ContextChangeNotice() {
  const [message, setMessage] = useState('Waiting for a context change…');
  useEventHandler(
    'onCurrentContextChanged',
    useCallback(() => setMessage('Context changed.'), []),
  );
  return <p>{message}</p>;
}
```

> [!TIP]
> **For newcomers:** Use `useEventHandler` for a simple side effect; use `useEventStream` when you
> need to compose events with RxJS operators.

## Consume an event stream

`useEventStream` returns an observable and does not subscribe by itself. A consuming hook such as
`useObservableState` owns subscription and cleanup.

```tsx
import { useEventStream } from '@equinor/fusion-framework-react-module-event';
import { useObservableState } from '@equinor/fusion-observable/react';

export function ContextEventStatus() {
  const events$ = useEventStream('onCurrentContextChanged');
  const { value, error } = useObservableState(events$);
  if (error) return <p role="alert">Could not observe framework events.</p>;
  return <p>{value ? 'Received a context event.' : 'Waiting for a context event…'}</p>;
}
```

## Exports

The package re-exports the event module API and exposes `EventConsumer`, `EventProvider`,
`useEventProvider`, `useModulesEventProvider`, `useEventHandler`, `useEventStream`, and `EventStream`.
`useEventStream(key, operator?)` filters by a `FrameworkEventMap` key; memoize a supplied RxJS
operator to avoid recreating the stream on each render.

`useEventProvider` first uses an `EventProvider` context value, then falls back to the event module
in the nearest module scope. It throws when neither source exists. This lets a reusable component
accept an explicit event context while ordinary app components can consume the configured module.

The event map is re-exported from `@equinor/fusion-framework-module-event`. Use its exact event keys
and payload types rather than stringly-typed names when dispatching or subscribing.

For isolated widgets or reusable libraries, `EventProvider` can establish an explicit event context;
the same hooks can then resolve that provider before falling back to the nearest module provider.
`EventConsumer` remains available for context-consumer code, but function components can usually use
the hooks directly.

When an event callback starts asynchronous work, it owns that work's loading and error state; event
delivery itself does not provide a request lifecycle. `useEventStream` consumers can instead observe
observable errors through the state hook they choose.

| Need | API |
| --- | --- |
| Run a callback for one event | `useEventHandler(key, callback)` |
| Compose or transform an event stream | `useEventStream(key, operator?)` |
| Resolve the provider directly | `useEventProvider()` |
| Provide an explicit provider to descendants | `EventProvider` |

> [!NOTE]
> **For experts:** React Strict Mode may replay effects in development. The handler effect's cleanup
> unregisters the listener; callbacks and stream operators should not capture stale state.

## FAQ

### Does `useEventStream` subscribe automatically?

No. It returns an observable. Subscribe through a React-aware observable hook or manage a subscription
in an effect with cleanup.

### How are event handlers cleaned up?

`useEventHandler` returns the event provider's listener cleanup from its effect; React invokes it
when dependencies change or on unmount.

### What if an event has not fired yet?

Render a waiting state until the observable consumer has a value.

### Can I pass an inline RxJS operator?

Prefer a stable, memoized operator; a new function identity recreates the observable each render.

## Further reading

- [Subscription cleanup and observable patterns](./docs/subscriptions.md)
- [Event module](../../../modules/event/README.md)
