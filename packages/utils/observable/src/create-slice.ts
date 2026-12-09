import type { Draft } from 'immer';
import type { Observable } from 'rxjs';

import {
  createAction,
  type _ActionCreatorWithPreparedPayload,
  type ActionCreatorWithoutPayload,
  type PayloadActionCreator,
  type PrepareAction,
} from './actions/create-action.js';
import type {
  Action,
  ActionCreator,
  ActionDefinitions,
  AnyAction,
  PayloadAction,
} from './actions/types.js';
import {
  createReducer,
  type ActionReducerMapBuilder,
  type CaseReducer,
  type TypedActionCreator,
} from './create-reducer.js';
import { filterAction } from './operators/filter-action.js';
import type { ReducerWithInitialState } from './types/reducers.js';
import type { NotFunction } from './types/ts-helpers.js';

/**
 * A case reducer paired with a `prepare` callback that builds the action's
 * `payload` (and optional `meta` / `error`) from custom arguments.
 *
 * @template TState - The slice state type.
 * @template TAction - The prepared payload action type.
 */
export interface CaseReducerWithPrepare<
  TState,
  // biome-ignore lint/suspicious/noExplicitAny: allows prepared actions with arbitrary payload, meta, and error types
  TAction extends PayloadAction<any, string, any, any>,
> {
  /** The Immer case reducer handling the prepared action. */
  reducer: CaseReducer<TState, TAction>;
  /** Custom action-argument mapper returning `{ payload, meta?, error? }`. */
  prepare: PrepareAction<TAction['payload']>;
}

/**
 * Map of named case reducers accepted by {@link createSlice}.
 *
 * Each entry may be a plain `(state, action) => ...` case reducer or a
 * `{ reducer, prepare }` object.
 *
 * @template TState - The slice state type.
 */
export type SliceCaseReducers<TState> = {
  [
    K: string
  ]: // biome-ignore lint/suspicious/noExplicitAny: contravariant action parameter requires `any` so heterogeneous payload reducers satisfy the constraint
    | CaseReducer<TState, PayloadAction<any>>
    // biome-ignore lint/suspicious/noExplicitAny: allows prepared reducers with arbitrary payload, meta, and error shapes
    | CaseReducerWithPrepare<TState, PayloadAction<any, string, any, any>>;
};

/**
 * Validates that every `{ reducer, prepare }` entry in `reducers` produces an
 * action shape compatible with its paired `reducer` parameter.
 *
 * @template TState - The slice state type.
 * @template TReducers - The case reducers map.
 */
export type ValidateSliceCaseReducers<
  TState,
  TReducers extends SliceCaseReducers<TState>,
> = TReducers & {
  [K in keyof TReducers]: TReducers[K] extends {
    // biome-ignore lint/suspicious/noExplicitAny: method signature extracts the declared action type from a prepared reducer
    reducer(state: Draft<TState>, action?: infer TAction): any;
  }
    ? {
        prepare(...args: never[]): Omit<TAction, 'type'>;
      }
    : // biome-ignore lint/complexity/noBannedTypes: empty intersection leaves plain case reducers unconstrained
      {};
};

/**
 * Derives the action creator type for a plain case reducer function.
 */
type ActionCreatorForCaseReducer<TReducer, TType extends string> = TReducer extends (
  state: never,
  action: infer TAction,
) => unknown
  ? TAction extends { payload: infer TPayload }
    ? PayloadActionCreator<TPayload, TType>
    : ActionCreatorWithoutPayload<TType>
  : ActionCreatorWithoutPayload<TType>;

/**
 * Derives the action creator type for a `{ reducer, prepare }` entry.
 */
type ActionCreatorForCaseReducerWithPrepare<
  // biome-ignore lint/suspicious/noExplicitAny: accepts any PrepareAction to extract parameters and return shape
  TReducer extends { prepare: PrepareAction<any> },
  TType extends string,
> = _ActionCreatorWithPreparedPayload<TReducer['prepare'], TType>;

/**
 * Record of auto-generated action creators derived from a slice's `reducers` map,
 * with action types namespaced as `${TName}/${key}`.
 *
 * @template TReducers - The slice's case reducers map.
 * @template TName - The slice name prefix.
 */
