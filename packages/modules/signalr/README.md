# `@equinor/fusion-framework-module-signalr`

`@equinor/fusion-framework-module-signalr` connects Fusion Framework applications to named SignalR hubs. Use it for server-pushed messages or client-to-server hub calls. It is not a general HTTP client; use the HTTP module for ordinary request/response APIs.

## SignalR connection lifecycle

```mermaid
flowchart LR
  A["enableSignalR"] --> B["Register hub configuration"]
  B --> C["Provider connect(hub, method)"]
  C --> D["Topic subscription"]
  D --> E["Start shared HubConnection"]
  E --> F["Receive hub method messages"]
  F --> G["Last subscriber leaves"]
  G --> H["Stop connection"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-signalr
```

## Configure a hub

Use the callback overload when the URL or connection options are supplied by the app:

```ts
import { enableSignalR } from '@equinor/fusion-framework-module-signalr';

enableSignalR(configurator, 'notifications', (builder) => {
  builder.addHub('notifications', {
    url: 'https://api.example.com/hubs/notifications',
    options: {
      accessTokenFactory: () => getAccessToken(),
    },
    automaticReconnect: true,
  });
});
```

The service-discovery overload accepts `{ service, path }` and resolves the hub URL and access token using the framework's service-discovery and MSAL modules:

```ts
enableSignalR(configurator, 'portal-notifications', {
  service: 'portal',
  path: '/signalr/hubs/notifications',
});
```

> [!TIP]
> **For newcomers:** Register a named hub, call `connect(hubName, methodName)`, and subscribe to the returned `Topic`. The connection starts lazily when the topic is subscribed.

## Subscribe to a hub method

```ts
const topic = modules.signalR.connect<Notification>(
  'notifications',
  'OnNotification',
);

const subscription = topic.subscribe((message) => {
  showNotification(message);
});

// Release this consumer's reference when it no longer needs messages.
subscription.unsubscribe();
```

`Topic<T>` extends RxJS `Observable<T>`. It also exposes `send(...args)` and `invoke<T>(...args)` for calls to the same server-side method. These methods require an established connection; calling them before the connection has emitted throws.

## Telemetry and failure boundaries

When host telemetry is available, the provider records connection, reconnection, and disconnect durations plus an unexpected `connection-lost` notification. Hub names, URLs, tokens, and messages are not recorded. Network failures remain observable errors; choose retry behavior in the application rather than treating an unavailable hub as an empty message stream.

## Hub configuration

| Setting | Meaning |
|---|---|
| `url` | Absolute hub endpoint URL |
| `options` | `@microsoft/signalr` HTTP connection options except `httpClient` |
| `automaticReconnect` | Enable automatic reconnect; omitted means disabled |
| `logLevel` | SignalR log level; omitted defaults to `Critical` |

Use a unique, stable hub ID as the first argument to both `builder.addHub` and `connect`. A missing registration fails when `connect` is called; the server-side method name is provided separately to `connect`.
The hub's `options` object forwards SignalR connection options except `httpClient`, which is managed by this module.

## Public entry point

`@equinor/fusion-framework-module-signalr` exports `enableSignalR`, `SignalRModule`, `SignalRModuleKey`, `module`, `moduleKey`, `SignalRConfigurator`, `SignalRModuleConfigBuilder`, `SignalRModuleProvider`, `Topic`, `ISignalRProvider`, `ISignalRConfigurator`, `SignalRConfig`, and `SignalRHubConfig`.

> [!NOTE]
> **For experts:** Hub connections are shared by name and reference-counted. The module stops the underlying connection when the last topic subscriber unsubscribes; automatic reconnection is opt-in.

## FAQ

### What happens if nobody is subscribed?

The hub connection is lazy. It is started when a `Topic` receives a subscriber and stopped when its last subscriber unsubscribes.

### Do multiple methods on one hub create separate connections?

The provider shares a connection observable by hub name. Topics for the same registered hub reuse that connection.

### Does SignalR reconnect automatically?

No. Set `automaticReconnect: true` in the hub configuration to opt into SignalR's automatic reconnect behavior.

### How do I handle a connection failure?

`Topic` is the hub-method message stream, not a connection-health API. Configure automatic reconnect when needed and use host logging/telemetry for lifecycle diagnosis; absence of messages alone does not establish a connection failure.

### Is there a `/mock` subpath?

No. Configure a test hub endpoint or stub the provider boundary. The package exports only its root entry point.

## Further reading

- [Connection lifecycle, sending, and cleanup](./docs/connection-lifecycle.md)
- [SignalR React bindings](../../react/modules/signalr/README.md)
