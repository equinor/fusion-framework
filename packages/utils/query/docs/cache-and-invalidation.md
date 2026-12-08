# Query cache, expiry, and invalidation

`@equinor/fusion-query` checks a query's cache before it creates a fetch task. A cache entry is
identified by the key returned from `QueryCtorOptions.key(args)`, and its freshness is decided by
the query's validator.

> [!TIP]
> **For newcomers:** The default `expire: 0` makes entries immediately invalid; set a positive
> duration when you want later calls to reuse fresh cached results.

## Cache lifetime

`expire` is a duration in milliseconds. The default is `0`, which makes cache entries invalid
immediately; use a positive value to permit cache hits. The built-in validator compares the
entry's `updated` timestamp plus `expire` with the current time.

```typescript
const query = new Query<User, { id: string }>({
  client: { fn: fetchUser },
  key: ({ id }) => id,
  expire: 60_000,
});
```

Provide `validate(entry, args)` to define a different freshness policy. A per-request
`options.cache.validate` overrides the query-wide validator for that request.

When an entry exists but fails validation, `query()` emits the cached record with
`hasValidCache: false` and queues a fetch by default. Per-request
`options.cache.suppressInvalid: true` instead completes with that cached record without refetching;
the record remains marked invalid.

## Invalidate one entry or the full cache

`Query.invalidate(args)` marks the entry identified by the arguments stale. Calling
`Query.invalidate()` without arguments invalidates every entry owned by that query. The next
`query()` call for an invalidated entry refetches it unless `suppressInvalid` is enabled for that
request.

`QueryCache.invalidate(key?)` accepts an already-generated cache key. Omitting the key invalidates
the full cache.

## Optimistic mutations

`Query.mutate(args, changes)` updates a cached result and returns a function that restores the prior
record. The entry must already exist unless `allowCreation: true` is supplied.

```typescript
const undo = userQuery.mutate(
  { id: '42' },
  (current) => {
    if (!current) throw new Error('Expected the user to be cached');
    return { value: { ...current, name: 'Updated name' }, updated: Date.now() };
  },
);

try {
  await updateUserOnServer('42', { name: 'Updated name' });
} catch (error) {
  undo();
  throw error;
}
```

For a missing entry, omitted `allowCreation` throws; `allowCreation: false` returns a no-op undo
function; `allowCreation: true` creates the cache entry before applying the mutation.

## Direct `QueryCache` operations

Import `QueryCache` from `@equinor/fusion-query/cache` when working with cache records directly.
Its public operations include:

| Method or property | Behavior |
|---|---|
| `state`, `state$`, `action$`, `event$` | Read current state or observe cache state, actions, and lifecycle events. |
| `has(key)`, `getItem(key)` | Check for or read an entry by cache key. |
| `setItem(key, record)`, `removeItem(key)` | Insert/update or remove an entry. |
| `invalidate(key?)` | Mark one entry or every entry invalid. |
| `mutate(key, changes)` | Update an existing entry and return an undo function; throws if missing. |
| `trim(options)` | Remove records according to the supplied trimming policy. |
| `reset()`, `complete()` | Reset state or complete the cache streams. |

`QueryCacheCtorArgs` accepts optional `initial` state and a `trimming` policy. A query creates and
owns a cache by default; it can also receive an existing `QueryCache` instance.

## Cache sharing and task deduplication

Consumers of the same `Query` instance and matching arguments reuse its valid cache entry and join
the same in-flight task for a generated key. Each `Query` instance also generates a private
namespace for its cache keys. Passing one `QueryCache` instance to multiple `Query` objects does
not make their entries collide or automatically share results across those query instances.

> [!NOTE]
> **For experts:** A shared `QueryCache` does not share query results across `Query` instances;
> each query namespaces its own keys and deduplicates in-flight work within that instance.

## Cache events

`Query.event$` includes these cache events:

- `query_cache_hit`, `query_cache_miss`, and `query_cache_added`.
- `query_cache_entry_set`, `query_cache_entry_inserted`, and `query_cache_entry_removed`.
- `query_cache_entry_invalidated` and `query_cache_entry_mutated`.
- `query_cache_trimmed` and `query_cache_reset`.

Use the event `key` and `data` fields to identify which record changed. The `QueryCacheEvent` class
is exported from `@equinor/fusion-query/cache`.

## Related guides

- [Queueing, retries, and cancellation](./queues-and-retries.md)
- [Observable results and lifecycle events](./observables-and-events.md)
- [Advanced composition patterns](./advanced-patterns.md)
