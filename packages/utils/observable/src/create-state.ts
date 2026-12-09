import { asyncScheduler, catchError, EMPTY, observeOn, Subscription } from 'rxjs';
import { type ActionCalls, actionMapper } from './actions/action-mapper.js';
import { type ActionReducerMapBuilder, createReducer } from './create-reducer.js';
import type {
  BoundSliceSelectors,
  Slice,
  SliceActionUnion,
  SliceActions,
  SliceCaseReducers,
  SliceFlowEntry,
  SliceSelectors,
} from './create-slice.js';
import { FlowSubject } from './FlowSubject.js';
import type { Action, ActionDefinitions, ActionTypes, AnyAction } from './actions/types.js';
import type { Effect } from './types/flow.js';
import type { ReducerWithInitialState } from './types/reducers.js';
import type { NotFunction } from './types/ts-helpers.js';

/**
 * Describes the output of {@link createState} when called with action
 * definitions and a reducer or builder: a `FlowSubject`, the original
 * action definitions, and pre-bound dispatch functions.
 *
 * @template TState - The managed state type.
 * @template TActions - The action definitions record.
 */
export type FlowState<TState, TActions extends ActionDefinitions> = {
  /** The reactive state subject. */
  subject: FlowSubject<TState, ActionTypes<TActions>>;
  /** The original action creator definitions. */
  actions: TActions;
  /** Pre-bound dispatch functions mapped from the action definitions. */
  dispatch: ReturnType<typeof actionMapper<TActions>>;
};

/**
 * Describes the output of {@link createState} when called with a {@link Slice}:
 * a `FlowSubject`, generated actions, pre-bound dispatch functions, and
 * selectors bound to `subject.select(...)`.
 *
 * @template TState - The managed state type.
 * @template TActions - The generated slice actions record.
 * @template TSelectors - The slice's pure selectors record.
 */
export type SliceFlowState<
  TState,
  TActions extends ActionDefinitions,
  TSelectors extends SliceSelectors<TState>,
> = {
  /** The reactive state subject. Preserves the slice action union for typed helpers while also accepting external actions handled by `extraReducers`. */
  subject: FlowSubject<TState, SliceActionUnion<TActions> | Action>;
  /** The generated slice action creators. */
  actions: TActions;
  /** Pre-bound dispatch functions mapped from the slice actions. */
  dispatch: ActionCalls<TActions>;
  /** Slice selectors bound to `subject.select(...)`, returning distinct `Observable` streams. */
  selectors: BoundSliceSelectors<TState, TSelectors>;
};

/**
 * Type guard identifying a {@link Slice} passed to the single-argument
 * {@link createState} overload.
 *
 * @param value - Candidate argument passed to `createState`.
 * @returns `true` when `value` has the structural shape of a `Slice`.
 */
function isSlice(
  value: unknown,
): value is Slice<
  NotFunction,
  SliceCaseReducers<NotFunction>,
  string,
  SliceSelectors<NotFunction>
> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'reducer' in value &&
    typeof value.reducer === 'function' &&
    'actions' in value &&
    'flows' in value &&
    Array.isArray(value.flows)
  );
}

/**
 * Binds a slice's pure selectors to a {@link FlowSubject}'s `select()` method so
 * each selector returns a distinct `Observable` stream.
 *
 * @template TState - The slice state type.
 * @template TAction - The subject's action type.
 * @template TSelectors - The slice's pure selectors map.
 * @param subject - The live `FlowSubject` instance.
 * @param selectors - Pure selector functions from the slice.
 * @returns An object of bound selector factories returning `Observable` streams.
 */
function bindSliceSelectors<
  TState,
  TAction extends Action,
  TSelectors extends SliceSelectors<TState>,
>(
  subject: FlowSubject<TState, TAction>,
  selectors: TSelectors,
): BoundSliceSelectors<TState, TSelectors> {
  const bound: Record<string, (...args: unknown[]) => unknown> = {};

  // Wrap every pure selector so callers receive a distinct observable from subject.select
  for (const [key, selector] of Object.entries(selectors)) {
    bound[key] = (...args: unknown[]) => subject.select((state) => selector(state, ...args));
  }

  return bound as BoundSliceSelectors<TState, TSelectors>;
}

/**
 * Instantiates a {@link Slice} into a live {@link SliceFlowState} with bound
 * selectors and teardown-managed flow and effect subscriptions.
 */
function instantiateSlice<
  TState extends NotFunction,
  TActions extends ActionDefinitions,
  TSelectors extends SliceSelectors<TState>,
