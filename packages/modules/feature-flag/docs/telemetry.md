# Feature Flag Operational Telemetry

When host telemetry is registered, each `toggleFeature` or `toggleFeatures` call reports one `fusion.feature-flag.toggle` outcome with `requested`, `applied`, `rejected`, and `cancelled` counts.

Unregistered or read-only flags are rejected. Event listeners can veto toggles; a bulk operation whose applicable flags are all vetoed is cancelled. Bulk toggle behavior remains latest-only, and work superseded while awaiting listeners is counted as cancelled. Toggles still awaiting listeners when the module is disposed are cancelled with reason `disposed`.

Reads such as `hasFeature`, `getFeature`, and `getFeatures` are not recorded. Feature keys and values are not exported. The provider releases plugin connections during disposal. See [Operational telemetry](../../telemetry/docs/operational-telemetry.md).
