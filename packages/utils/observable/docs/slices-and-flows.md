# Slices, selectors, and typed flows

`createSlice` packages namespaced actions, an Immer-backed reducer, selectors, and reactive flows into
a single pure blueprint. Pass that blueprint to `createState(slice)` whenever you want a live
`FlowSubject` instance with bound dispatchers, observable selectors, and automatic flow teardown.

Use `createSlice` + `createState(slice)` as the default path for feature state in
`@equinor/fusion-observable`. Reach for standalone `createAction`, `createReducer`, and
`FlowSubject` directly only when you need custom subject composition or legacy action maps.

## Define a slice blueprint

`createSlice` is pure: calling it creates action creators and a reducer function, without creating a
`FlowSubject` or running any flows. You can safely define a slice at module scope and instantiate it
per feature, provider, or test.

```typescript
import {
  createSlice,
  createState,
  type PayloadAction,
} from '@equinor/fusion-observable';

interface TodoItem {
  id: string;
  title: string;
  done: boolean;
}

interface TodoState {
  items: TodoItem[];
  filter: 'all' | 'open' | 'done';
}

const initialState: TodoState = {
  items: [],
  filter: 'all',
};

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Prepare custom arguments into { payload, meta? }
    add: {
      reducer(state, action: PayloadAction<TodoItem>) {
        state.items.push(action.payload);
      },
      prepare(title: string) {
        return {
          payload: {
            id: crypto.randomUUID(),
            title: title.trim(),
            done: false,
          },
        };
      },
    },
    toggle(state, action: PayloadAction<string>) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) {
        item.done = !item.done;
      }
    },
    setFilter(state, action: PayloadAction<TodoState['filter']>) {
      state.filter = action.payload;
    },
    clearCompleted(state) {
      state.items = state.items.filter((entry) => !entry.done);
    },
  },
  selectors: {
    allItems: (state) => state.items,
    openCount: (state) => state.items.filter((item) => !item.done).length,
    byId: (state, id: string) => state.items.find((item) => item.id === id),
  },
});
```

Key behaviors:

- Action types are namespaced automatically as `<name>/<reducerKey>` (for example `'todos/add'` and
  `'todos/clearCompleted'`).
- `name` must be a non-empty, non-whitespace string; `createSlice` throws an error otherwise.
- Reducers run inside Immer: mutate `state` directly or return a replacement state value (never both).
- `todoSlice.selectors` exposes the raw selector functions for unit testing or composition.

## Instantiate state and use bound selectors

`createState(slice)` creates an independent `FlowSubject`, binds every action creator on `dispatch`,
attaches any slice `flows`, and binds every slice selector to `subject.select(...)`.

```typescript
const todos = createState(todoSlice);

// Zero-arg selectors return Observable<R> directly when invoked
const openCountSub = todos.selectors.openCount().subscribe((count) => {
  console.log('Open items:', count);
});

// Parameterized selectors take the extra arguments after `state`
const itemSub = todos.selectors.byId('item-1').subscribe((item) => {
  console.log('Item 1:', item?.title);
});

todos.dispatch.add('Ship createSlice docs');
todos.dispatch.setFilter('open');

// Synchronous snapshot is always available on subject.value
console.log(todos.subject.value.items.length);

openCountSub.unsubscribe();
itemSub.unsubscribe();
todos.subject.complete();
```

Each bound selector pipes through `distinctUntilChanged`, so subscribers only receive emissions when
the selected result changes by reference equality. Calling `createState(todoSlice)` twice creates two
completely isolated state containers.

## Handle external actions with `extraReducers`

Use `extraReducers` when a slice needs to react to actions defined outside its own `reducers` map,
such as shared reset actions, cross-slice events, or `createAsyncAction` families.

