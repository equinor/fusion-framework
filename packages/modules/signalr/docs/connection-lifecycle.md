# SignalR hub connection lifecycle

This guide describes lazy connection startup, topic subscriptions, sends, reconnect options, and cleanup for `@equinor/fusion-framework-module-signalr`.

## One shared connection per hub

`ISignalRProvider.connect<T>(hubId, methodName)` returns a `Topic<T>`, an RxJS `Observable` bound to one server-side hub method. The connection is created on first subscription and shared among callers that use the same registered hub ID.

```mermaid
sequenceDiagram
  participant Caller
  participant Topic
  participant Provider
  participant Hub as "SignalR Hub"
  Caller->>Topic: subscribe()
  Topic->>Provider: request shared connection
  Provider->>Hub: start connection
  Hub-->>Topic: invoke method callback
  Topic-->>Caller: emit message
  Caller->>Topic: unsubscribe()
  Provider->>Hub: stop when reference count reaches zero
```

Each subscription registers a callback for the requested method. Unsubscription removes that callback. When no subscribers remain for the shared connection, the provider stops the hub and removes the connection from its cache.

> [!TIP]
> **For newcomers:** `connect()` is lazy and shared: subscribe to its `Topic`
> to start the hub, and matching callers reuse that connection.

## Send and invoke

`Topic.send(...args)` is fire-and-forget; `Topic.invoke<T>(...args)` waits for the server response. Both require an established connection. Subscribe first and only call them after the topic has received a connection-backed event or otherwise established its subscription lifecycle.

> [!WARNING]
> Calling `send` or `invoke` before connection readiness can fail; subscribe and
> wait for `topic.hubConnection` first.

```ts
import { firstValueFrom } from 'rxjs';

const topic = modules.signalR.connect<Update>('updates', 'OnUpdate');
const subscription = topic.subscribe(handleUpdate);

// Wait for the shared connection to emit before sending or invoking.
await firstValueFrom(topic.hubConnection);
topic.send({ kind: 'refresh' });
const response = await topic.invoke<RefreshResult>({ kind: 'refresh' });

subscription.unsubscribe();
```

## Reconnection

`automaticReconnect` is disabled when omitted. Set it to `true` to use the underlying SignalR builder's automatic reconnect behavior. `Topic` is a method-message stream rather than a connection-health API; use the host's logging and telemetry to diagnose lifecycle failures, and make retry decisions at the application boundary.

## Authentication and service discovery

The `{ service, path }` overload of `enableSignalR` resolves the hub URL and access token using service discovery and MSAL. Ensure both providers are available in the module scope or inherited from the host. For custom authentication or transport options, use the builder callback overload and supply `options.accessTokenFactory`.

## Cleanup ownership

Unsubscribe each consumer's topic subscription when it no longer needs messages. The final unsubscription stops the shared connection. The framework module lifecycle owns provider teardown; the component or service that created an individual subscription owns that subscription.

## Operational telemetry

When host telemetry is connected, the provider records `fusion.signalr.connect.duration`, `fusion.signalr.reconnect.duration`, and `fusion.signalr.disconnect.duration`. Failures add a sanitized `.failure` exception; an established connection that closes unexpectedly emits `fusion.signalr.connection-lost`. Unsubscribing while connection startup is in progress is a cancelled connection attempt.

Hub names, URLs, access tokens, and message bodies are not recorded. No per-message telemetry is emitted.
