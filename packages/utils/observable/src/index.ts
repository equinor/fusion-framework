/**
 * [[include:observable/README.MD]]
 * @module
 */

export { castDraft, enableMapSet } from 'immer';

export * from './FlowSubject.js';
export * from './actions/ActionError.js';
export * from './types/index.js';

/** @deprecated use {@link FlowSubject} */
export { FlowSubject as ReactiveObservable } from './FlowSubject.js';

export { actionMapper, type ActionCalls } from './actions/action-mapper.js';

export { createAction, type ActionCreatorWithPreparedPayload } from './actions/create-action.js';
export { getBaseType } from './actions/utils.js';

export {
  createAsyncAction,
  isRequestAction,
  isCompleteAction,
  isFailureAction,
  isSuccessAction,
} from './actions/create-async-action.js';

export {
  createReducer,
  ActionReducerMapBuilder,
  type CaseReducer,
  type TypedActionCreator,
} from './create-reducer.js';

export {
  createSlice,
  type BoundSliceSelectors,
  type CaseReducerWithPrepare,
  type CreateSliceOptions,
  type Slice,
  type SliceActions,
  type SliceActionUnion,
  type SliceCaseReducerMap,
  type SliceCaseReducers,
  type SliceEffect,
  type SliceFlow,
  type SliceFlowBuilder,
  type SliceFlowEntry,
  type SliceSelector,
  type SliceSelectors,
  type ValidateSliceCaseReducers,
} from './create-slice.js';

export { createState, type FlowState, type SliceFlowState } from './create-state.js';

export { isObservableInput } from './is-observable-input.js';

export { toObservable, type DynamicInputValue } from './to-observable.js';
