# Event subscriptions in React

The event hooks in `@equinor/fusion-framework-react-module-event` resolve the event provider from
`EventProvider` context or the nearest module scope.

## Callback subscription

`useEventHandler(key, callback)` registers a listener in `useEffect`. The provider's unsubscribe
function is returned from the effect, so React calls it when the key/provider/callback changes and
on unmount. Prefer `useCallback` for handlers that do not need to change identity.

React Strict Mode can replay effects in development. Correct cleanup prevents duplicate listeners;
do not subscribe manually during render.

> [!NOTE]
> **For experts:** The callback is an effect dependency, so an inline handler rebinds the listener on every render. Use `useCallback` when the handler's behavior does not need a new identity.

## Observable stream

`useEventStream(key, operator?)` filters `event$` to one `FrameworkEventMap` key and returns the
resulting observable. It does not subscribe. A React-aware consumer such as
`useObservableState` owns subscription and cleanup. If providing an RxJS `OperatorFunction`, memoize
it so the stream is not rebuilt on every render.

`useEventProvider()` first uses an explicit `EventProvider` context value and falls back to the event
provider from module scope. It throws if neither exists. `EventConsumer` is available for
context-consumer patterns that predate hooks.

Event handler exceptions are not a loading/error result from the subscription hook. Handle failures
in the callback or the operation it starts.