>(slice: {
  readonly reducer: ReducerWithInitialState<TState, AnyAction>;
  readonly actions: TActions;
  readonly selectors: TSelectors;
  readonly flows: ReadonlyArray<SliceFlowEntry<TState, SliceActionUnion<TActions>>>;
}): SliceFlowState<TState, TActions, TSelectors> {
  type TSubjectAction = SliceActionUnion<TActions> | Action;
  const subject = new FlowSubject<TState, TSubjectAction>(slice.reducer);
  const dispatch = actionMapper(
    slice.actions,
    subject as { next: (action: ActionTypes<TActions>) => void },
  );
  const selectors = bindSliceSelectors(subject, slice.selectors);
  const subscriptions = new Subscription();

  // Attach all declared slice flows and effects; clean up earlier ones if any registration throws
  try {
    // Iterate over collected descriptors and attach each to the subject
    for (const entry of slice.flows) {
      // Flows use a next-only observer so finite flows (e.g. take(1)) never complete the store
      if (entry.kind === 'flow') {
        const flow$ = entry.flow(subject.action$, subject);
        // Fail fast if a flow callback violates its contract and returns a falsy value
        if (!flow$) {
          throw new TypeError(
            `createState(slice): flow "${entry.flow.name || '<anonymous>'}" did not return an observable.`,
          );
        }
        // Isolate flow errors and schedule re-dispatches asynchronously via a next-only observer
        const safeFlow$ = flow$.pipe(
          catchError((err) => {
            console.trace('unhandled exception, flow closed!', err);
            return EMPTY;
          }),
          observeOn(asyncScheduler),
        );
        subscriptions.add(
          safeFlow$.subscribe({
            next: (action) => subject.next(action),
          }),
        );
      } else {
        subscriptions.add(
          subject.addEffect(entry.actionType, entry.effect as Effect<TSubjectAction, TState>),
        );
      }
    }
  } catch (error) {
    subscriptions.unsubscribe();
    throw error;
  }

  // Bind flow/effect teardown to both complete() and unsubscribe() so no subscriptions leak
  if (slice.flows.length > 0) {
    const originalComplete = subject.complete.bind(subject);
    const originalUnsubscribe = subject.unsubscribe.bind(subject);

    subject.complete = () => {
      subscriptions.unsubscribe();
      originalComplete();
    };

    subject.unsubscribe = () => {
      subscriptions.unsubscribe();
      originalUnsubscribe();
    };
  }

  return {
    actions: slice.actions,
    dispatch,
    selectors,
    subject,
  };
}

/**
 * Instantiates a live reactive state container from a {@link Slice} blueprint.
 *
 * Creates a {@link FlowSubject} from `slice.reducer`, wires pre-bound `dispatch`
 * functions, binds `slice.selectors` to `subject.select(...)`, attaches all
 * declared slice flows and effects, and unsubscribes them automatically when
 * `subject.complete()` or `subject.unsubscribe()` is called.
 *
 * @template TState - The slice state type.
 * @template TReducers - The slice's case reducers map.
 * @template TName - The slice name.
 * @template TSelectors - The slice's pure selectors map.
 * @param slice - A slice blueprint created by {@link createSlice}.
 * @returns A {@link SliceFlowState} containing `{ subject, actions, dispatch, selectors }`.
 *
 * @example
 * ```ts
 * import { createSlice, createState, type PayloadAction } from '@equinor/fusion-observable';
 *
 * const counterSlice = createSlice({
 *   name: 'counter',
 *   initialState: { count: 0 },
 *   reducers: {
 *     add(state, action: PayloadAction<number>) {
 *       state.count += action.payload;
 *     },
 *   },
 *   selectors: {
 *     count: (state) => state.count,
 *   },
 * });
 *
 * const { subject, dispatch, selectors } = createState(counterSlice);
 * selectors.count().subscribe(console.log);
 * dispatch.add(5);
 * subject.complete();
 * ```
 */
export function createState<
  TState extends NotFunction,
  TReducers extends SliceCaseReducers<TState>,
  TName extends string,
  TSelectors extends SliceSelectors<TState>,
>(
  slice: Slice<TState, TReducers, TName, TSelectors>,
): SliceFlowState<TState, SliceActions<TReducers, TName>, TSelectors>;

/**
 * Creates a complete reactive state container with a {@link FlowSubject}, action
 * definitions, and pre-bound dispatch functions.
 *
 * This is a convenience factory that wires together `createReducer`,
 * `FlowSubject`, and `actionMapper` in a single call.
 *
 * @template TState - The state type.
 * @template TActions - The action definitions record.
 * @param actions - A record of action creators.
 * @param reducer_or_builder - Either a pre-built `ReducerWithInitialState`, or an object
 *   with a `builder` callback and `initial` state for inline reducer construction.
 * @returns A {@link FlowState} containing the subject, actions, and dispatch map.
 *
 * @example
 * ```ts
 * import { createState, createAction } from '@equinor/fusion-observable';
 *
 * const actions = {
 *   setName: createAction<string>('setName'),
 * };
 *
 * const { subject, dispatch } = createState(actions, {
 *   initial: { name: '' },
 *   builder: (builder, actions) => {
 *     builder.addCase(actions.setName, (state, action) => {
 *       state.name = action.payload;
 *     });
 *   },
 * });
 *
 * dispatch.setName('Alice');
 * ```
 */
export function createState<TState, TActions extends ActionDefinitions>(
  actions: TActions,
  reducer_or_builder:
    | ReducerWithInitialState<TState, ActionTypes<TActions>>
    | {
        builder: (builder: ActionReducerMapBuilder<TState>, actions: TActions) => void;
        initial: TState | (() => TState);
      },
): FlowState<TState, TActions>;

/** @inheritdoc */
export function createState(actionsOrSlice: object, reducer_or_builder?: unknown): unknown {
  // Single-argument call instantiates a Slice blueprint with selectors and teardown-managed flows
  if (reducer_or_builder === undefined) {
    // Reject non-slice single arguments with a clear contextual error
    if (!isSlice(actionsOrSlice)) {
      throw new TypeError(
        'createState(slice) requires a Slice created by createSlice, or a second reducer/builder argument',
      );
    }

    return instantiateSlice(actionsOrSlice);
  }

  const actions = actionsOrSlice as ActionDefinitions;
  const reducerOrBuilder = reducer_or_builder as
    | ReducerWithInitialState<unknown, AnyAction>
    | {
        builder: (builder: ActionReducerMapBuilder<unknown>, actions: ActionDefinitions) => void;
        initial: unknown;
      };
  const reducer: ReducerWithInitialState<unknown, AnyAction> =
    typeof reducerOrBuilder === 'function'
      ? reducerOrBuilder
      : createReducer(reducerOrBuilder.initial, (builder) =>
          reducerOrBuilder.builder(builder, actions),
        );

  const subject = new FlowSubject(reducer);
  const dispatch = actionMapper(actions, subject);

  return { actions, dispatch, subject };
}

export default createState;
