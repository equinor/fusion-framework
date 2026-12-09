import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import {
  EMPTY,
  firstValueFrom,
  map,
  Observable,
  of,
  Subject,
  switchMap,
  take,
  withLatestFrom,
} from 'rxjs';

import { createAction } from '../src/actions/create-action.js';
import type { PayloadAction } from '../src/actions/types.js';
import { createReducer } from '../src/create-reducer.js';
import { createSlice } from '../src/create-slice.js';
import { createState } from '../src/create-state.js';

describe('createSlice', () => {
  it('generates namespaced actions and handles Immer mutations and state returns', () => {
    type CounterState = { count: number; label: string };

    const slice = createSlice({
      name: 'counter',
      initialState: { count: 0, label: 'init' } as CounterState,
      reducers: {
        increment(state) {
          state.count += 1;
        },
        add(state, action: PayloadAction<number>) {
          state.count += action.payload;
        },
        setLabel(state, action: PayloadAction<string | undefined>) {
          state.label = action.payload ?? 'default';
        },
        reset: () => ({ count: 0, label: 'reset' }),
      },
    });

    expect(slice.name).toBe('counter');
    expect(slice.actions.increment.type).toBe('counter/increment');
    expect(slice.actions.add.type).toBe('counter/add');
    expect(slice.actions.increment.toString()).toBe('counter/increment');
    expect(slice.actions.add.match(slice.actions.add(3))).toBe(true);
    expect(slice.actions.add.match(slice.actions.increment())).toBe(false);

    let state = slice.getInitialState();
    expect(state).toEqual({ count: 0, label: 'init' });

    state = slice.reducer(state, slice.actions.increment());
    expect(state).toEqual({ count: 1, label: 'init' });

    state = slice.reducer(state, slice.actions.add(4));
    expect(state).toEqual({ count: 5, label: 'init' });

    state = slice.reducer(state, slice.actions.setLabel());
    expect(state).toEqual({ count: 5, label: 'default' });

    state = slice.reducer(state, slice.actions.setLabel('custom'));
    expect(state).toEqual({ count: 5, label: 'custom' });

    state = slice.reducer(state, slice.actions.reset());
    expect(state).toEqual({ count: 0, label: 'reset' });

    expect(typeof slice.caseReducers.increment).toBe('function');
  });

  it('supports { reducer, prepare } entries with payload, meta, and error', () => {
    type Item = { id: string; text: string; createdBy: string };

    const slice = createSlice({
      name: 'items',
      initialState: { list: [] as Item[], lastError: false },
      reducers: {
        add: {
          reducer(state, action: PayloadAction<Item, string, { source: string }, boolean>) {
            state.list.push(action.payload);
            state.lastError = action.error;
          },
          prepare(id: string, text: string, createdBy: string) {
            return {
              payload: { id, text, createdBy },
              meta: { source: 'ui' },
              error: text.length === 0,
            };
          },
        },
      },
    });

    const action = slice.actions.add('1', 'hello', 'alice');
    expect(action).toEqual({
      type: 'items/add',
      payload: { id: '1', text: 'hello', createdBy: 'alice' },
      meta: { source: 'ui' },
      error: false,
    });

    const next = slice.reducer(slice.getInitialState(), action);
    expect(next.list).toEqual([{ id: '1', text: 'hello', createdBy: 'alice' }]);
    expect(next.lastError).toBe(false);
    expect(typeof slice.caseReducers.add).toBe('function');
  });

  it('supports lazy initialState factory and rejects empty slice names', () => {
    const factory = vi.fn(() => ({ count: 42 }));
    const slice = createSlice({
      name: 'lazy',
      initialState: factory,
      reducers: {
        increment(state) {
          state.count += 1;
        },
      },
    });

    expect(factory).not.toHaveBeenCalled();
    expect(slice.getInitialState()).toEqual({ count: 42 });
    expect(factory).toHaveBeenCalledTimes(1);

    expect(() =>
      createSlice({
        name: '   ',
        initialState: { count: 0 },
        reducers: {},
      }),
    ).toThrow(/non-empty "name"/);
  });

  it('handles extraReducers with addCase, addMatcher, and addDefaultCase', () => {
    const externalReset = createAction<number>('external/reset');

    const slice = createSlice({
      name: 'extra',
      initialState: { count: 0, matched: 0, fallback: 0 },
      reducers: {
        increment(state) {
          state.count += 1;
        },
      },
      extraReducers(builder) {
        builder
          .addCase(externalReset, (state, action) => {
            state.count = action.payload;
          })
          .addMatcher(
            (action): action is { type: string } => action.type.endsWith('/ping'),
            (state) => {
              state.matched += 1;
            },
          )
          .addDefaultCase((state) => {
            state.fallback += 1;
          });
      },
    });

    let state = slice.getInitialState();
    state = slice.reducer(state, externalReset(10));
    expect(state.count).toBe(10);

    state = slice.reducer(state, { type: 'other/ping' });
    expect(state.matched).toBe(1);
    expect(state.fallback).toBe(0);

    state = slice.reducer(state, { type: 'unhandled/action' });
    expect(state.fallback).toBe(1);
  });

  it('keeps slice blueprints pure until instantiated with createState', () => {
    const flowFactory = vi.fn();

    const slice = createSlice({
      name: 'pure',
      initialState: { value: 0 },
      reducers: {
        trigger(state) {
          state.value += 1;
        },
      },
      flows(builder, actions) {
        builder.on(actions.trigger, (action$) => {
          flowFactory();
          // Return an empty stream since this test only verifies lazy registration
          return action$.pipe(switchMap(() => EMPTY));
        });
      },
    });

    expect(flowFactory).not.toHaveBeenCalled();
    expect(slice.flows).toHaveLength(1);
    expect(Object.isFrozen(slice.flows)).toBe(true);

    const instance = createState(slice);
    expect(flowFactory).toHaveBeenCalledTimes(1);
    instance.subject.complete();
  });
});

