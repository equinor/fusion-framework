# Actions, reducers, and `FlowSubject`

When you build reusable action families, compose custom subjects, or work with streams outside a
slice, `@equinor/fusion-observable` exposes the underlying building blocks directly: `createAction`,
`createAsyncAction`, `createReducer`, `FlowSubject`, action-stream operators, and `toObservable`.

## Create typed actions

`createAction` creates a type-safe action creator with `.type` and `.match(action)` type-guard
helpers attached.

```typescript
import { createAction } from '@equinor/fusion-observable';

// Action without payload
const reset = createAction('counter/reset');
reset(); // { type: 'counter/reset', payload: undefined }

// Action with typed payload
const incrementBy = createAction<number>('counter/incrementBy');
incrementBy(5); // { type: 'counter/incrementBy', payload: 5 }

// Action with a prepare callback for payload + meta
const logMessage = createAction('log/message', (text: string, level: 'info' | 'warn') => ({
  payload: text,
  meta: { level, timestamp: Date.now() },
}));
logMessage('Started', 'info');
```

### Async action families

`createAsyncAction` generates a request action creator (`<type>::request`) with `.success`
(`<type>::success`) and optional `.failure` (`<type>::failure`) creators attached. Pair it with the
async type guards from `@equinor/fusion-observable/actions` to match any async action lifecycle
event.

```typescript
import {
  createAsyncAction,
  getBaseType,
  isFailureAction,
  isRequestAction,
  isSuccessAction,
} from '@equinor/fusion-observable/actions';

interface User {
  id: string;
  name: string;
}

const fetchUser = createAsyncAction(
  'user/fetch',
  (id: string) => ({ payload: { id } }),
  (user: User) => ({ payload: user }),
  (error: Error) => ({ payload: error }),
);

const req = fetchUser('42'); // type: 'user/fetch::request'
const ok = fetchUser.success({ id: '42', name: 'Ada' }); // type: 'user/fetch::success'
const fail = fetchUser.failure(new Error('Not found')); // type: 'user/fetch::failure'

isRequestAction(req); // true
isSuccessAction(ok); // true
isFailureAction(fail); // true
getBaseType(ok.type); // 'user/fetch'
```

## Build Immer reducers with `createReducer`

`createReducer` wraps Immer so case handlers can mutate `draft` state directly or return a new state
object. It supports `addCase`, `addMatcher`, and `addDefaultCase` on `ActionReducerMapBuilder`.

```typescript
import { createReducer, enableMapSet } from '@equinor/fusion-observable';
import { isFailureAction, isRequestAction } from '@equinor/fusion-observable/actions';

// Call once before storing Map or Set instances in Immer-managed state
enableMapSet();

interface UserState {
  status: 'idle' | 'loading' | 'error';
  users: Map<string, User>;
  error: string | null;
}

const userReducer = createReducer<UserState>(
  { status: 'idle', users: new Map(), error: null },
  (builder) => {
    builder
      .addCase(fetchUser.success, (state, action) => {
        state.status = 'idle';
        state.users.set(action.payload.id, action.payload);
      })
      .addMatcher(isRequestAction, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addMatcher(isFailureAction, (state, action) => {
        state.status = 'error';
        state.error = action.payload instanceof Error ? action.payload.message : 'Request failed';
      });
  },
);
```

> [!NOTE]
> `createReducer` attaches `.getInitialState()` to the returned reducer, so `new FlowSubject(userReducer)`
> does not need the initial state passed a second time.

## Work directly with `FlowSubject`

`FlowSubject` extends RxJS `Observable<S>`: it holds the current state in a `BehaviorSubject`
(readable synchronously via `subject.value`), processes dispatched actions (`subject.next(action)`)
through its reducer, and emits only when the reduced state changes (`distinctUntilChanged`).

