# @equinor/fusion-observable

Reactive state management utilities built on RxJS and Immer for Fusion Framework applications. Provides an action-driven, observable state container (`FlowSubject`), action creators, reducer builders, RxJS operators, and React hooks for subscribing to observable state.

Use `@equinor/fusion-observable` when application state is naturally event-driven and needs to
compose with RxJS. For simple local component state, use React's built-in hooks; for server-state
caching and request lifecycle management, use `@equinor/fusion-query`.

```mermaid
flowchart LR
    A["Action creator"] --> B["FlowSubject dispatch"]
    B --> C["Reducer and Immer draft"]
    C --> D["New state emission"]
    D --> E["Observable subscribers"]
    E --> F["React hooks or RxJS operators"]
    G["Effect or Flow"] --> B
```

## Features

- **FlowSubject** — an observable state container that processes actions through a reducer, similar to Redux but fully reactive with RxJS.
- **createReducer** — builds immutable reducers with Immer-powered draft mutations and a builder-pattern API (`addCase`, `addMatcher`, `addDefaultCase`).
- **createAction / createAsyncAction** — type-safe action creator factories with optional payload preparation, including async request/success/failure patterns.
- **createSlice** — defines a pure, reusable state blueprint with auto-generated namespaced actions, an Immer reducer, `extraReducers`, `selectors`, and a typed `flows` builder (`.on`, `.effect`, `.addFlow`).
- **createState** — convenience factory that wires a `FlowSubject`, action definitions, and dispatch functions in one call, or instantiates a `createSlice` blueprint with bound observable selectors and teardown-managed flows.
- **RxJS operators** — `filterAction`, `mapAction`, `switchMapAction`, `mapProp` for concise action-stream transformations.
- **React hooks** — `useObservable`, `useObservableState`, `useObservableSelector`, `useObservableEffect`, `useObservableFlow`, `useDebounce`, and more.
- **Utility functions** — `isObservableInput` and `toObservable` for normalising diverse input types into RxJS observables.

## Installation

```sh
pnpm add @equinor/fusion-observable
```

## Usage

### Creating a state container

```ts
import { createAction, createReducer, FlowSubject } from '@equinor/fusion-observable';

// Define actions
const increment = createAction<number>('increment');
const decrement = createAction<number>('decrement');

// Build a reducer with Immer support
const reducer = createReducer({ count: 0 }, (builder) =>
  builder
    .addCase(increment, (state, action) => { state.count += action.payload; })
    .addCase(decrement, (state, action) => { state.count -= action.payload; }),
);

// Create the observable state container
const counter = new FlowSubject(reducer);
counter.subscribe((state) => console.log('Count:', state.count));
counter.next(increment(1)); // Count: 1
counter.next(increment(5)); // Count: 6
```

### Using `createSlice` and `createState(slice)`

```ts
import { createSlice, createState, type PayloadAction } from '@equinor/fusion-observable';
import { of, switchMap } from 'rxjs';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { count: 0, lastLoaded: '' },
  reducers: {
    increment(state) {
      state.count += 1;
    },
    add(state, action: PayloadAction<number>) {
      state.count += action.payload;
    },
    load(state, _action: PayloadAction<string>) {
      state.lastLoaded = '';
    },
    loaded(state, action: PayloadAction<string>) {
      state.lastLoaded = action.payload;
    },
  },
  selectors: {
    count: (state) => state.count,
    isAbove: (state, threshold: number) => state.count > threshold,
  },
  flows(builder, actions) {
    builder
      .on(actions.load, (action$) =>
        action$.pipe(switchMap((action) => of(actions.loaded(action.payload.toUpperCase())))),
      )
      .effect(actions.loaded, (action) => {
        console.log('Loaded:', action.payload);
      });
  },
});

const { subject, dispatch, selectors } = createState(counterSlice);
selectors.count().subscribe(console.log);
dispatch.add(5);
dispatch.load('hello');
subject.complete(); // automatically tears down attached slice flows and effects
```

### Using `createState` for quick setup

```ts
import { createState, createAction } from '@equinor/fusion-observable';

const actions = {
  setName: createAction<string>('setName'),
};

const { subject, dispatch } = createState(actions, {
  initial: { name: '' },
  builder: (builder, actions) => {
    builder.addCase(actions.setName, (state, action) => {
      state.name = action.payload;
    });
  },
});

dispatch.setName('Alice');
console.log(subject.value); // { name: 'Alice' }
```

