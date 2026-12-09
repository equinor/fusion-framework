# @equinor/fusion-query

`@equinor/fusion-query` is a reactive data-fetching and cache library built on RxJS. Its `Query`
class coordinates a fetch client, cache, request queue, retry policy, and lifecycle events. Use it
when asynchronous server data needs cache-aware subscriptions or explicit control over concurrent
requests.

For local component state, prefer React's `useState`; for simple request-state handling, a direct
`fetch()` may be enough. Use this package when consumers need observable results, cache
invalidation, optimistic mutation, retries, or queue strategies. It does not replace HTTP clients,
authorization, or server-side caching.

```mermaid
flowchart LR
    A["Query arguments"] --> B["Generate namespaced cache key"]
    B --> C{"Valid cache entry?"}
    C -->|"yes"| D["Emit cached result"]
    C -->|"no"| E["Create or join QueryTask"]
    E --> F["Queue strategy"]
    F --> G["QueryClient fetch and retry"]
    G --> H["Write result to QueryCache"]
    H --> I["Emit result and lifecycle events"]
```

## Installation

```bash
pnpm add @equinor/fusion-query
```

## Quick start

The query function receives the typed arguments and an optional `AbortSignal`, and can return a
promise or another `ObservableInput`.

```typescript
import { Query } from '@equinor/fusion-query';

interface User {
  id: string;
  name: string;
}

const userQuery = new Query<User, { id: string }>({
  client: {
    fn: async ({ id }, signal) => {
      const response = await fetch(`/api/users/${id}`, { signal });
      if (!response.ok) throw new Error('Failed to fetch user');
      return (await response.json()) as User;
    },
    options: { retry: { count: 2, delay: 250 } },
  },
  key: ({ id }) => id,
  expire: 60_000,
  queueOperator: 'switch',
});

const result = await userQuery.queryAsync({ id: '42' });
console.log(result.value);
```

`queryAsync()` returns a cached or completed query record; read the actual response from `.value`.
`query()` returns the same result shapes as an RxJS observable:

```typescript
const subscription = userQuery.query({ id: '42' }).subscribe((result) => {
  renderUser(result.value);
});

// Unsubscribe when the consumer no longer needs the result.
subscription.unsubscribe();
```

> [!TIP]
> **For newcomers:** Start with one `Query`, a fetch function, a `key` function, and an `expire`
> duration. Use `queryAsync()` for a one-time result or `query()` for an observable.

## Query configuration

| Option | Purpose |
|---|---|
| `client` | Existing `QueryClient`, or `{ fn, options? }` with the fetch function and client options. |
| `key(args)` | Build the cache key for the query arguments. Keys are namespaced per `Query` instance. |
| `expire` | Cache lifetime in milliseconds. Defaults to `0`, so entries are not considered valid. |
| `validate(entry, args)` | Query-wide cache validator; overrides the default expiry check. |
| `cache` | Existing `QueryCache` or `QueryCacheCtorArgs` used to create one. |
| `queueOperator` | `'switch'`, `'merge'`, `'concat'`, or a custom `QueryQueueFn`. Defaults to `'switch'`. |

`client.options.retry` sets client-wide retry defaults. Individual `query()` calls can override
retry, abort-signal, and cache behavior with `QueryOptions`; see the detailed guide on
[queues and retries](./docs/queues-and-retries.md).

## Common patterns

| Need | API |
|---|---|
| Debounced React search | `useDebounceQuery` from `@equinor/fusion-query/react`. |
| Keep a subscriber updated after the first result | `persistentQuery(args)`. |
| Mark one or all records stale | `invalidate(args?)`. |
| Optimistically change a cached value | `mutate(args, changes)`; keep and call its undo function if the server update fails. |
| Observe query, client, and cache lifecycle | `query.event$`. |
| Extract only the response value | `queryValue` from `@equinor/fusion-query/operators`. |

## Public entry points

| Import path | Key exports |
|---|---|
| `@equinor/fusion-query` | `Query` (also the default export), `QueryCtorOptions`, `QueryEvent`, `QueryEventMap`, `IQueryEvent`, public query types, and the `operators` namespace. |
| `@equinor/fusion-query/cache` | `QueryCache`, `QueryCacheEvent`, and cache record/state/mutation types. |
| `@equinor/fusion-query/client` | `QueryClient`, `QueryClientError`, `QueryClientEvent`, `QueryClientActions`, retry and request/result types. |
| `@equinor/fusion-query/operators` | `switchQueue`, `mergeQueue`, `concatQueue`, and `queryValue`. |
| `@equinor/fusion-query/react` | `useDebounceQuery`. |

> [!NOTE]
> **For experts:** Cache keys include a unique namespace per `Query` instance. Reuse the same
> `Query` instance when consumers should share entries and in-flight work.

## FAQ

### How do I create a query?

Pass `client: { fn }` and a `key(args)` function to `new Query()`. The key identifies equivalent
arguments within that query instance; repeated in-flight requests for a key share one task.

### How do retries and cancellation work?

Configure retries with `client.options.retry` or override them on one request. The retry count
defaults to zero. Pass an `AbortSignal` in query options to cancel work, or use `queueOperator:
'switch'` when a newer request should replace older active work.

### How do I invalidate or optimistically update an entry?

Call `invalidate(args)` for one entry or `invalidate()` for all entries. `mutate(args, changes)`
returns an undo function; a missing entry requires `allowCreation: true` or `false` explicitly.

### When should I use `persistentQuery()`?

Use it when subscribers must continue receiving cache mutations after the initial fetch. Ordinary
`query()` completes after its cached or fetched result; `queryAsync()` is the Promise-based
one-shot form.

## Further reading

- [Cache lifetime, mutations, and invalidation](./docs/cache-and-invalidation.md)
- [Queue strategies, retries, and cancellation](./docs/queues-and-retries.md)
- [Observable results, React hooks, and events](./docs/observables-and-events.md)
- [Advanced client, cache, and queue composition](./docs/advanced-patterns.md)
