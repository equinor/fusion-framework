# Feature Flag Plugins

`FeatureFlagConfigurator.addPlugin(handler)` registers a plugin factory. The factory runs during module initialization and may return an `initial` function for flags and a `connect` hook for subscriptions or persistence.

Plugins are ordered by `order` (ascending) before their initial flags are collected. Duplicate flag keys produce a warning; a later plugin's value overrides an earlier one.

> [!NOTE]
> **For experts:** Return a teardown function or RxJS `Subscription` from `connect` so provider disposal can release plugin-owned subscriptions.

## Local storage

`createLocalStoragePlugin(flags, options?)` reads and persists toggled state using browser storage. The default storage is `localStorage`; set `options.type` to `'session'` for `sessionStorage`. `options.name` namespaces the storage key.

```ts
builder.addPlugin(
  createLocalStoragePlugin([
    { key: 'dark-mode', title: 'Dark mode', enabled: false },
  ]),
);
```

The initial flag metadata comes from the supplied flag list; a stored value overrides its `enabled` value.

## URL toggles

`createUrlPlugin(features, options?)` allows only the listed flags to be toggled from query parameters. It requires the navigation module. A present key enables a flag for truthy values; `"0"` and `"false"` disable it. `options.isFeatureEnabled` can provide a custom parser.

```ts
builder.addPlugin(createUrlPlugin(['beta-search']));
```

The current URL is read at initialization and navigation changes are observed for later toggles.

## Custom sources

There is no built-in API plugin in the current `/plugins` entry point. For a remote source or other behavior, register a `FeatureFlagPluginConfigCallback` with `addPlugin`:

```ts
import type { FeatureFlagPluginConfigCallback } from '@equinor/fusion-framework-module-feature-flag';

const customPlugin: FeatureFlagPluginConfigCallback = async () => ({
  initial: async () => [{ key: 'remote-flag', enabled: true }],
});

enableFeatureFlagging(configurator, (builder) => {
  builder.addPlugin(customPlugin);
});
```

A custom plugin may also return `connect({ provider })` to observe provider changes. The provider API includes `onFeatureToggle`, `toggleFeature`, `toggleFeatures`, `setFeatures`, and `features$`.
