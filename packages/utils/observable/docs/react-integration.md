# React integration

`@equinor/fusion-observable/react` provides React hooks for reading observable state, deriving
memoized selectors, attaching component-scoped flows and effects, and debouncing async inputs.
Always import React hooks from the `/react` subpath so non-React modules do not pull in React.

## Read observable state with `useObservableState`

`useObservableState` subscribes to any `Observable` or `StatefulObservable` (such as a `FlowSubject`
or a selector stream) using `useSyncExternalStore` and returns `{ value, error, complete }`.

When the source is a `FlowSubject` or `BehaviorSubject`, `value` starts synchronously from
`subject.value`. For cold or async observables without a synchronous `value`, pass `{ initial }` or
handle `undefined` explicitly.

```tsx
import { useMemo } from 'react';
import { createState } from '@equinor/fusion-observable';
import { useObservableState } from '@equinor/fusion-observable/react';
import { todoSlice } from './todo-slice';

const createTodoStore = () => createState(todoSlice);
type TodoStore = ReturnType<typeof createTodoStore>;

export function TodoSummary({ store }: { store: TodoStore }) {
  const openCount$ = useMemo(() => store.selectors.openCount(), [store]);
  const { value: openCount, error } = useObservableState(openCount$, {
    initial: store.subject.value.items.filter((item) => !item.done).length,
  });

  if (error) {
    return <p role="alert">Failed to read todo state.</p>;
  }

  return <p>Open items: {openCount}</p>;
}
```

### Controlling re-subscriptions with `options`

`useObservableState(subject, options)` accepts three optional settings:

- `initial` — fallback value shown before the first emission (takes precedence over `subject.value`).
- `teardown` — callback added to the active subscription when it is torn down.
- `deps` — React dependency array controlling when the subscription is recreated. Pass `deps` when a
  selector observable is created inline during render so React only resubscribes when the inputs
  actually change:

```tsx
const { value: item } = useObservableState(store.selectors.byId(todoId), {
  deps: [store, todoId],
});
```

## Select derived values with `useObservableSelector`

When working directly with a `FlowSubject` (without slice selectors), derive a memoized child
observable with `useObservableSelector` and pass it to `useObservableState`. It supports both a
callback selector and a type-checked dot-path string, plus an optional equality comparator.

```tsx
import { useCallback } from 'react';
import type { FlowSubject } from '@equinor/fusion-observable';
import { useObservableSelector, useObservableState } from '@equinor/fusion-observable/react';

interface ProfileState {
  user: { name: string };
  loading: boolean;
}

export function ProfileBanner({ subject }: { subject: FlowSubject<ProfileState> }) {
  // Dot-path selection
  const userName$ = useObservableSelector(subject, 'user.name');
  const { value: userName } = useObservableState(userName$, {
    initial: subject.value.user.name,
  });

  // Callback selection (memoize the selector function to keep the derived observable stable)
  const selectLoading = useCallback((state: ProfileState) => state.loading, []);
  const loading$ = useObservableSelector(subject, selectLoading);
  const { value: loading } = useObservableState(loading$, {
    initial: subject.value.loading,
  });

  if (loading) {
    return <p>Loading profile…</p>;
  }

  return <h2>{userName}</h2>;
}
```

> [!WARNING]
> `useObservableSelectorState` is deprecated. Compose `useObservableState(useObservableSelector(...))`
> instead.

## Local component state with `useObservable`

Use `useObservable(reducer)` or `useObservable(reducer, initial)` to create a `FlowSubject` scoped to
a single component's lifetime. Pair it with `useObservableFlow` or `useObservableEffect` when a
component needs reactive side effects that automatically unsubscribe on unmount.

```tsx
import { useCallback } from 'react';
import { createAction, createReducer } from '@equinor/fusion-observable';
import {
  useObservable,
  useObservableEffect,
  useObservableState,
} from '@equinor/fusion-observable/react';

const increment = createAction<number>('counter/increment');
const counterReducer = createReducer({ count: 0 }, (builder) => {
  builder.addCase(increment, (state, action) => {
    state.count += action.payload;
  });
});

export function LocalCounter({ onThreshold }: { onThreshold: (count: number) => void }) {
  const subject = useObservable(counterReducer);
  const { value } = useObservableState(subject);

  const checkThreshold = useCallback(
    (_action: ReturnType<typeof increment>, state: { count: number }) => {
      if (state.count >= 10) {
        onThreshold(state.count);
      }
    },
    [onThreshold],
  );

  useObservableEffect(subject, increment.type, checkThreshold);

  return (
    <button type="button" onClick={() => subject.next(increment(1))}>
      Count: {value.count}
    </button>
  );
}
```

For feature-level state shared across multiple components or non-React modules, prefer instantiating
a `createSlice` with `createState(slice)` outside the component tree (for example in a Fusion module
or context provider) and calling `subject.complete()` on disposal.

## Debounce async user input with `useDebounce`

`useDebounce(fn, { debounce })` wraps an async or observable-returning callback in a `switchMap`
pipeline, returning `{ next, value$, idle }`. Previous in-flight calls are cancelled automatically
when a newer call arrives after the debounce window. Catch request errors inside `fn` and return a
result object so a single failed call does not error and terminate `value$`.

```tsx
import { useCallback } from 'react';
import { useDebounce, useObservableState } from '@equinor/fusion-observable/react';

type SearchResult = { items: string[]; error: unknown };

export function QuickSearch({ searchApi }: { searchApi: (q: string) => Promise<string[]> }) {
  const runSearch = useCallback(
    async (query: string): Promise<SearchResult> => {
      try {
        return { items: await searchApi(query), error: null };
      } catch (error) {
        return { items: [], error };
      }
    },
    [searchApi],
  );
  const { next: search, value$, idle } = useDebounce(runSearch, { debounce: 300 });
  const { value: result } = useObservableState(value$, {
    initial: { items: [], error: null } as SearchResult,
  });

  return (
    <div>
      <input
        type="search"
        placeholder="Search..."
        onChange={(event) => search(event.target.value)}
      />
      {!idle && <p>Searching…</p>}
      {result.error ? <p role="alert">Search failed.</p> : null}
      <ul>
        {result.items.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}
```

## Imperative subscriptions and refs

When a component needs to react to stream emissions without triggering a React re-render on every
value:

- **`useObservableSubscription(observable, observer, teardown?)`** subscribes inside `useEffect` and
  cleans up on unmount.
- **`useObservableLayoutSubscription(observable, observer, teardown?)`** runs inside `useLayoutEffect`
  when DOM measurements or synchronous layout updates depend on the stream.
- **`useObservableRef(observable, initial?)`** keeps a React `RefObject` synchronized with the latest
  emitted value without re-rendering the component.
- **`useObservableInput(input)`** / **`useObservableInputState(input, options?)`** normalize values,
  promises, or observables into a reactive stream inside React.

See also:

- [Slices, selectors, and typed flows](slices-and-flows.md)
- [Actions, reducers, and `FlowSubject`](actions-reducers-and-subjects.md)
- [Complete API reference](api-reference.md)
