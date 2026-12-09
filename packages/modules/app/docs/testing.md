# App Module Testing

Import `MockAppClient` from `@equinor/fusion-framework-module-app/mock` to serve one app's manifest and configuration locally rather than contacting the app service. The real `AppClient` backs all other requests, including other app keys, tagged requests, builds, and settings.

```ts
import { enableAppModule } from '@equinor/fusion-framework-module-app';
import { MockAppClient } from '@equinor/fusion-framework-module-app/mock';

enableAppModule(configurator, (builder) => {
  builder.setClient(async ({ requireInstance }) => {
    const http = await requireInstance('http');
    return new MockAppClient(http.createClient('apps'), manifest, config);
  });
});
```

`getAppManifest` resolves locally only for `manifest.appKey` when the request has no `tag`. `getAppConfig` resolves for `manifest.appKey` when `tag` is absent or equals `manifest.build.version`. Other app keys, tags, or request shapes fall through to the real client.

For application-level tests, `@equinor/fusion-framework-app/mock` builds on the same client and provides `mockAppModules`; see the [application package testing guide](../../app/docs/testing.md).