export type SliceActions<
  // biome-ignore lint/suspicious/noExplicitAny: constraint accepts case reducers for any state type
  TReducers extends SliceCaseReducers<any>,
  TName extends string = string,
> = {
  [K in keyof TReducers]: TReducers[K] extends {
    // biome-ignore lint/suspicious/noExplicitAny: detects prepared reducer entries regardless of payload type
    prepare: PrepareAction<any>;
  }
    ? ActionCreatorForCaseReducerWithPrepare<TReducers[K], `${TName}/${K & string}`>
    : ActionCreatorForCaseReducer<TReducers[K], `${TName}/${K & string}`>;
};

/**
 * Unwrapped case reducer functions keyed by their short reducer names.
 *
 * @template TState - The slice state type.
 * @template TReducers - The slice's case reducers map.
 */
export type SliceCaseReducerMap<TState, TReducers extends SliceCaseReducers<TState>> = {
  [K in keyof TReducers]: TReducers[K] extends { reducer: infer TReducer }
    ? TReducer
    : TReducers[K];
};

/**
 * Union of all actions produced by a slice's generated action creators,
 * falling back to {@link AnyAction} when the slice defines no reducers.
 *
 * @template TActions - The slice's generated action creators map.
 */
export type SliceActionUnion<TActions extends ActionDefinitions> = [keyof TActions] extends [never]
  ? AnyAction
  : {
      [K in keyof TActions]: ReturnType<TActions[K]>;
    }[keyof TActions];

/**
 * A pure selector function deriving a value from slice state and optional arguments.
 *
 * @template TState - The slice state type.
 */
export type SliceSelector<TState> = (
  state: TState,
  // biome-ignore lint/suspicious/noExplicitAny: allows heterogeneous extra arguments across selectors
  ...args: any[]
) => unknown;

/**
 * Record of named selector functions operating on slice state.
 *
 * @template TState - The slice state type.
 */
export type SliceSelectors<TState> = Record<string, SliceSelector<TState>>;

/**
 * Maps pure slice selectors to bound selector factories that call
 * `subject.select(...)` and return distinct `Observable` streams.
 *
 * @template TState - The slice state type.
 * @template TSelectors - The slice's selector map.
 */
export type BoundSliceSelectors<TState, TSelectors extends SliceSelectors<TState>> = {
  [K in keyof TSelectors]: TSelectors[K] extends (
    state: TState,
    ...args: infer TArgs
  ) => infer TResult
    ? (...args: TArgs) => Observable<TResult>
    : never;
};

/**
 * An effect callback triggered by a specific slice action, receiving the
 * narrowed triggering action and current state, and optionally returning a
 * follow-up slice action synchronously or via a promise.
 *
 * @template TInputAction - The triggering action type.
 * @template TState - The slice state type.
 * @template TOutputAction - Allowed follow-up action type dispatched back to the subject.
 */
export type SliceEffect<
  TInputAction extends AnyAction,
  TState,
  TOutputAction extends AnyAction = AnyAction,
> = (
  action: TInputAction,
  state: TState,
  // biome-ignore lint/suspicious/noConfusingVoidType: preserves void-return assignability for sync and async imperative effects
) => PromiseLike<TOutputAction | undefined | void> | TOutputAction | undefined | void;

/**
 * A raw flow callback for {@link SliceFlowBuilder.addFlow} receiving the
 * unfiltered subject action stream (including external actions) and state
 * stream, returning an observable of follow-up slice actions.
 *
 * Narrow incoming actions (for example via `actionCreator.match(action)` or
 * `filterAction(...)`) before accessing payload properties.
 *
 * @template TState - The slice state type.
 * @template TOutputAction - Allowed follow-up action type dispatched back to the subject.
 */
export type SliceFlow<TState, TOutputAction extends Action = AnyAction> = (
  action$: Observable<TOutputAction | Action>,
  state$: Observable<TState>,
) => Observable<TOutputAction>;

/**
 * A pure flow or effect descriptor collected by {@link SliceFlowBuilder} and
 * attached when the slice is instantiated via {@link createState}.
 *
 * @template TState - The slice state type.
 * @template TAction - The slice action union.
 */