describe('createState(slice)', () => {
  it('binds slice selectors to subject.select(...) with distinct emissions and parameter support', () => {
    const slice = createSlice({
      name: 'todos',
      initialState: {
        items: [
          { id: 'a', done: false },
          { id: 'b', done: true },
        ],
        unrelated: 0,
      },
      reducers: {
        toggle(state, action: PayloadAction<string>) {
          // Locate the target item entry by id before flipping its done flag
          const item = state.items.find((entry) => entry.id === action.payload);
          // Guard against unknown item ids
          if (item) {
            item.done = !item.done;
          }
        },
        bumpUnrelated(state) {
          state.unrelated += 1;
        },
      },
      selectors: {
        doneCount: (state) => {
          // Count completed items for distinct selector emissions
          return state.items.filter((item) => item.done).length;
        },
        byId: (state, id: string) => {
          // Look up a single item by its identifier
          return state.items.find((item) => item.id === id);
        },
        withDefault: (state, min = 0) => state.items.length >= min,
      },
    });

    // Pure selectors work standalone against state values
    expect(slice.selectors.doneCount(slice.getInitialState())).toBe(1);
    expect(slice.selectors.byId(slice.getInitialState(), 'a')?.done).toBe(false);

    const { subject, dispatch, selectors } = createState(slice);

    const doneCounts: number[] = [];
    const sub1 = selectors.doneCount().subscribe((value) => doneCounts.push(value));

    const itemAStates: Array<boolean | undefined> = [];
    const sub2 = selectors.byId('a').subscribe((item) => itemAStates.push(item?.done));

    const hasAtLeastTwo: boolean[] = [];
    const sub3 = selectors.withDefault(2).subscribe((value) => hasAtLeastTwo.push(value));

    dispatch.bumpUnrelated();
    dispatch.toggle('a');
    dispatch.bumpUnrelated();

    expect(doneCounts).toEqual([1, 2]);
    expect(itemAStates).toEqual([false, true]);
    expect(hasAtLeastTwo).toEqual([true]);

    sub1.unsubscribe();
    sub2.unsubscribe();
    sub3.unsubscribe();
    subject.complete();
  });

  it('wires .on, .effect, and .addFlow per instance and isolates separate instances', async () => {
    const effectCalls: Array<{ id: string; count: number }> = [];

    const slice = createSlice({
      name: 'items',
      initialState: { count: 0, loaded: [] as string[], rawHits: 0 },
      reducers: {
        request(state, _action: PayloadAction<string>) {
          state.count += 1;
        },
        loaded(state, action: PayloadAction<string>) {
          state.loaded.push(action.payload);
        },
        recordRaw(state) {
          state.rawHits += 1;
        },
      },
      flows(builder, actions) {
        builder
          .on(actions.request, (action$, state$) => {
            // Pair each request with the latest count and dispatch a loaded action
            return action$.pipe(
              withLatestFrom(state$),
              switchMap(([action, state]) =>
                of(actions.loaded(`${action.payload}:${state.count}`)),
              ),
            );
          })
          .effect(actions.loaded, (action, state) => {
            effectCalls.push({ id: action.payload, count: state.count });
          })
          .addFlow((action$) => {
            // Mirror raw request actions into recordRaw to exercise the addFlow escape hatch
            return action$.pipe(
              switchMap((action) =>
                actions.request.match(action) ? of(actions.recordRaw()) : EMPTY,
              ),
            );
          });
      },
    });

    const first = createState(slice);
    const second = createState(slice);

    first.dispatch.request('alpha');

    // Allow asyncScheduler-backed flow emissions to settle
    await new Promise((resolve) => setTimeout(resolve, 25));

    expect(first.subject.value).toEqual({
      count: 1,
      loaded: ['alpha:1'],
      rawHits: 1,
    });
    expect(second.subject.value).toEqual({
      count: 0,
      loaded: [],
      rawHits: 0,
    });
    expect(effectCalls).toEqual([{ id: 'alpha:1', count: 1 }]);

    first.subject.complete();
    second.subject.complete();
  });

  it('supports async effects returning a follow-up action', async () => {
    const slice = createSlice({
      name: 'asyncEffect',
      initialState: { status: 'idle', value: '' },
      reducers: {
        start(state, _action: PayloadAction<string>) {
          state.status = 'loading';
        },
        done(state, action: PayloadAction<string>) {
          state.status = 'done';
          state.value = action.payload;
        },
      },
      flows(builder, actions) {
        builder.effect(actions.start, async (action) => {
          return actions.done(action.payload.toUpperCase());
        });
      },
    });

    const { subject, dispatch } = createState(slice);
    dispatch.start('hello');

    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(subject.value).toEqual({ status: 'done', value: 'HELLO' });

    subject.complete();
  });

  it('keeps the store alive when a finite slice flow completes', async () => {
    const slice = createSlice({
      name: 'finite',
      initialState: { triggers: 0, replies: 0 },
      reducers: {
        trigger(state) {
          state.triggers += 1;
        },
        reply(state) {
          state.replies += 1;
        },
      },
      flows(builder, actions) {
        builder.on(actions.trigger, (action$) =>
          // Complete this flow after the first trigger without completing the subject
          action$.pipe(
            take(1),
            map(() => actions.reply()),
          ),
        );
      },
    });

    const { subject, dispatch } = createState(slice);
    const completed = vi.fn();
    const sub = subject.subscribe({ complete: completed });

    dispatch.trigger();
    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(subject.value).toEqual({ triggers: 1, replies: 1 });
    expect(completed).not.toHaveBeenCalled();

    // Subsequent dispatches must still update state after the finite flow completed
    dispatch.trigger();
    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(subject.value).toEqual({ triggers: 2, replies: 1 });
    expect(completed).not.toHaveBeenCalled();

    sub.unsubscribe();
    subject.complete();
  });

  it('dispatches external extraReducers actions through createState(slice).subject', () => {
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

    const { subject, dispatch } = createState(draftSlice);
    expectTypeOf(dispatch.setText).toEqualTypeOf<(payload: string) => void>();

    dispatch.setText('hello');
    expect(subject.value).toEqual({ text: 'hello' });

    subject.next(sessionReset());
    expect(subject.value).toEqual({ text: '' });

    subject.complete();
  });

  it('tears down in-flight flows and standalone streams on both subject.complete() and subject.unsubscribe()', () => {
    const external$ = new Subject<number>();
    const onUnsubscribe = vi.fn();

    const slice = createSlice({
      name: 'teardown',
      initialState: { value: 0 },
      reducers: {
        set(state, action: PayloadAction<number>) {
          state.value = action.payload;
        },
      },
      flows(builder, actions) {
        builder.addFlow(
          () =>
            new Observable<ReturnType<typeof actions.set>>((subscriber) => {
              // Forward external values into set actions while tracking teardown
              const sub = external$.pipe(map((n) => actions.set(n))).subscribe(subscriber);
              return () => {
                onUnsubscribe();
                sub.unsubscribe();
              };
            }),
        );
      },
    });

    const instanceA = createState(slice);
    expect(external$.observed).toBe(true);
    instanceA.subject.complete();
    expect(onUnsubscribe).toHaveBeenCalledTimes(1);
    expect(external$.observed).toBe(false);

    const instanceB = createState(slice);
    expect(external$.observed).toBe(true);
    instanceB.subject.unsubscribe();
    expect(onUnsubscribe).toHaveBeenCalledTimes(2);
    expect(external$.observed).toBe(false);
  });

  it('cleans up earlier flow subscriptions when a later flow throws during registration', () => {
    const cleanedUp = vi.fn();
    const external$ = new Subject<void>();

    const slice = createSlice({
      name: 'rollback',
      initialState: { ok: true },
      reducers: {
        noop(state) {
          return state;
        },
      },
      flows(builder) {
        builder
          .addFlow(
            () =>
              new Observable<never>(() => {
                const sub = external$.subscribe();
                return () => {
                  cleanedUp();
                  sub.unsubscribe();
                };
              }),
          )
          .addFlow(() => {
            throw new Error('boom');
          });
      },
    });

    expect(() => createState(slice)).toThrow('boom');
    expect(cleanedUp).toHaveBeenCalledTimes(1);
    expect(external$.observed).toBe(false);
  });

  it('throws a TypeError when called with a non-slice single argument', () => {
    expect(() => createState({} as never)).toThrow(TypeError);
  });

  it('preserves existing createState(actions, reducerOrBuilder) overloads', async () => {
    const actions = {
      set: createAction<number>('legacy/set'),
    };

    const builderState = createState(actions, {
      initial: { value: 0 },
      builder: (builder, acts) => {
        builder.addCase(acts.set, (state, action) => {
          state.value = action.payload;
        });
      },
    });

    builderState.dispatch.set(7);
    expect(await firstValueFrom(builderState.subject)).toEqual({ value: 7 });
    builderState.subject.complete();

    const reducer = createReducer({ value: 0 }, (builder) => {
      builder.addCase(actions.set, (state, action) => {
        state.value = action.payload;
      });
    });

    const reducerState = createState(actions, reducer);
    reducerState.dispatch.set(9);
    expect(reducerState.subject.value).toEqual({ value: 9 });
    reducerState.subject.complete();
  });
});

