# `@equinor/fusion-framework-module-telemetry`

`@equinor/fusion-framework-module-telemetry` is the Fusion Framework telemetry module for events, exceptions, metrics, measurements, and operational diagnostics. Use it when a host needs to validate and route telemetry through configured adapters. It is not a replacement for application logging or a tracing SDK; OTLP support exports Fusion telemetry as log records and does not register global OpenTelemetry providers.

## Telemetry flow

```mermaid
flowchart LR
  A["Application or framework module"] --> B["TelemetryProvider"]
  B --> C["Validate telemetry item"]
  C --> D["Merge metadata and scope"]
  D --> E{"Adapter filter"}
  E -->|accepted| F["Configured adapter"]
  E -->|relay allowed| G["Parent provider"]
  F --> H["Console, Application Insights, or OTLP"]
```

Adapters receive validated items after metadata is resolved. Filters can control adapter delivery and parent relay independently.

## Install

```sh
pnpm add @equinor/fusion-framework-module-telemetry
```

## Enable telemetry

```ts
import { enableTelemetry } from '@equinor/fusion-framework-module-telemetry';
import { ConsoleAdapter } from '@equinor/fusion-framework-module-telemetry/console-adapter';

enableTelemetry(configurator, {
  configure: (builder) => {
    builder.setAdapter(ConsoleAdapter.Identifier, new ConsoleAdapter({ title: 'My app' }));
    builder.setMetadata({ appVersion: '1.0.0' });
    builder.setDefaultScope(['application']);
  },
});
```

> [!TIP]
> **For newcomers:** Start with the included `ConsoleAdapter`, add metadata and a default scope, then use `trackEvent` or `measure` from `modules.telemetry`.

## Track and measure work

```ts
import {
  TelemetryLevel,
  TelemetryType,
} from '@equinor/fusion-framework-module-telemetry';

const telemetry = modules.telemetry;
telemetry.track({
  type: TelemetryType.Event,
  name: 'report-opened',
  level: TelemetryLevel.Information,
  properties: { report: 'monthly' },
});
```

For elapsed time, `measure()` returns an `IMeasurement`. Calling `measure()` records the duration in milliseconds:

```ts
const measurement = telemetry.measure({ name: 'report-load' });
try {
  await loadReport();
  measurement.measure({ properties: { outcome: 'success' } });
} catch (error) {
  measurement.measure({ properties: { outcome: 'failure' } });
  throw error;
}
```

## Public entry points

| Import path | Main exports | Use |
|---|---|---|
| `@equinor/fusion-framework-module-telemetry` | `enableTelemetry`, `TelemetryModule`, `ITelemetryProvider`, `TelemetryConnectable`, `TelemetryConfigurator`, `StartupCapture`, `Measurement`, `TelemetryType`, `TelemetryLevel`, `TelemetryScope`, telemetry item types | Configure and emit telemetry |
| `@equinor/fusion-framework-module-telemetry/adapter` | `BaseTelemetryAdapter`, `ITelemetryAdapter` | Implement an adapter |
| `@equinor/fusion-framework-module-telemetry/console-adapter` | `ConsoleAdapter`, `ConsoleAdapterConfig` | Development output |
| `@equinor/fusion-framework-module-telemetry/application-insights-adapter` | `ApplicationInsightsAdapter` | Application Insights export |
| `@equinor/fusion-framework-module-telemetry/otlp-adapter` | `OtlpAdapter`, `OtlpAdapterOptions` | OTLP/HTTP logs export |
| `@equinor/fusion-framework-module-telemetry/schemas` | Item schemas, `parseTelemetryItem`, diagnostic types | Validate or parse telemetry |
| `@equinor/fusion-framework-module-telemetry/utils` | Operational record/handle helpers and metadata utilities | Integrate operational measurements |
| `@equinor/fusion-framework-module-telemetry/integrations` | `createHttpTelemetry`, `observeQueryTelemetry` | Optional HTTP/query instrumentation |
| `@equinor/fusion-framework-module-telemetry/mock` | `enableTelemetryMock`, `TelemetryMockConfigurator`, `MockTelemetryAdapter` | Capture records in tests |

Application Insights and OTLP adapters have optional peer dependencies. Install only the dependencies for the adapter you import; the core module and console adapter do not require them.

For HTTP or query diagnostics, import `createHttpTelemetry` or `observeQueryTelemetry` from `/integrations`. These are optional integrations; the instrumented module can operate without them.
Built-in module integrations use operational records for bounded durations and outcomes. See the operational telemetry guide for record names, privacy boundaries, and migration details.

> [!NOTE]
> **For experts:** Child providers can relay records to a parent. An explicitly configured child adapter takes precedence over parent fallback adapters; telemetry provider disposal awaits adapter shutdown.

## FAQ

### Does `enableTelemetry` configure every framework host automatically?

No. Call it when the host needs a telemetry module. Framework hosts may attach their own lifecycle records; `attachConfiguratorEvents` is mainly for custom hosts.

### How are child records sent to a parent?

Configure the child telemetry provider with `setParent`. Records pass through the child's relay filter and then the parent's adapters. Explicit child exporters take precedence over parent fallback exporters.

### Does a measurement record automatically when work fails?

`Measurement.resolve()` measures after its promise resolves. Use `try`/`catch` and call `measure()` in both outcomes when failure duration should also be recorded.

### Who flushes buffered adapters?

The telemetry module awaits `ITelemetryProvider.dispose()` during module disposal. For a standalone adapter or provider, call and await its supported `shutdown()` or `dispose()` method.

### How do I test emitted records?

Use the `/mock` entry point to capture records in process. `MockTelemetryAdapter.getItems()` reads recorded values and `waitForItem()` awaits a matching item.

## Further reading

- [Adapter setup and optional dependencies](./docs/adapters.md)
- [Configuration, metadata, filters, and provider composition](./docs/configuration-and-composition.md)
- [Measurements and custom adapters](./docs/measurements-and-adapters.md)
- [Testing telemetry](./docs/testing.md)
- [Operational telemetry integrations](./docs/operational-telemetry.md)