export type SliceFlowEntry<TState, TAction extends Action = AnyAction> =
  | {
      readonly kind: 'flow';
      readonly flow: SliceFlow<TState, TAction>;
    }
  | {
      readonly kind: 'effect';
      readonly actionType: string;
      readonly effect: SliceEffect<AnyAction, TState, TAction>;
    };

/**
 * Chainable builder passed to {@link CreateSliceOptions.flows} to declare
 * action-scoped RxJS flows, side effects, and raw action-stream flows without
 * creating subscriptions until {@link createState} runs.
 *
 * @template TState - The slice state type.
 * @template TAction - The slice action union.
 */
export interface SliceFlowBuilder<TState, TAction extends Action = AnyAction> {
  /**
   * Registers an action-scoped RxJS flow that automatically filters `action$`
   * by `actionCreator.type` and narrows `action$` to that creator's return type.
   *
   * @template TActionCreator - The triggering action creator type.
   * @param actionCreator - Action creator whose `.type` filters the stream.
   * @param handler - Flow callback receiving narrowed `action$` and `state$`.
   * @returns The builder for chaining.
   */
  on<TActionCreator extends TypedActionCreator<string>>(
    actionCreator: TActionCreator,
    handler: (
      action$: Observable<ReturnType<TActionCreator>>,
      state$: Observable<TState>,
    ) => Observable<TAction>,
  ): SliceFlowBuilder<TState, TAction>;

  /**
   * Registers a side effect for actions matching `actionCreator.type`,
   * delegating to `FlowSubject.addEffect` when instantiated.
   *
   * @template TActionCreator - The triggering action creator type.
   * @param actionCreator - Action creator whose `.type` triggers the effect.
   * @param effect - Sync or async callback receiving the narrowed action and current state.
   * @returns The builder for chaining.
   */
  effect<TActionCreator extends TypedActionCreator<string>>(
    actionCreator: TActionCreator,
    effect: SliceEffect<ReturnType<TActionCreator>, TState, TAction>,
  ): SliceFlowBuilder<TState, TAction>;

  /**
   * Registers a raw RxJS flow receiving the unfiltered `action$` stream
   * (including external actions) and `state$`, attached to the subject when
   * instantiated.
   *
   * @param flow - Raw flow function over the unfiltered action stream returning slice actions.
   * @returns The builder for chaining.
   */
  addFlow(flow: SliceFlow<TState, TAction>): SliceFlowBuilder<TState, TAction>;
}

/**
 * Configuration options accepted by {@link createSlice}.
 *
 * @template TState - The slice state type (non-function).
 * @template TReducers - The case reducers record.
 * @template TName - The literal slice name used to namespace action types.
 * @template TSelectors - Optional record of pure state selectors.
 */
export interface CreateSliceOptions<
  TState extends NotFunction = unknown,
  TReducers extends SliceCaseReducers<TState> = SliceCaseReducers<TState>,
  TName extends string = string,
  TSelectors extends SliceSelectors<TState> = Record<never, never>,
> {
  /** Slice name used to prefix generated action types (`${name}/${key}`). */
  name: TName;
  /** Initial state value or lazy factory invoked to produce initial state. */
  initialState: TState | (() => TState);
  /** Map of case reducers (plain functions or `{ reducer, prepare }` objects). */
  reducers: ValidateSliceCaseReducers<NoInfer<TState>, TReducers>;
  /** Optional builder callback for handling external actions, matchers, and default cases. */
  extraReducers?: (builder: ActionReducerMapBuilder<NoInfer<TState>>) => void;
  /** Optional record of pure selectors derived from slice state. */
  selectors?: TSelectors & SliceSelectors<NoInfer<TState>>;
  /** Optional builder callback receiving typed slice `actions` to declare RxJS flows and effects. */
  flows?: (
    builder: SliceFlowBuilder<NoInfer<TState>, SliceActionUnion<SliceActions<TReducers, TName>>>,
    actions: SliceActions<TReducers, TName>,
  ) => void;
}

/**
 * Pure, reusable state blueprint returned by {@link createSlice}.
 *
 * Holds the Immer-backed reducer, auto-generated namespaced actions, raw case
 * reducers, selectors, and flow/effect descriptors without instantiating a
 * {@link FlowSubject} or opening any RxJS subscriptions.
 *
 * @template TState - The slice state type.
 * @template TReducers - The case reducers record.
 * @template TName - The literal slice name.
 * @template TSelectors - The pure selectors record.
 */