```typescript
import { createAction, createSlice, type PayloadAction } from '@equinor/fusion-observable';

const sessionReset = createAction('session/reset');

const draftSlice = createSlice({
  name: 'draft',
  initialState: { text: '' },
  reducers: {
    setText(state, action: PayloadAction<string>) {
      state.text = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(sessionReset, () => ({ text: '' }));
  },
});
```

## Orchestrate async workflows with `flows`

Define `flows(builder, actions)` on the slice to co-locate reactive side effects with the actions
they handle. The builder is evaluated lazily when `createState(slice)` runs and provides three
chainable registration methods:

| Method | Input | Purpose |
|---|---|---|
| `builder.on(actionCreator, flow)` | Narrowed `Observable<MatchedAction>` and `Observable<TState>` | RxJS pipelines (`switchMap`, `debounceTime`, `withLatestFrom`) that emit follow-up actions. |
| `builder.effect(actionCreator, effect)` | Narrowed `MatchedAction` and current `TState` snapshot | Imperative or `async` side effects (logging, analytics, single-shot calls) that optionally return a follow-up action. |
| `builder.addFlow(flow)` | Full `Observable<SliceActionUnion>` and `Observable<TState>` | Escape hatch for flows matching multiple actions, matchers, or external streams. |

```typescript
import {
  createSlice,
  createState,
  type PayloadAction,
} from '@equinor/fusion-observable';
import { catchError, debounceTime, from, map, of, switchMap, withLatestFrom } from 'rxjs';

interface SearchState {
  query: string;
  results: string[];
  loading: boolean;
  error: string | null;
}

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    results: [],
    loading: false,
    error: null,
  } as SearchState,
  reducers: {
    search(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.loading = true;
      state.error = null;
    },
    loaded(state, action: PayloadAction<string[]>) {
      state.results = action.payload;
      state.loading = false;
    },
    failed(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
  },
  flows(builder, actions) {
    builder
      .on(actions.search, (action$, state$) =>
        action$.pipe(
          debounceTime(250),
          withLatestFrom(state$),
          switchMap(([action]) =>
            from(fetchSearchResults(action.payload)).pipe(
              map((items) => actions.loaded(items)),
              catchError((err: unknown) =>
                of(actions.failed(err instanceof Error ? err.message : 'Search failed')),
              ),
            ),
          ),
        ),
      )
      .effect(actions.failed, (action, state) => {
        console.warn(`Search "${state.query}" failed:`, action.payload);
      });
  },
});

const search = createState(searchSlice);
search.dispatch.search('fusion');
```

> [!IMPORTANT]
> Always handle errors inside inner streams (`catchError` inside `switchMap` / `mergeMap`) so a
> failed request does not terminate the outer flow subscription. Also ensure flows emit a different
> follow-up action rather than re-emitting the same triggering action, which would loop indefinitely.

## Lifecycle, teardown, and error rollback

Subscriptions created from `slice.flows` are managed automatically by `createState(slice)`:

- Calling `subject.complete()` or `subject.unsubscribe()` unsubscribes every flow and effect attached
  by `createState(slice)`.
- If a flow factory throws synchronously during `createState(slice)`, any subscriptions already
  attached for that slice are unsubscribed before the error is rethrown, preventing leaked listeners.
- Always call `subject.complete()` when disposing a feature provider or finishing a test that uses
  long-lived flows.

## Choosing between `createSlice` and lower-level APIs

| Need | Recommended API |
|---|---|
| Feature state with actions, reducer, selectors, and flows in one module | `createSlice` + `createState(slice)` |
| Shared cross-feature actions or `::request` / `::success` / `::failure` families | `createAction` / `createAsyncAction` (wire into `extraReducers` or `createReducer`) |
| Minimal one-off subject or custom `FlowSubject` subclass | `createReducer` + `new FlowSubject(reducer)` |

See also:

- [Actions, reducers, and `FlowSubject`](actions-reducers-and-subjects.md)
- [React integration](react-integration.md)
- [Complete API reference](api-reference.md)