```typescript
import { FlowSubject } from '@equinor/fusion-observable';
import { switchMapAction } from '@equinor/fusion-observable/operators';
import { catchError, from, map, of } from 'rxjs';

const userSubject = new FlowSubject(userReducer);

// Subscribe to a derived slice of state
const statusSub = userSubject
  .select((state) => state.status)
  .subscribe((status) => console.log('Status:', status));

// Attach an RxJS flow that reacts to actions and emits follow-up actions
const flowSub = userSubject.addFlow((action$) =>
  action$.pipe(
    switchMapAction(fetchUser.type, (action) =>
      from(loadUser(action.payload.id)).pipe(
        map((user) => fetchUser.success(user)),
        catchError((err: unknown) =>
          of(fetchUser.failure(err instanceof Error ? err : new Error(String(err)))),
        ),
      ),
    ),
  ),
);

// Attach a side effect for a specific action type
const effectSub = userSubject.addEffect(fetchUser.success.type, (action, state) => {
  console.log(`Loaded ${action.payload.name}; total cached: ${state.users.size}`);
});

userSubject.next(fetchUser('42'));

// Reset back to initial state when needed
userSubject.reset();

// Clean up manually attached subscriptions and complete the subject
statusSub.unsubscribe();
flowSub.unsubscribe();
effectSub.unsubscribe();
userSubject.complete();
```

### Difference between `addFlow` and `addEffect`

- **`addFlow(flow)`** receives `(action$, state$)` and returns an `Observable<A>` of new actions. Use
  it for stream operators like `debounceTime`, `switchMap`, `exhaustMap`, or `mergeMap`.
- **`addEffect(typeOrFn, fn?)`** runs a callback `(action, state)` per matching action (sync or
  `async`) and dispatches any truthy returned action on `asyncScheduler`. Uncaught errors inside an
  effect are logged with `console.warn` instead of terminating the subscription.

## Bind dispatchers with `actionMapper` or `createState(actions, reducer)`

If you already have a `FlowSubject` and an object of action creators, `actionMapper` turns them into
callable dispatch methods. For a combined setup without `createSlice`, `createState(actions, reducer)`
creates the `FlowSubject` and bound `dispatch` map together.

```typescript
import { createAction, createState } from '@equinor/fusion-observable';

const actions = {
  setName: createAction<string>('profile/setName'),
  clear: createAction('profile/clear'),
};

const { subject, dispatch } = createState(actions, {
  initial: { name: '' },
  builder: (builder, actionCreators) => {
    builder
      .addCase(actionCreators.setName, (state, action) => {
        state.name = action.payload;
      })
      .addCase(actionCreators.clear, (state) => {
        state.name = '';
      });
  },
});

dispatch.setName('Ada');
console.log(subject.value.name); // 'Ada'
```

## Action-stream and property operators

Import RxJS operators from `@equinor/fusion-observable/operators` to keep pipelines concise and
type-narrowed:

```typescript
import {
  filterAction,
  mapAction,
  mapProp,
  switchMapAction,
} from '@equinor/fusion-observable/operators';

// Filter to one or more action types (narrows the action union)
const requests$ = userSubject.action$.pipe(filterAction(fetchUser.type));

// Filter to one action type and project its payload
const loadedNames$ = userSubject.action$.pipe(
  mapAction(fetchUser.success.type, (action) => action.payload.name),
);

// Filter to one action type and switch to an inner observable or promise
const fetchedUsers$ = userSubject.action$.pipe(
  switchMapAction(fetchUser.type, (action) => loadUser(action.payload.id)),
);

// Select a nested property by dot-separated path
const status$ = userSubject.pipe(mapProp('status'));
```

## Normalize inputs with `toObservable` and `isObservableInput`

When an API accepts a plain value, a factory function, a Promise, an iterable, or an RxJS
`Observable`, normalize it to a single `Observable<T>` with `toObservable`:

```typescript
import { isObservableInput, toObservable } from '@equinor/fusion-observable';

function observeConfig<T>(input: T | Promise<T> | (() => T)) {
  return toObservable(input);
}

observeConfig({ retries: 3 }).subscribe(console.log);
observeConfig(Promise.resolve({ retries: 5 })).subscribe(console.log);
observeConfig(() => ({ retries: 1 })).subscribe(console.log);

isObservableInput(Promise.resolve(1)); // true
isObservableInput(42); // false
```

See also:

- [Slices, selectors, and typed flows](slices-and-flows.md)
- [React integration](react-integration.md)
- [Complete API reference](api-reference.md)
