# AG Grid Testing and Compatibility Telemetry

## Suppress the expected license banner in tests

Without a license key, AG Grid Enterprise logs a missing-license banner through `console.error` on grid mount. Import `suppressAgGridLicenseBanner` from the package's `/testing` subpath once in the test setup file to filter only that banner:

```ts
import { suppressAgGridLicenseBanner } from '@equinor/fusion-framework-module-ag-grid/testing';

suppressAgGridLicenseBanner();
```

This helper is for tests only. A running application should configure a real license key using `enableAgGrid` and `setLicenseKey`.

## Legacy `add()` compatibility telemetry

`IAgGridProvider` is telemetry-connectable. The provider obtains a shared handle through `telemetry.scope('ag-grid')`, with a lazy factory fallback for older custom providers, and disconnects it on teardown.

The compatibility shim patches a legacy Set-style `add()` onto AG Grid's shared Map-shaped `agStyleInjectionState.grids` when it is missing. Installing the patch alone records nothing. When host telemetry exists, the first call to that patched method in each host lifecycle emits one `fusion.ag-grid.legacy-add` warning event with the standard operational diagnostic envelope.

The event contains no grid keys, DOM references, or theme data. The patched method still sets the key to `true` and returns the map, even if telemetry fails. Without telemetry or after module disposal, it records nothing. A patch installed by an older Fusion AG Grid version cannot be observed.
