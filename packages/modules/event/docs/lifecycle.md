# Lifecycle

> [!NOTE]
> **For experts:** When `cancelable: false`, the dispatcher does not await asynchronous listeners, so cancellation order across listeners is not guaranteed.

## Dispatch sequence

```mermaid
sequenceDiagram
  autonumber
  Caller->>+Provider: dispatchEvent
  Provider->>+Listeners: notify listeners
  opt
    Listeners->>Event: preventDefault()
  end
  opt
    Listeners->>Event: stopPropagation()
  end
  opt event.canBubble
    Provider->>Parent Provider: dispatchEvent
  end
```

1. `dispatchEvent` is called with a name + init or a `FrameworkEvent` instance.
2. The `onDispatch` hook runs (if configured). Canceling here stops all listeners.
3. Registered listeners execute sequentially. For cancelable events each listener is `await`ed; non-cancelable listeners fire without awaiting.
4. If the event still bubbles, the `onBubble` hook runs (typically forwarding to a parent provider).
5. The event is pushed to `event$` for observable subscribers.

## Cancelable events

```mermaid
sequenceDiagram
  autonumber
  Caller->>+Provider: dispatchEvent
  Provider-->>Listeners: await listeners
  opt
    Listeners->>Event: preventDefault()
  end
  opt
    Listeners->>Event: stopPropagation()
  end
  opt event.canBubble
    note over Provider,Parent Provider: preventDefault() makes canBubble return false
    Provider->>Parent Provider: dispatchEvent
  end
  Provider-->>-Caller: resolve dispatch
```

Mark an event as `cancelable` in its init and `await` dispatch:

```ts
const event = await modules.event.dispatchEvent('myEvent', {
  detail: data,
  cancelable: true,
});

if (event.canceled) {
  // A listener called event.preventDefault()
  return;
}
```

A listener cancels the event by calling `preventDefault()`:

```ts
modules.event.addEventListener('myEvent', (event) => {
  if (shouldBlock(event.detail)) {
    event.preventDefault();
  }
});
```

> [!IMPORTANT]
> The dispatcher awaits cancelable listeners, so `preventDefault()` is honored in listener order even if the caller does not await `dispatchEvent`. Await the returned promise only to inspect the event or wait for dispatch to finish.

## Bubbling

> [!TIP]
> **For newcomers:** A child event provider forwards `canBubble` events to its parent by default; use `stopPropagation()` or `canBubble: false` when an event must stay local.

Events bubble to parent providers by default (`canBubble: true`). A listener can stop propagation:

```ts
modules.event.addEventListener('myEvent', (event) => {
  event.stopPropagation(); // prevents bubbling to parent
});
```

Or disable bubbling for a specific event at dispatch time:

```ts
await modules.event.dispatchEvent('myEvent', {
  detail: data,
  canBubble: false,
});
```