describe('createSlice TypeScript type inference', () => {
  it('infers actions, selectors, flows, and createState(slice) return types strictly', () => {
    type State = { count: number; items: string[] };

    const slice = createSlice({
      name: 'typed',
      initialState: { count: 0, items: [] } as State,
      reducers: {
        increment(state) {
          expectTypeOf(state.count).toEqualTypeOf<number>();
          state.count += 1;
        },
        add(state, action: PayloadAction<number>) {
          expectTypeOf(action.payload).toEqualTypeOf<number>();
          state.count += action.payload;
        },
        append: {
          reducer(state, action: PayloadAction<string, string, { tagged: boolean }>) {
            expectTypeOf(action.meta).toEqualTypeOf<{ tagged: boolean }>();
            state.items.push(action.payload);
          },
          prepare(value: string, tagged: boolean) {
            return { payload: value, meta: { tagged } };
          },
        },
      },
      selectors: {
        count: (state) => state.count,
        itemAt: (state, index: number) => state.items.at(index),
      },
      flows(builder, actions) {
        builder
          .on(actions.add, (action$, state$) => {
            expectTypeOf(action$).toEqualTypeOf<Observable<PayloadAction<number, 'typed/add'>>>();
            expectTypeOf(state$).toEqualTypeOf<Observable<State>>();
            // Map narrowed add actions into increment actions to assert return type inference
            return action$.pipe(map(() => actions.increment()));
          })
          .effect(actions.append, (action, state) => {
            expectTypeOf(action).toEqualTypeOf<
              PayloadAction<string, 'typed/append', { tagged: boolean }>
            >();
            expectTypeOf(state).toEqualTypeOf<State>();
            return actions.add(1);
          })
          .addFlow((action$, state$) => {
            expectTypeOf(state$).toEqualTypeOf<Observable<State>>();
            // Exercise raw addFlow typing without dispatching follow-up actions
            return action$.pipe(switchMap(() => EMPTY));
          });
      },
    });

    expectTypeOf(slice.actions.increment.type).toEqualTypeOf<'typed/increment'>();
    expectTypeOf(slice.actions.add).parameter(0).toEqualTypeOf<number>();
    expectTypeOf(slice.actions.append).parameters.toEqualTypeOf<[value: string, tagged: boolean]>();
    expectTypeOf(slice.selectors.count).toEqualTypeOf<(state: State) => number>();
    expectTypeOf(slice.selectors.itemAt).toEqualTypeOf<
      (state: State, index: number) => string | undefined
    >();

    const live = createState(slice);
    expectTypeOf(live.dispatch.increment).toEqualTypeOf<() => void>();
    expectTypeOf(live.dispatch.add).toEqualTypeOf<(payload: number) => void>();
    expectTypeOf(live.dispatch.append).toEqualTypeOf<(value: string, tagged: boolean) => void>();
    expectTypeOf(live.selectors.count).toEqualTypeOf<() => Observable<number>>();
    expectTypeOf(live.selectors.itemAt).toEqualTypeOf<
      (index: number) => Observable<string | undefined>
    >();

    // Lazy initialState factory and omitted selectors infer cleanly
    const lazySlice = createSlice({
      name: 'lazyTyped',
      initialState: () => ({ ready: false, note: '' as string | undefined }),
      reducers: {
        setNote(state, action: PayloadAction<string | undefined>) {
          state.note = action.payload;
        },
      },
    });
    const lazyLive = createState(lazySlice);
    expectTypeOf(lazySlice.getInitialState()).toEqualTypeOf<{
      ready: boolean;
      note: string | undefined;
    }>();
    expectTypeOf(lazyLive.dispatch.setNote).toEqualTypeOf<(payload?: string) => void>();

    // SliceEffect rejects non-promise ObservableInput return values (observables and arrays)
    createSlice({
      name: 'effectContract',
      initialState: { count: 0 },
      reducers: {
        ping(state) {
          state.count += 1;
        },
        pong(state) {
          state.count += 1;
        },
      },
      flows(builder, actions) {
        builder
          // @ts-expect-error Observables are not flattened by FlowSubject.addEffect; use builder.on() instead
          .effect(actions.ping, () => of(actions.pong()))
          // @ts-expect-error Arrays are not flattened by FlowSubject.addEffect
          .effect(actions.ping, () => [actions.pong()])
          .effect(actions.ping, async () => actions.pong())
          .effect(actions.ping, () => {});
      },
    });

    // FlowSubject.addEffect preserves the narrowed slice action type (not never)
    const effectSub = live.subject.addEffect(slice.actions.add.type, (action) => {
      expectTypeOf(action).toEqualTypeOf<PayloadAction<number, 'typed/add'>>();
      expectTypeOf(action.payload).toEqualTypeOf<number>();
    });
    effectSub.unsubscribe();

    // Raw .addFlow receives unfiltered Action | SliceActionUnion and requires narrowing before reading payload
    createSlice({
      name: 'rawFlowContract',
      initialState: { text: '' },
      reducers: {
        setText(state, action: PayloadAction<string>) {
          state.text = action.payload;
        },
      },
      flows(builder, actions) {
        builder.addFlow((action$) =>
          // Verify unnarrowed action.payload is rejected at compile time
          action$.pipe(
            map((action) => {
              // @ts-expect-error Raw addFlow input includes external Action without payload
              const rawPayload = action.payload;
              void rawPayload;
              return actions.setText(actions.setText.match(action) ? action.payload : '');
            }),
          ),
        );
      },
    });

    live.subject.complete();
    lazyLive.subject.complete();
  });
});
