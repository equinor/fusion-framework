# SignalR `Topic` lifecycle and messaging

`useTopic<T>(hubId, topicId)` from
`@equinor/fusion-framework-react-module-signalr` returns a `Topic<T>` from the configured SignalR
module. `Topic<T>` extends RxJS `Observable<T>` and emits messages received from the named hub
method.

## Subscribe and clean up

The hook memoizes the topic by provider, hub ID, and topic ID. A SignalR listener is added when the
observable is subscribed to; unsubscription removes that listener from the hub connection. Use a
React-aware observable hook or return `subscription.unsubscribe()` from an effect cleanup.
The underlying module reference-counts hub connections and stops them when no subscribers remain.

```tsx
useEffect(() => {
  const subscription = topic.subscribe((message) => setLatest(message));
  return () => subscription.unsubscribe();
}, [topic]);
```

Do not subscribe during render. In Strict Mode, React may replay effects during development; correct
cleanup prevents duplicate listeners.

## Send and invoke

> [!WARNING]
> `send` and `invoke` require an established hub connection. Handle a rejected `invoke` promise in the event handler and do not treat it as an incoming-message error.

- `topic.send(...args)` calls the server method without waiting for a response.
- `topic.invoke<T>(...args)` returns a promise for the server response.
- Both require an established hub connection and throw if none is available yet.

Catch rejected `invoke` promises at the event handler and render a request error separately from the
incoming message state. Hub configuration, authentication, and reconnection behavior are owned by
`@equinor/fusion-framework-module-signalr`.

`useProviderTopic(provider, hubId, topicId)` is the explicit-provider variant for reusable
components. `useTopic` resolves the provider from the module context.
