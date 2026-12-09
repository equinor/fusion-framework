# `@equinor/fusion-framework-module-feature-flag`

Fusion Framework module for defining, reading, and toggling typed feature flags. Plugins supply initial flags and can persist or react to changes.

Use this package when a feature's availability must be controlled at runtime. Do not treat client-side flags as authorization: enforce security-sensitive access on the server as well.

```mermaid
flowchart LR
  setup["enableFeatureFlagging"] --> builder["FeatureFlagConfigurator"]
  builder --> plugins["Registered plugins"]
  plugins --> initial["Initial flags"]
  initial --> provider["FeatureFlagProvider"]
  provider --> read["features and features$"]
  provider --> toggle["toggleFeature(s)"]
  toggle --> plugins
  toggle --> event["Optional framework events"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-module-feature-flag
```

## Quick start

```ts
import { enableFeatureFlagging } from '@equinor/fusion-framework-module-feature-flag';
import { createLocalStoragePlugin } from '@equinor/fusion-framework-module-feature-flag/plugins';

export const configure = (configurator) => {
  enableFeatureFlagging(configurator, (builder) => {
    builder.addPlugin(
      createLocalStoragePlugin([
        { key: 'dark-mode', title: 'Dark mode', enabled: false },
      ]),
    );
  });
};
```

Read and toggle after initialization:

```ts
const flags = modules.featureFlag;
if (flags.getFeature('dark-mode')?.enabled) {
  applyDarkTheme();
}
await flags.toggleFeature({ key: 'dark-mode', enabled: true });
```

The provider exposes `features` and `features$`, `getFeature`, `getFeatures`, `hasFeature`, `toggleFeature`, `toggleFeatures`, `setFeatures`, and `onFeatureToggle`.

| Method or property | Behavior |
|---|---|
| `getFeature(key)` / `hasFeature(key)` | Read one registered flag or check that it exists. |
| `getFeatures(predicate)` | Return flags matching a predicate. |
| `features$` | Observe the current flag map. |
| `toggleFeature({ key, enabled })` | Request one enabled-state change. |
| `toggleFeatures(items)` | Request several changes; toggle events may veto them. |
| `setFeatures(items)` | Replace the provider's registered feature set. |

Each `IFeatureFlag` has a unique `key` and optional `title`, `description`, `source`, `readonly`, `enabled`, and typed `value`. `readonly: true` prevents toggling. Flags are client-side behavior controls, not security boundaries.

> [!TIP]
> **For newcomers:** Add one plugin during configuration, then read a flag with `modules.featureFlag.getFeature('key')`.

## Built-in plugins and exports

| Import path | Export | Purpose |
|---|---|---|
| `@equinor/fusion-framework-module-feature-flag` | `enableFeatureFlagging`, `FeatureFlagConfigurator`, `FeatureFlagProvider`, `IFeatureFlag`, `FeatureFlagPlugin` | Configure and consume flags. |
| `/plugins` | `createLocalStoragePlugin` | Load initial flags and persist enabled state in local or session storage. |
| `/plugins` | `createUrlPlugin` | Toggle an allow-list of flags from URL query parameters; requires navigation. |
| `/selectors` | `filterFeatures`, `findFeature` | Select flag arrays or one flag from `features$`. |
| `/mock` | `enableFeatureFlagMock`, `FeatureFlagMockConfigurator` | Seed flags in memory for tests. |

There is no built-in remote API plugin in the current `/plugins` entry point. Register a custom plugin through `FeatureFlagConfigurator.addPlugin`; see [Plugin lifecycle and custom sources](./docs/plugins.md).

## Compose local and URL behavior

`createLocalStoragePlugin` preserves enabled state between page loads using `localStorage` by default; `type: 'session'` selects `sessionStorage`. `createUrlPlugin` is an explicit allow-list and requires the navigation module:

```ts
import { enableFeatureFlagging } from '@equinor/fusion-framework-module-feature-flag';
import { createUrlPlugin } from '@equinor/fusion-framework-module-feature-flag/plugins';

enableFeatureFlagging(configurator, (builder) => {
  builder.addPlugin(createUrlPlugin(['beta-search']));
});
```

The URL plugin reads `?beta-search=true` as enabled and treats `"0"` or `"false"` as disabled. A custom `isFeatureEnabled` callback can change the parsing rule; see [Plugin details](./docs/plugins.md).

> [!NOTE]
> **For experts:** Plugins are ordered sources. Later initial values with duplicate keys override earlier ones; keep plugin ordering and key ownership deliberate.

## FAQ

### What happens when no plugin is configured?

The provider starts with an empty `features` map. No flags are assumed.

### Can a URL toggle any flag?

No. `createUrlPlugin` accepts an explicit list of flag keys or flag objects. It also requires the navigation module.

### How are conflicting initial flags resolved?

Plugins are ordered by `order` (lower values first). Duplicate keys warn, and a later plugin's value overrides an earlier one.

### What happens when a toggle is vetoed?

The optional `onFeatureFlagToggle` framework event is cancelable. A veto prevents that flag from being applied; details are in [Testing and events](./docs/testing.md).

### How do I test without browser storage?

Use `enableFeatureFlagMock` from `/mock` to seed flags in memory and exercise the real provider; see [Testing](./docs/testing.md).

## Further reading

- [Plugins and custom sources](./docs/plugins.md)
- [Testing, selectors, and events](./docs/testing.md)
- [Operational telemetry](./docs/telemetry.md)
