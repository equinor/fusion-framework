# App Module Lifecycle Telemetry

`AppModuleProvider` connects to host telemetry after initialization. Each app owns a child scope; stage observers remain local, while timing, safe identity, and disposal use the shared telemetry implementation.

When the host registers telemetry, each attempted stage reports one `fusion.app.<stage>.duration` outcome. Stages are `load-manifest`, `load-config`, `load-settings`, `update-settings`, `import`, `load`, and `unload` when the app is replaced or cleared.

`load` measures each `initialize()` subscription. It reports the result, failure, or `cancelled` when the caller unsubscribes first. Other cancellation reasons include `superseded`, `unloaded`, and `disposed`. A teardown that throws reports a failed `unload`.

Records contain only validated `appKey` and `appVersion`. Manifests, configuration, settings, URLs, and original error messages are not exported. A replaced app stops load reporting immediately, even while asynchronous teardown is pending; the separately owned `unload` measurement finishes when teardown settles.

Telemetry is connected after initialization and is never awaited, so loading results, errors, and cancellation behavior remain unchanged. Exclude these records with a telemetry adapter or relay filter on `diagnostic.module === 'app'`. See [Operational telemetry](../../telemetry/docs/operational-telemetry.md).
