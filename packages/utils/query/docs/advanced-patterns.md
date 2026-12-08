# Advanced query composition patterns

The simple `new Query({ client: { fn }, key })` form is enough for most callers. These patterns
are useful when query-client and cache lifecycles need to be controlled explicitly.

## Inject a `QueryClient` and `QueryCache`

`QueryCtorOptions.client` accepts either a query function configuration or an existing
`QueryClient`. `cache` accepts either a `QueryCache` instance or its constructor arguments.
`Query.complete()` only completes the client and cache when it created them; caller-provided
instances remain caller-owned.

```typescript
import { Query } from '@equinor/fusion-query';
import { QueryCache } from '@equinor/fusion-query/cache';
import { QueryClient } from '@equinor/fusion-query/client';

const client = new QueryClient(fetchUser, {
  retry: { count: 2, delay: 250 },
});
const cache = new QueryCache<User, { id: string }>();

const query = new Query<User, { id: string }>({
  client,
  cache,
  key: ({ id }) => id,
  expire: 60_000,
});
```

Injecting a client lets the caller manage its lifecycle and configure client-wide retry defaults.
It does not merge query task caches across separate `Query` instances.

> [!NOTE]
> **For experts:** `Query.complete()` only completes the client and cache it created; dispose
> caller-injected instances at their owning boundary.

## Inspect a query's cache key and record

`generateCacheKey(args)` returns the actual namespaced key used by one `Query` instance. Use it
when inspecting that query's `cache`:

```typescript
const args = { id: '42' };
const cacheKey = query.generateCacheKey(args);
const record = query.cache.getItem(cacheKey);
```

The key includes a per-instance namespace. Do not construct it from the raw `key(args)` value or
persist it as a stable identifier.

## Override cache behavior for one request

`QueryOptions` supports a request-level `signal`, `retry`, and `cache` configuration. The request
cache options contain `suppressInvalid` and an optional `validate(entry, args)` callback:

```typescript
const result = await query.queryAsync(
  { id: '42' },
  {
    cache: {
      suppressInvalid: false,
      validate: (entry) => (entry.updated ?? 0) > Date.now() - 10_000,
    },
    retry: { count: 1, delay: 100 },
  },
);
```

When `suppressInvalid` is `false`, an invalid cached record is emitted and a fresh request is
queued. When it is `true`, the invalid cached record is emitted and the request completes without
refetching.

## Observe cache invalidation and mutation

`Query.onInvalidate(callback)` and `Query.onMutate(callback)` register callbacks on cache actions.
Each returns a function that unsubscribes that callback:

```typescript
const stopWatchingInvalidations = query.onInvalidate(({ detail }) => {
  if (detail.item) reportInvalidatedRecord(detail.item);
});

const stopWatchingMutations = query.onMutate(({ detail }) => {
  reportMutation(detail.changes, detail.current);
});

stopWatchingInvalidations();
stopWatchingMutations();
```

Use `event$` instead when a single stream of query, client, and cache lifecycle events is more
useful; see [Observable results and lifecycle events](./observables-and-events.md).

## Custom queue operator

`queueOperator` also accepts a `QueryQueueFn`, the operator type exported from the root entry point.
It receives a callback that starts a `QueryQueueResult` for a task key and returns an RxJS
`OperatorFunction`. Use a custom operator when the built-in `switch`, `merge`, and `concat`
strategies do not match the required concurrency policy.

## Related guides

- [Cache lifetime and invalidation](./cache-and-invalidation.md)
- [Queueing, retries, and cancellation](./queues-and-retries.md)
- [Observable results and lifecycle events](./observables-and-events.md)
