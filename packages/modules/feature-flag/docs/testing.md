# Feature Flag Testing

Import `enableFeatureFlagMock` from `@equinor/fusion-framework-module-feature-flag/mock` to seed feature flags in memory without `localStorage` or URL dependencies. The real `FeatureFlagProvider`, toggle flow, and subscriptions still run.

```ts
import { enableFeatureFlagMock } from '@equinor/fusion-framework-module-feature-flag/mock';

enableFeatureFlagMock(configurator, (mock) => {
  mock.setFeatures([
    { key: 'dark-mode', enabled: true },
    { key: 'beta-search', enabled: false },
  ]);
});
```

The mock begins with no flags. `setFeatures` seeds several flags; `addFeature` adds or replaces one flag by key. Toggling a seeded flag uses the real provider.

## Observe flags

The provider exposes `features$`, an observable map of all current flags. Use `findFeature` to observe one key and `filterFeatures` to select flags by predicate:

```ts
import { findFeature, filterFeatures } from '@equinor/fusion-framework-module-feature-flag/selectors';

const darkMode$ = modules.featureFlag.features$.pipe(findFeature('dark-mode'));
const enabledFlags$ = modules.featureFlag.features$.pipe(
  filterFeatures((feature) => feature.enabled === true),
);
```

`findFeature` does not re-emit unless the selected flag changes according to its comparator. `filterFeatures` emits the selected array for each feature-map update.

## Events

When the event module is present, `onFeatureFlagToggle` is dispatched before each change and is cancelable. `onFeatureFlagsToggled` is emitted after provider state changes. The provider's `onFeatureToggle` callback observes enabled-state changes and returns a teardown function.