### Async actions

```ts
import { createAsyncAction, isSuccessAction, isFailureAction } from '@equinor/fusion-observable';

const fetchUser = createAsyncAction(
  'fetchUser',
  (id: string) => ({ payload: { id } }),
  (user: User) => ({ payload: user }),
  (error: Error) => ({ payload: error }),
);

// fetchUser('123')           → { type: 'fetchUser::request', payload: { id: '123' } }
// fetchUser.success(user)    → { type: 'fetchUser::success', payload: user }
// fetchUser.failure(error)   → { type: 'fetchUser::failure', payload: error }
```

### Normalising inputs with `toObservable`

```ts
import { toObservable } from '@equinor/fusion-observable';

// Works with values, promises, functions, iterables, and observables
toObservable(42).subscribe(console.log);                        // 42
toObservable(Promise.resolve('hello')).subscribe(console.log);  // 'hello'
toObservable(() => 'computed').subscribe(console.log);           // 'computed'
```

### React hooks

```tsx
import { useObservable, useObservableState } from '@equinor/fusion-observable/react';

function Counter() {
  const subject = useObservable(reducer, { count: 0 });
  const { value } = useObservableState(subject);

  return (
    <div>
      <p>Count: {value.count}</p>
      <button onClick={() => subject.next(increment(1))}>+1</button>
    </div>
  );
}
```

### RxJS operators

```ts
import { filterAction, mapAction, switchMapAction } from '@equinor/fusion-observable/operators';

// Filter to specific actions
action$.pipe(filterAction('increment')).subscribe(handleIncrement);

// Filter + map in one step
action$.pipe(mapAction('fetchSuccess', (a) => a.payload.data)).subscribe(setData);

// Filter + switchMap for async flows
action$.pipe(switchMapAction('search', (a) => fetchResults(a.payload))).subscribe(setResults);
```

> [!TIP]
> **For newcomers:** Use `createState()` when you want action definitions, reducer wiring, and
> bound dispatch methods from one call.

## API Reference

| Import path | Key exports |
|---|---|
| `@equinor/fusion-observable` | `FlowSubject`, `ReactiveObservable` (deprecated alias), `createSlice`, `createState`, `createReducer`, `createAction`, `createAsyncAction`, `actionMapper`, `ActionError`, `isObservableInput`, `toObservable`, `castDraft`, and `enableMapSet`. |
| `@equinor/fusion-observable/actions` | `ActionError`, action and payload types, `createAction`, `createAsyncAction`, `actionMapper`, `getBaseType`, and request/success/failure/complete predicates. |
| `@equinor/fusion-observable/operators` | `filterAction`, `mapAction`, `switchMapAction`, and `mapProp`. |
| `@equinor/fusion-observable/react` | `useObservable`, state/selector/effect/input/ref/subscription hooks, `useObservableFlow`, `useObservableEpic`, and `useDebounce`. |

The root `types/index.ts` re-exports action, flow, observable, and reducer types. See the
[complete public API reference](docs/api-reference.md) for all named exports and their owning
subpaths.

> [!NOTE]
> **For experts:** `FlowSubject` separates the action stream from its state stream. `addEffect()`
> handles side effects for selected actions; `addFlow()` lets an RxJS pipeline emit new actions.

## FAQ

### When should I use `FlowSubject` instead of `useState`?

Use `FlowSubject` when multiple consumers need the same action-driven state stream or when state
updates should compose with RxJS. For state local to one component, `useState` is simpler.

### How do I add asynchronous behavior?

Use `addFlow()` to transform action streams with RxJS and emit follow-up actions. For an async
request/success/failure action family, use `createAsyncAction()`.

### How do I subscribe to one part of the state?

Use `FlowSubject.select(selector)` or the React `useObservableSelector()` hook. Both emit selected
values rather than requiring consumers to process the full state.

### Is `ReactiveObservable` still the recommended name?

No. It is a deprecated alias for `FlowSubject`; use `FlowSubject` in new code.

## Further reading

- [Slices, selectors, and typed flows](docs/slices-and-flows.md)
- [Actions, reducers, and `FlowSubject`](docs/actions-reducers-and-subjects.md)
- [React integration](docs/react-integration.md)
- [Complete subpath and export reference](docs/api-reference.md)
- [Reactive query and cache lifecycle](../query/README.md)
