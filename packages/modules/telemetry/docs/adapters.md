# Telemetry adapters

Adapters consume validated telemetry items produced by `@equinor/fusion-framework-module-telemetry`. The package includes console, Application Insights, and OTLP/HTTP adapters; custom adapters can extend `BaseTelemetryAdapter`.

## Console adapter

`ConsoleAdapter` is included with the telemetry package and needs no additional dependency:

```ts
import { enableTelemetry } from '@equinor/fusion-framework-module-telemetry';
import { ConsoleAdapter } from '@equinor/fusion-framework-module-telemetry/console-adapter';

enableTelemetry(configurator, {
  configure: (builder) => {
    builder.setAdapter(
      ConsoleAdapter.Identifier,
      new ConsoleAdapter({ title: 'Portal' }),
    );
  },
});
```

`ConsoleAdapterConfig` accepts an optional `title` and item `filter`. The default title is `Fusion`.

## Application Insights adapter

Install the optional peer package when importing `ApplicationInsightsAdapter`:

```sh
pnpm add @microsoft/applicationinsights-web@^3.0.0
```

Configure the required Application Insights `snippet` and optional prefix, plugins, or filter:

```ts
import { ApplicationInsightsAdapter } from '@equinor/fusion-framework-module-telemetry/application-insights-adapter';

builder.setAdapter(
  ApplicationInsightsAdapter.Identifier,
  new ApplicationInsightsAdapter({
    snippet: { config: { connectionString: 'your-connection-string' } },
    prefix: 'portal',
  }),
);
```

Avoid placing connection secrets in public source when the collector configuration contains sensitive credentials. `setAuthenticatedUserContext(userId)` is available on the adapter; pass only an approved identifier.

## OTLP/HTTP adapter

The OTLP adapter exports Fusion telemetry as OpenTelemetry log records. It does not register a global logger or tracer provider. Add the optional peers when using this adapter:

```sh
pnpm add @opentelemetry/api-logs@^0.223.0 @opentelemetry/exporter-logs-otlp-http@^0.223.0 @opentelemetry/resources@^2.11.0 @opentelemetry/sdk-logs@^0.223.0
```

```ts
import { OtlpAdapter } from '@equinor/fusion-framework-module-telemetry/otlp-adapter';

builder.setAdapter('otlp', new OtlpAdapter({
  url: 'http://localhost:4318/v1/logs',
  serviceName: 'my-app',
}));
```

`url` is the full logs signal URL. `serviceName` defaults to `fusion.telemetry`; `fallback` defaults to `false`. Construction does not contact the collector. The adapter batches up to 128 records, with a 2,048-record queue and one-second scheduled export delay. `forceFlush()` is available at explicit lifecycle boundaries and in tests; `shutdown()` flushes and releases the exporter.

Collector delivery is best effort. A full queue or abrupt process/browser shutdown can lose records. The package reports an export failure once without blocking application execution.

> [!WARNING]
> Queued records may be lost on abrupt shutdown; call `forceFlush()` at lifecycle
> boundaries when delivery matters.

## Write a custom adapter

Extend `BaseTelemetryAdapter` and implement `_processItem`. Override `_initialize` only when asynchronous setup is needed; `ITelemetryAdapter.shutdown` is optional and should release adapter-owned resources.

```ts
import {
  TelemetryLevel,
  type TelemetryItem,
} from '@equinor/fusion-framework-module-telemetry';
import { BaseTelemetryAdapter } from '@equinor/fusion-framework-module-telemetry/adapter';

class AuditAdapter extends BaseTelemetryAdapter {
  constructor() {
    super((item) => item.level >= TelemetryLevel.Information);
  }

  protected _processItem(item: TelemetryItem): void {
    // Replace this with the adapter's own approved telemetry sink.
    writeAuditRecord(item.name, item.properties);
  }
}
```

Register the instance with `builder.setAdapter(id, adapter)`. Adapter initialization is owned by the telemetry provider and occurs before it processes records.

## Fallback adapter precedence

Set `readonly fallback = true` on an `ITelemetryAdapter` to mark it as a parent fallback. If a child telemetry provider has an explicitly configured adapter, the parent skips that fallback adapter for records relayed from the child. Other parent adapters and relay filters continue to work through nested providers.

Use fallback adapters for environment-level exporters that should apply only when the child has not configured its own exporter.

> [!NOTE]
> **For experts:** An explicitly configured child adapter suppresses parent
> fallback export even if it later filters or fails to deliver a record.