export interface Slice<
  TState extends NotFunction = unknown,
  TReducers extends SliceCaseReducers<TState> = SliceCaseReducers<TState>,
  TName extends string = string,
  TSelectors extends SliceSelectors<TState> = Record<never, never>,
> {
  /** The slice name. */
  readonly name: TName;
  /** The Immer-backed reducer with `getInitialState()`. */
  readonly reducer: ReducerWithInitialState<TState, AnyAction>;
  /** Auto-generated namespaced action creators (`${name}/${key}`). */
  readonly actions: SliceActions<TReducers, TName>;
  /** Individual case reducer functions keyed by reducer name. */
  readonly caseReducers: SliceCaseReducerMap<TState, TReducers>;
  /** Returns the frozen initial state (invoking a lazy initializer when supplied). */
  readonly getInitialState: () => TState;
  /** Pure selector functions defined on the slice. */
  readonly selectors: TSelectors;
  /** Declared flow and effect descriptors attached by {@link createState}. */
  readonly flows: ReadonlyArray<
    SliceFlowEntry<TState, SliceActionUnion<SliceActions<TReducers, TName>>>
  >;
}

/**
 * Type guard checking whether a reducer entry uses the `{ reducer, prepare }` form.
 *
 * @template TState - The slice state type.
 * @param entry - Case reducer function or `{ reducer, prepare }` object.
 * @returns `true` when `entry` is a prepared case reducer object.
 */
function isPreparedReducer<TState>(
  entry: SliceCaseReducers<TState>[string],
  // biome-ignore lint/suspicious/noExplicitAny: matches SliceCaseReducers prepared member shape
): entry is CaseReducerWithPrepare<TState, PayloadAction<any, string, any, any>> {
  return typeof entry === 'object' && entry !== null && 'reducer' in entry;
}

/**
 * Executes a slice's `flows` builder callback and returns a frozen list of
 * flow and effect descriptors without creating any RxJS subscriptions.
 *
 * @template TState - The slice state type.
 * @template TActions - The generated slice actions record.
 * @param flowsCallback - The optional `flows` callback from slice options.
 * @param actions - The generated action creators passed to the builder callback.
 * @returns A frozen array of flow and effect descriptors.
 */
function collectSliceFlows<TState, TActions extends ActionDefinitions>(
  flowsCallback:
    | ((builder: SliceFlowBuilder<TState, SliceActionUnion<TActions>>, actions: TActions) => void)
    | undefined,
  actions: TActions,
): ReadonlyArray<SliceFlowEntry<TState, SliceActionUnion<TActions>>> {
  const entries: SliceFlowEntry<TState, SliceActionUnion<TActions>>[] = [];

  // Skip builder setup when the slice declares no flows
  if (!flowsCallback) {
    return Object.freeze(entries);
  }

  const builder: SliceFlowBuilder<TState, SliceActionUnion<TActions>> = {
    on(actionCreator, handler) {
      entries.push({
        kind: 'flow',
        flow: (action$, state$) =>
          // Narrow the action stream to this action creator's type before invoking the handler
          handler(
            action$.pipe(filterAction(actionCreator.type)) as Observable<
              ReturnType<typeof actionCreator>
            >,
            state$,
          ),
      });
      return builder;
    },
    effect(actionCreator, effect) {
      entries.push({
        kind: 'effect',
        actionType: actionCreator.type,
        effect: effect as SliceEffect<AnyAction, TState, SliceActionUnion<TActions>>,
      });
      return builder;
    },
    addFlow(flow) {
      entries.push({
        kind: 'flow',
        flow,
      });
      return builder;
    },
  };

  flowsCallback(builder, actions);

  return Object.freeze(entries);
}

