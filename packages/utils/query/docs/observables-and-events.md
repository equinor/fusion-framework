# Query observables, React hooks, and events

`Query` exposes fetch results as RxJS observables and aggregates lifecycle events from its query,
client, and cache layers.

## One-shot query streams

`query(args, options?)` returns an observable of `QueryTaskCached<T>` or
`QueryTaskCompleted<T>`. Both result shapes include the fetched or cached `value` and request
metadata. A valid cache entry is emitted immediately; on a cache miss the stream emits after the
fetch completes.

```typescript
const subscription = userQuery.query({ id: '42' }).subscribe({
  next: (result) => renderUser(result.value),
  error: (error: unknown) => reportError(error),
});

subscription.unsubscribe();
```

`queryAsync(args, options?)` provides the same result with `async`/`await`. By default it waits for
the last emission; `{ skipResolve: true }` resolves from the first emission, which can be a cached
record. It rejects if the stream errors or completes without a value.

```typescript
const result = await userQuery.queryAsync({ id: '42' });
renderUser(result.value);
```

> [!TIP]
> **For newcomers:** Use `queryAsync` for `async`/`await`; its default waits for the final
> emission, while `skipResolve: true` resolves on the first emission, which may be cached.

## Persistent cache updates

Use `persistentQuery(args, options?)` when a subscriber must continue receiving cache changes after
the initial query completes. It emits the initial result and then cache records as they change,
including optimistic mutations. It deduplicates emissions by transaction and mutation timestamp.
Unsubscribe when the consumer no longer needs updates.

> [!NOTE]
> **For experts:** `persistentQuery` keeps observing cache changes after the initial fetch, so
> retain and dispose its subscription with the consumer's lifecycle.

## Extract only the data value

The `queryValue` operator maps query result records to their `value`:

```typescript
import { queryValue } from '@equinor/fusion-query/operators';

userQuery.query({ id: '42' }).pipe(queryValue).subscribe((user) => {
  renderUser(user);
});
```

The root entry also exposes the operators as the `operators` namespace.

## React integration

`@equinor/fusion-query/react` exports `useDebounceQuery`. It accepts an existing `Query` or
`QueryCtorOptions` and debounces the query function. This is useful for search fields that should
wait until input has settled:

```tsx
import { useState } from 'react';
import { useDebounceQuery } from '@equinor/fusion-query/react';

function SearchComponent() {
  const [term, setTerm] = useState('');
  const result = useDebounceQuery(searchQuery, {
    args: [{ term }],
    delay: 300,
  });

  return <input value={term} onChange={(event) => setTerm(event.target.value)} />;
}
```

For general observable state subscriptions, use the hooks in
`@equinor/fusion-observable/react`.

## Subscribe to lifecycle events

`query.event$` is one stream containing `QueryEvent`, `QueryClientEvent`, and `QueryCacheEvent`
instances. Filter by event type or class:

```typescript
import { filter } from 'rxjs';
import { QueryEvent } from '@equinor/fusion-query';
import { QueryClientEvent } from '@equinor/fusion-query/client';
import { QueryCacheEvent } from '@equinor/fusion-query/cache';

query.event$.pipe(filter((event) => event.type === 'query_cache_hit'))
  .subscribe((event) => recordCacheHit(event));

const clientEvents$ = query.event$.pipe(filter((event) => event instanceof QueryClientEvent));
const cacheEvents$ = query.event$.pipe(filter((event) => event instanceof QueryCacheEvent));
const queryEvents$ = query.event$.pipe(filter((event) => event instanceof QueryEvent));
```

### Query events

| Event | Meaning |
|---|---|
| `query_created` | Query initiated. |
| `query_completed` | Query completed with cached or fetched data. |
| `query_connected` | Subscriber joined an in-flight task for the same key. |
| `query_queued` | Task added to the processing queue. |
| `query_aborted` | Query aborted through an `AbortSignal`. |
| `query_cache_hit` / `query_cache_miss` | Cache lookup result. |
| `query_cache_added` | Fetched result written to cache. |
| `query_job_created` / `query_job_selected` | Task created or selected by the queue. |
| `query_job_started` / `query_job_closed` | Fetch started or its subscription closed. |
| `query_job_completed` | Job finished. |
| `query_job_skipped` | Task was no longer observed and did not run. |

### Query client events

`query_client_job_requested`, `query_client_job_executing`,
`query_client_job_completed`, `query_client_job_failed`,
`query_client_job_canceled`, and `query_client_job_error` report request execution outcomes.

### Query cache events

`query_cache_entry_set`, `query_cache_entry_inserted`, `query_cache_entry_removed`,
`query_cache_entry_invalidated`, `query_cache_entry_mutated`, `query_cache_trimmed`, and
`query_cache_reset` report cache operations.

## Cleanup

Unsubscribe from query observables when their consumers are done. Call `query.complete()` when the
`Query` instance itself is no longer needed; it completes its internal subscriptions and any
client/cache it created.

## Related guides

- [Cache lifetime and invalidation](./cache-and-invalidation.md)
- [Queueing, retries, and cancellation](./queues-and-retries.md)
- [Advanced composition patterns](./advanced-patterns.md)
