# Telemetry measurements and adapter implementation

This guide covers `Measurement`, `IMeasurement`, and the custom adapter extension point in `@equinor/fusion-framework-module-telemetry`.

## Measure elapsed time

`ITelemetryProvider.measure(data)` creates an `IMeasurement` and begins timing immediately. Calling `.measure()` reports the elapsed time in milliseconds as a metric. Include outcome properties when measuring both successful and failed operations.

```ts
const measurement = modules.telemetry.measure({ name: 'data-refresh' });
try {
  await refreshData();
  measurement.measure({ properties: { outcome: 'success' } });
} catch (error) {
  measurement.measure({ properties: { outcome: 'failure' } });
  throw error;
}
```

## Measure promises and functions

`resolve(promise, options?)` returns the promise's resolved value and measures after successful resolution. `exec(fn, options?)` runs a function and measures its result. If failures should be measured, catch them at the call site and use `measure()` explicitly.

```ts
const result = await modules.telemetry
  .measure({ name: 'profile-load' })
  .resolve(loadProfile(), {
    data: (profile) => ({ properties: { hasProfile: Boolean(profile) } }),
  });
```

## Reset and clone a measurement

Call `reset()` to restart the timer and clear its measured state. `clone({ preserveStartTime: true })` creates a measurement sharing the original start time; without that option, the clone begins timing when created.

```ts
const total = modules.telemetry.measure({ name: 'batch-work' });
const item = total.clone();
await item.resolve(processNextItem());
total.measure();
```

`measure(data, { markAsMeasured: true })` prevents automatic disposal measurement. `resetStartTime: true` starts a new timing interval after a measurement.

## Automatic disposal

`Measurement` implements `Symbol.dispose`. In environments configured for explicit resource management, `using` automatically records a measurement if it has not already been marked as measured:

```ts
{
  using measurement = modules.telemetry.measure({ name: 'render-work' });
  renderView();
}
```

Ensure the TypeScript target and runtime support explicit resource management before using `using`; otherwise call `measure()` explicitly.

> [!IMPORTANT]
> Use `using` only when the target supports explicit resource management; otherwise
> call `measure()` explicitly.

## Custom adapter lifecycle

`BaseTelemetryAdapter` applies its optional filter and ensures `_processItem` runs only after adapter initialization. Override `_initialize` for asynchronous setup. Implement `ITelemetryAdapter.shutdown()` when the adapter owns resources or buffered output that must be released.

Adapters should not mutate the incoming item and should not throw an uncaught error that can disrupt application work. The provider owns adapter initialization and reports processing failures through telemetry diagnostics.