/**
 * Creates a pure, reusable state slice combining an Immer-backed reducer,
 * auto-generated namespaced action creators (`${name}/${key}`), optional
 * `extraReducers`, pure `selectors`, and a typed `flows` builder.
 *
 * Calling `createSlice` performs no side effects and creates no RxJS
 * subscriptions or {@link FlowSubject}. Pass the returned slice to
 * {@link createState} to instantiate a live reactive store with bound
 * `dispatch`, `selectors`, and teardown-managed flows/effects, or pass
 * `slice.reducer` directly to `new FlowSubject(slice.reducer)`.
 *
 * @template TState - The slice state type (must not be a function).
 * @template TReducers - Map of case reducers defining the slice's actions.
 * @template TName - Literal slice name used to namespace generated action types.
 * @template TSelectors - Optional record of pure state selectors.
 * @param options - Slice configuration (`name`, `initialState`, `reducers`, and optional `extraReducers`, `selectors`, `flows`).
 * @returns A pure {@link Slice} blueprint containing `{ name, reducer, actions, caseReducers, getInitialState, selectors, flows }`.
 * @throws {Error} When `options.name` is empty.
 *
 * @example
 * ```ts
 * import { createSlice, createState, type PayloadAction } from '@equinor/fusion-observable';
 * import { map } from 'rxjs/operators';
 *
 * const counterSlice = createSlice({
 *   name: 'counter',
 *   initialState: { count: 0 },
 *   reducers: {
 *     increment(state) {
 *       state.count += 1;
 *     },
 *     add(state, action: PayloadAction<number>) {
 *       state.count += action.payload;
 *     },
 *   },
 *   selectors: {
 *     count: (state) => state.count,
 *   },
 *   flows: (builder, actions) =>
 *     builder.on(actions.increment, (action$) => action$.pipe(map(() => actions.add(1)))),
 * });
 *
 * const state = createState(counterSlice);
 * state.dispatch.increment();
 * ```
 */
export function createSlice<
  TState extends NotFunction,
  TReducers extends SliceCaseReducers<TState>,
  TName extends string = string,
  TSelectors extends SliceSelectors<TState> = Record<never, never>,
>(
  options: CreateSliceOptions<TState, TReducers, TName, TSelectors>,
): Slice<TState, TReducers, TName, TSelectors> {
  const { name, initialState, reducers, extraReducers, flows } = options;

  // Guard against empty or whitespace-only slice names that would produce malformed action types
  if (!name || name.trim().length === 0) {
    throw new Error('createSlice requires a non-empty "name" option');
  }

  const actionCreators: Record<string, ActionCreator> = {};
  const caseReducersByName: Record<string, CaseReducer<TState, AnyAction>> = {};
  const caseReducersByType: Record<string, CaseReducer<TState, AnyAction>> = {};

  // Build namespaced action creators and collect case reducers for each declared reducer key
  for (const [key, entry] of Object.entries(reducers)) {
    const type = `${name}/${key}`;

    // Distinguish `{ reducer, prepare }` objects from plain case reducer functions
    if (isPreparedReducer(entry)) {
      const caseReducer = entry.reducer as CaseReducer<TState, AnyAction>;
      caseReducersByName[key] = caseReducer;
      caseReducersByType[type] = caseReducer;
      actionCreators[key] = createAction(type, entry.prepare as PrepareAction<unknown>);
    } else {
      const caseReducer = entry as CaseReducer<TState, AnyAction>;
      caseReducersByName[key] = caseReducer;
      caseReducersByType[type] = caseReducer;
      actionCreators[key] = createAction(type);
    }
  }

  const reducer = createReducer<TState, AnyAction>(initialState, (builder) => {
    // Register all slice case reducers first so extraReducers can add cases, matchers, or a default case
    for (const [type, caseReducer] of Object.entries(caseReducersByType)) {
      builder.addCase(type, caseReducer);
    }

    // Forward extraReducers to the same ActionReducerMapBuilder
    if (extraReducers) {
      extraReducers(builder);
    }
  });

  const actions = actionCreators as SliceActions<TReducers, TName>;
  const selectors = (options.selectors ?? {}) as TSelectors;
  const collectedFlows = collectSliceFlows(flows, actions);

  return {
    name,
    reducer,
    actions,
    caseReducers: caseReducersByName as SliceCaseReducerMap<TState, TReducers>,
    getInitialState: reducer.getInitialState,
    selectors,
    flows: collectedFlows,
  };
}

export default createSlice;
