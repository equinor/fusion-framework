# Test telemetry with the mock adapter

`@equinor/fusion-framework-module-telemetry/mock` records telemetry items in memory while using the production `TelemetryProvider`, item validation, metadata, scopes, filters, and parent-provider behavior.

## Enable the mock

```ts
import {
  enableTelemetryMock,
  type MockTelemetryAdapter,
} from '@equinor/fusion-framework-module-telemetry/mock';

let recorder: MockTelemetryAdapter | undefined;
enableTelemetryMock(configurator, (builder) => {
  recorder = builder.adapter;
});
```

After the configured module set is initialized and the application action has run, assert on a recorded item:

```ts
const item = await recorder?.waitForItem('report-opened');
expect(item?.properties?.section).toBe('header');
```

`MockTelemetryAdapter.getItems(matcher?)` reads existing items synchronously. `waitForItem(matcher, options?)` resolves immediately for an existing match or waits for the next one; `options` accepts a timeout or `AbortSignal`.

## Manual composition

Use `TelemetryMockConfigurator` directly when a test needs access to its recorder without a builder callback:

```ts
import { TelemetryMockConfigurator } from '@equinor/fusion-framework-module-telemetry/mock';

const telemetry = new TelemetryMockConfigurator();
const recorder = telemetry.adapter;
```

`enableTelemetryMock` registers the mock module with a fresh adapter by default. Each configurator owns its recorder, so independent tests do not share recorded items.

The mock package has no test-runner dependency. Use Vitest, Jest, or another runner for assertions and spies.
