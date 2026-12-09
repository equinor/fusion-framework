# @equinor/fusion-framework-react-module-signalr

`@equinor/fusion-framework-react-module-signalr` provides React hooks for creating typed
subscriptions to SignalR hub topics. `useTopic` resolves the provider from the current module scope;
`useProviderTopic` accepts an explicit provider. The underlying
`@equinor/fusion-framework-module-signalr` configures hub connections and owns transport lifecycle.

```mermaid
flowchart TD
    Config["enableSignalR and hub configuration"] --> Provider["SignalR module provider"]
    Provider --> Hook["useTopic(hubId, topicId)"]
    Hook --> Topic["Topic observable"]
    Topic --> Subscriber["React observable consumer"]
    Subscriber --> UI["Loading, message, and error UI"]
```

## Install and configure

```sh
pnpm add @equinor/fusion-framework-react-module-signalr
```

React and `@types/react` 18 or 19 and `@equinor/fusion-framework-react-module` are peer dependencies.
Enable the SignalR module and configure each hub before calling `useTopic`.

> [!TIP]
> **For newcomers:** Use `useTopic<T>(hubId, topicId)` when the configured SignalR module is in the
> current React module scope.

## Subscribe to a topic

`Topic<T>` is an RxJS `Observable<T>`. Use a React-aware observable consumer so its subscription is
removed on unmount and when the topic changes.

```tsx
import { useTopic } from '@equinor/fusion-framework-react-module-signalr';
import { useObservableState } from '@equinor/fusion-observable/react';

type Alert = { message: string };

export function AlertStatus() {
  const topic = useTopic<Alert>('notifications', 'alerts');
  const { value, error } = useObservableState(topic);
  if (error) return <p role="alert">Could not receive alerts.</p>;
  return <p>{value?.message ?? 'Waiting for an alert…'}</p>;
}
```

`Topic.send(...args)` sends a fire-and-forget message to the server method; `Topic.invoke<T>(...args)`
returns a promise for a server response. Both require the hub connection to have been established.
Catch `invoke` failures in the event handler and render an actionable error.

## Exports and lifecycle

The root exports `useTopic`, `useProviderTopic`, `Topic`, `enableSignalR`, `ISignalRConfigurator`,
`SignalRHubConfig`, and `SignalRModule`. The hook memoizes the `Topic` by provider, `hubId`, and
`topicId`; actual listener registration occurs when the observable is subscribed to. Topic
unsubscription removes the hub listener. The underlying module reference-counts connections and
stops them when no subscribers remain.

| Operation | Topic API | Completion |
| --- | --- | --- |
| Receive server messages | Subscribe to the `Topic<T>` observable | Observable values and errors. |
| Send without awaiting a response | `topic.send(...args)` | Fire-and-forget. |
| Call and await a server method | `topic.invoke<T>(...args)` | Promise for the response. |

Use `enableSignalR` in the host configurator and configure the hub before rendering components that
call `useTopic`. A hook cannot register a hub after render. The `hubId` and `topicId` are provider
lookup identifiers; they are not server URLs or authorization scopes.

For one-off outbound messages, call `send` or `invoke` from an event handler rather than during
render. Render inbound values from the observable separately from pending outbound operations and
their errors.

An observable subscription is independent from the hook's memoized `Topic` object. When a component
switches to another hub or topic, unsubscribe from the old topic through the React observable hook
or effect cleanup. A `send` call is fire-and-forget; use `invoke` only when the server response is
part of the UI flow.

For a reusable component that is given a specific SignalR provider, use `useProviderTopic` instead
of resolving the provider from module context:

```tsx
import { useProviderTopic } from '@equinor/fusion-framework-react-module-signalr';
import { useObservableState } from '@equinor/fusion-observable/react';
import type { ISignalRProvider } from '@equinor/fusion-framework-module-signalr';

export function TopicReader({ provider }: { provider: ISignalRProvider }) {
  const topic = useProviderTopic<{ message: string }>(provider, 'notifications', 'alerts');
  const { value, error } = useObservableState(topic);
  if (error) return <p role="alert">Could not read the topic.</p>;
  return <p>{value?.message ?? 'Waiting for an alert…'}</p>;
}
```

The function that consumes `topic` must subscribe with an observable-aware React hook or effect
cleanup. The hook returns a topic object; it does not keep a React message value itself.

> [!NOTE]
> **For experts:** `useProviderTopic` supports explicit provider injection. Keep hub and topic IDs
> stable; the topic subscription itself must be disposed by the observable consumer.

## FAQ

### Does `useTopic` open the hub connection?

It resolves a topic from the configured provider. The module configures the hub and manages its
connection; missing hub configuration is a provider error.

### How are subscriptions cleaned up?

Unsubscribing from `Topic` removes the SignalR listener. Use an observable hook or an effect whose
cleanup unsubscribes.

### Why can `send` or `invoke` throw?

They require an established connection. Wait for the topic/connection to be ready according to the
module's lifecycle before sending.

### Is `Topic` a React hook?

No. It is an observable class returned by the hook; do not instantiate it directly in components.

## Further reading

- [Topic subscription, send, and invoke patterns](./docs/topic-lifecycle.md)
- [SignalR module configuration](../../../modules/signalr/README.md)
