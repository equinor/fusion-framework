# Query queues, retries, and cancellation

`Query` sends cache misses through a queue operator before the `QueryClient` runs the fetch
function. Choose a queue strategy according to what concurrent requests mean for the UI.

## Queue strategies

Set `queueOperator` on `QueryCtorOptions`:

| Strategy | Behavior | Typical use |
|---|---|---|
| `'switch'` (default) | Cancels active work when a later queued request is selected. | Search-as-you-type, where only the newest arguments matter. |
| `'merge'` | Runs queued work concurrently. | Independent requests that should all complete. |
| `'concat'` | Runs requests sequentially in FIFO order. | Operations whose execution order matters. |

> [!TIP]
> **For newcomers:** Use `'switch'` for search-as-you-type when a newer request should replace
> active work; it is the default queue strategy.

```typescript
const searchQuery = new Query<SearchResult[], { term: string }>({
  client: { fn: searchApi },
  key: ({ term }) => term,
  queueOperator: 'switch',
});
```

The generated cache key is checked before work is queued. Concurrent subscribers to the same
in-flight key join the existing `QueryTask`; queue strategies govern the queued tasks rather than
creating duplicate work for that key. A custom queue function may be supplied using the exported
`QueryQueueFn` type.

The named operators are also available from `@equinor/fusion-query/operators` as
`switchQueue`, `mergeQueue`, and `concatQueue`.

## Retry failed requests

The query client defaults to `{ count: 0, delay: 0 }`, so it does not retry unless configured.
Set retry defaults under `client.options.retry`; a request can override them with
`query(args, { retry })`, `queryAsync(args, { retry })`, or `persistentQuery(args, { retry })`.

```typescript
const query = new Query<User, { id: string }>({
  client: {
    fn: fetchUser,
    options: {
      retry: { count: 2, delay: 250 },
    },
  },
  key: ({ id }) => id,
});
```

`count` is the maximum number of retry attempts after the initial failure. `delay` is either a
fixed number of milliseconds or a function that receives the failure and returns an
`ObservableInput<void>`. A failure in a custom delay callback is surfaced as a query error. When
retry is disabled, the last request error is returned; after configured retries are exhausted, the
client reports a `QueryClientError` containing the collected causes.

## Cancel with `AbortSignal`

The query function receives an optional `AbortSignal` as its second argument. Pass a signal to
`query()` or `queryAsync()` to cancel work when the caller no longer needs it:

```typescript
const controller = new AbortController();
const subscription = userQuery.query(
  { id: '42' },
  { signal: controller.signal },
).subscribe({
  next: (result) => renderUser(result.value),
  error: (error: unknown) => reportError(error),
});

controller.abort();
subscription.unsubscribe();
```

Aborting a query emits `query_aborted` on `Query.event$` and completes that query subscription.
`queryAsync()` rejects with `Error('Query aborted')` when its signal aborts.

## Cancel at the client layer

`query.client` exposes the `QueryClient` used by the query. The client can cancel a specific
transaction, cancel all tracked transactions, or cancel by a previously assigned `ref`:

```typescript
import { QueryClient } from '@equinor/fusion-query/client';

const client = new QueryClient(fetchUser);
const job = client.query({ id: '42' }, { ref: 'background-refresh' });
job.cancel('no longer needed');
```

`QueryClient.cancel()` with no transaction cancels every tracked transaction.
Pass a transaction ID to cancel one request, or use `cancelTaskByRef(ref)` for a request registered
with that `ref`. `QueryClient.query(args, options)` returns a `QueryClientJob` with a transaction
identifier and its own `cancel(reason?)` method. Use `QueryClient.complete()` when the client is no
longer needed.

## Related guides

- [Cache lifetime and invalidation](./cache-and-invalidation.md)
- [Observable results and lifecycle events](./observables-and-events.md)
- [Advanced composition patterns](./advanced-patterns.md)
