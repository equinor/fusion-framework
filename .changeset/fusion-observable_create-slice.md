---
"@equinor/fusion-observable": minor
---

Add `createSlice` and a single-argument `createState(slice)` overload to `@equinor/fusion-observable`.

- `createSlice` returns a pure, reusable state blueprint containing auto-generated namespaced actions (`${name}/${key}`), an Immer-backed reducer (with `{ reducer, prepare }` and `extraReducers` support), pure `selectors`, and a typed `flows` builder (`.on`, `.effect`, `.addFlow`) that collects flow descriptors without creating subscriptions.
- `createState(slice)` instantiates a slice into a live `{ subject, actions, dispatch, selectors }` container with selectors bound to `subject.select(...)` and automatic flow/effect teardown on `subject.complete()` and `subject.unsubscribe()`.
- Existing `createState(actions, reducerOrBuilder)` overloads remain unchanged.
- Added package usage guides under `docs/` covering slices & flows, actions/reducers/`FlowSubject`, and React hooks.
