# `@equinor/fusion-observable` API reference

This guide maps the package's published entry points to the symbols exported from each one. The
exports are grouped by their implementation purpose; import from the entry point shown in the
first column.

## Entry points

| Import path | Source entry point | Use |
|---|---|---|
| `@equinor/fusion-observable` | `src/index.ts` | State subjects, reducers, action creators, and shared types. |
| `@equinor/fusion-observable/actions` | `src/actions/index.ts` | Action creators, predicates, action errors, and action types without the state helpers. |
| `@equinor/fusion-observable/operators` | `src/operators/index.ts` | RxJS operators for filtering and transforming action streams. |
| `@equinor/fusion-observable/react` | `src/react/index.ts` | React hooks for observable state and subscriptions. |

## Root exports

### State, reducer, and action values

| Export | Purpose |
|---|---|
| `FlowSubject` | RxJS `Observable` with synchronous `value`, action dispatch, `select`, effects, flows, reset, and completion. |
| `ReactiveObservable` | Deprecated alias for `FlowSubject`; use `FlowSubject` in new code. |
| `createReducer` | Build an Immer-backed reducer with the case-reducer builder. |
| `ActionReducerMapBuilder` | Builder class used by `createReducer`. |
| `createSlice` | Define a pure, reusable state blueprint with namespaced actions, Immer reducer, `extraReducers`, `selectors`, and typed `flows` (`.on`, `.effect`, `.addFlow`). |
| `createState` | Combine action definitions, a reducer, `FlowSubject`, and bound `dispatch` methods, or instantiate a `Slice` with bound observable `selectors` and teardown-managed flows. |
| `createAction` | Create a typed action creator. |
| `createAsyncAction` | Create request, success, and failure action creators. |
| `actionMapper` | Bind action creators to a subject as dispatch functions. |
| `getBaseType` | Remove the async-action suffix from an action type. |
| `ActionError` | Error type that associates an action with its cause. |
| `isRequestAction`, `isCompleteAction`, `isFailureAction`, `isSuccessAction` | Type guards for async-action suffixes. |
| `isObservableInput` | Check whether a value is an RxJS `ObservableInput`. |
| `toObservable` | Convert supported values, functions, promises, iterables, and observables to an observable. |
| `castDraft`, `enableMapSet` | Immer exports used with draft state, including `Map` and `Set` support. |

> [!WARNING]
> `ReactiveObservable` is deprecated; use `FlowSubject` when introducing new observable state.

### Root types

`src/index.ts` re-exports `src/types/index.ts`, which in turn re-exports the following groups:

| Group | Exported names |
|---|---|
| Actions | `TypeConstant`, `Action`, `AnyAction`, `ActionCreator`, `AsyncActionCreator`, `AsyncActionTypes`, `ActionInstance`, `ActionInstanceMap`, `ActionTypes`, `PayloadAction`, `ActionType`, `ActionBaseType`, `ActionPayloadType`, `ExtractAction`, `ActionWithSuffix`, `ActionDefinitions`. |
| Flows | `Flow`, `Effect`, and deprecated `Epic` (alias of `Flow`). |
| Observables | `Observable`, `ObservableInput`, `ObservableType`, `StatefulObservable`. |
| Reducers | `Reducer`, `ReducerState`, `ReducerAction`, `ReducerWithInitialState`. |
| Type helpers | `NestedKeys`, `NestedPropType`. |
| Directly re-exported from the root | `ActionCalls`, `DynamicInputValue`, `FlowState`, `SliceFlowState`, `CaseReducer`, `TypedActionCreator`, `Slice`, `CreateSliceOptions`, `SliceFlowBuilder`, `SliceFlowEntry`, `SliceEffect`, `SliceActions`, `SliceActionUnion`, `SliceCaseReducers`, `SliceCaseReducerMap`, `CaseReducerWithPrepare`, `ValidateSliceCaseReducers`, `SliceSelector`, `SliceSelectors`, and `BoundSliceSelectors`. |

## `actions` subpath

```typescript
import { createAction, createAsyncAction, isSuccessAction } from '@equinor/fusion-observable/actions';
```

The action entry point exports:

- `ActionError`.
- Action types: `TypeConstant`, `Action`, `AnyAction`, `ActionCreator`, `AsyncActionCreator`,
  `AsyncActionTypes`, `ActionInstance`, `ActionInstanceMap`, `ActionTypes`, `PayloadAction`,
  `ActionType`, `ActionBaseType`, `ActionPayloadType`, `ExtractAction`, `ActionWithSuffix`, and
  `ActionDefinitions`.
- `actionMapper` and `ActionCalls`.
- `createAction`, `ActionCreatorWithNonInferrablePayload`, `ActionCreatorWithoutPayload`,
  `ActionCreatorWithPayload`, `ActionCreatorWithOptionalPayload`,
  `ActionCreatorWithPreparedPayload`, and `PayloadActionCreator`.
- `createAsyncAction`, `isRequestAction`, `isCompleteAction`, `isFailureAction`, and
  `isSuccessAction`.
- `getBaseType`.

## `operators` subpath

```typescript
import { filterAction, mapAction, switchMapAction, mapProp } from '@equinor/fusion-observable/operators';
```

| Export | Behavior |
|---|---|
| `filterAction(...types)` | Filter an action stream to the specified action types and narrow the result type. |
| `mapAction(type, project)` | Filter to one action type, then map its payload or other properties. |
| `switchMapAction(type, project)` | Filter to one action type, then switch to an inner `ObservableInput`. |
| `mapProp(path)` | Select a nested property using a dot-separated path. |

## `react` subpath

```typescript
import { useObservable, useObservableState, useObservableSelector } from '@equinor/fusion-observable/react';
```

| Export | Purpose |
|---|---|
| `useObservable` | Create and memoize a `FlowSubject` for a reducer and initial state. |
| `useObservableEffect` | Attach an action effect to a subject for the hook lifecycle. |
| `useObservableInput` | Normalize an `ObservableInput` into an `Observable`. |
| `useObservableInputState` | Track state from an `ObservableInput`. |
| `useObservableFlow` | Attach an RxJS flow to a `FlowSubject`. |
| `useObservableEpic` | Alias of `useObservableFlow`. |
| `useObservableRef` | Keep a React ref synchronized with observable values. |
| `useObservableState` | Track an observable's value, error, and completion state; returns `ObservableStateReturnType`. |
| `useObservableSelector` | Select a value from a subject's state observable. |
| `useObservableSelectorState` | Track the current value of a selector observable. |
| `useObservableSubscription` | Manage an observable subscription in a React component. |
| `useObservableLayoutSubscription` | Subscribe using the layout-effect lifecycle. |
| `useDebounce` | Debounce a callback and expose its result through an observable. |
| `UseDebounceOptions` | Options type for `useDebounce`. |

## Choosing an entry point

- Import from the root for state containers and reducers.
- Import `/actions` when a module only needs action types and creators.
- Import `/operators` when transforming an action observable.
- Import `/react` only in React code; keeping those imports at the subpath makes the dependency
  boundary explicit.

See the [package README](../README.md) for quick-start examples, or explore the usage guides:

- [Slices, selectors, and typed flows](slices-and-flows.md)
- [Actions, reducers, and `FlowSubject`](actions-reducers-and-subjects.md)
- [React integration](react-integration.md)
