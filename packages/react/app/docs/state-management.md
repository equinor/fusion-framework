# Persistent app state with `useAppState`

`@equinor/fusion-framework-react-app/state` exposes `enableAppState`, `useAppState`, and
`useStateSyncEvents`. The hook stores JSON-compatible values through the Fusion state module and
synchronizes consumers that use the same key. This is shared application state, not isolated
component state.

```mermaid
flowchart TD
    Config["enableAppState in app configurator"] --> Module["Fusion state module"]
    A["Component using key: preferences.theme"] --> Module
    B["Another component using same key"] --> Module
    Module --> Storage["Configured persistent state"]
    Module --> A
    Module --> B
```

## Enable state in the app

> [!IMPORTANT]
> Register `enableAppState` in the app configurator and make the state module available before using `useAppState`; the hook does not enable the module itself.

Install the underlying module when it is not already provided by the host:

```sh
pnpm add @equinor/fusion-framework-module-state
```

Enable the app integration from the configuration callback:

```ts
import { enableAppState } from '@equinor/fusion-framework-react-app/state';
import type { AppModuleInitiator } from '@equinor/fusion-framework-react-app';

export const configure: AppModuleInitiator = (configurator) => {
  enableAppState(configurator);
};
```

## Read and update a state key

`useAppState<T>(key, { defaultValue? })` returns a `[value, setValue]` tuple similar to `useState`.
The key must remain constant for the lifetime of the hook. Setting a value to `undefined` removes it
from storage.

```tsx
import { useAppState } from '@equinor/fusion-framework-react-app/state';

export function ThemeToggle() {
  const [theme, setTheme] = useAppState<'light' | 'dark'>('user.preferences.theme', {
    defaultValue: 'light',
  });
  return (
    <button type="button" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}>
      Theme: {theme}
    </button>
  );
}
```

Use functional updates when the next value depends on the previous value. The module can synchronize
updates across consumers; an updater avoids closing over a stale render value.

## State shape and key conventions

- Store serializable, JSON-compatible values; do not store functions, DOM nodes, or class instances.
- Use a descriptive stable key such as `user.preferences.theme` or `dashboard.filters`.
- Treat keys as shared contracts: separate components using one key observe the same state.
- A default value is returned immediately when no stored value is available.
- The hook uses optimistic updates so UI state can respond before persistence completes.
- State updates may trigger renders in all consumers of the same key. Keep high-churn local state in
  React state instead.
- Shared state can be visible across application sessions or tabs according to the host's configured
  state storage and synchronization behavior. Do not use it as a substitute for server-side
  authorization or conflict resolution.
- The TypeScript generic does not validate persisted data at runtime. Validate complex values when
  reading untrusted or older stored data before treating them as a trusted domain object.

The state module exposes persistence and synchronization semantics beyond this React hook. Review
the [state module documentation](../../../modules/state/README.md) before choosing storage behavior.
