---
"@equinor/fusion-framework-module-telemetry": major
"@equinor/fusion-framework-module-analytics": major
---

Migrate OpenTelemetry integration to SDK v3 (`@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, `@opentelemetry/exporter-logs-otlp-http@^0.302.0`) and `@opentelemetry/api@^1.10.0`, removing the deprecated `@opentelemetry/api-logs` dependency.

**Breaking changes:**
- `@equinor/fusion-framework-module-telemetry`: optional OTLP adapter `peerDependencies` now require `@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, and `@opentelemetry/exporter-logs-otlp-http@^0.302.0` (and `@opentelemetry/api-logs` is no longer required).
- `@equinor/fusion-framework-module-analytics`: exported `FusionAnalyticsAdapter`, `FusionOTLPLogExporter`, and re-exported `OTLPLogExporter` now target OpenTelemetry SDK v3 and `@opentelemetry/api@^1.10.0`.

**Migration:**
- Upgrade any consumer-supplied OpenTelemetry log packages to SDK v3 (`@opentelemetry/sdk-logs@^3.1.2`, `@opentelemetry/resources@^3.1.2`, `@opentelemetry/exporter-logs-otlp-http@^0.302.0`) and `@opentelemetry/api@^1.10.0`.
- Remove `@opentelemetry/api-logs` if it was installed only for the OTLP telemetry adapter.
