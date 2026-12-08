# Context Module Testing

`@equinor/fusion-framework-module-context/mock` exports `enableContextMock`, an in-memory source for seeded context items. The real `ContextProvider` behavior—validation, resolution, and parent-context propagation—still runs.

```ts
import { enableContextMock } from '@equinor/fusion-framework-module-context/mock';

enableContextMock(configurator, (mock) => {
  mock.setCurrentContext({
    id: 'my-project',
    type: { id: 'ProjectMaster' },
    value: {},
  });
});
```

The pool starts empty and no current context is selected. Querying an empty pool returns no items; resolving an unseeded id fails with an error identifying the id and available seeding methods. Related-context lookup uses the seeded pool, excludes the source item, and filters by requested type.

`setCurrentContext` seeds and selects an item for initial app resolution; `setContexts` only seeds items. `addContext` and `setRelatedContexts` provide additional context-oriented setup. `setResolver` is the low-level escape hatch for custom `resolveContext` behavior.

When used with `@equinor/fusion-framework/mock`, seed through `configurator.context`. This uses the same context mock configurator.

## Mock context data or mock HTTP?

Use `enableContextMock` to seed known context records without involving transport. To exercise the real services/HTTP pipeline, intercept HTTP with `configurator.http.addMiddleware(...)` and optionally use `createOpenApiMockMiddleware` from `@equinor/fusion-framework-module-http/mock`.

The optional `@equinor/fusion-framework-module-context/mock/fixtures` entry point exports `createContextItemFactory` and `createContextItems`. It uses `@faker-js/faker`, which is required only when importing that fixture entry point.

```ts
import { enableContextMock } from '@equinor/fusion-framework-module-context/mock';
import { createContextItems } from '@equinor/fusion-framework-module-context/mock/fixtures';

const [project, contract] = createContextItems([
  { type: 'ProjectMaster' },
  { type: 'Contract', parentTypeIds: ['ProjectMaster'] },
]);

enableContextMock(configurator, (mock) => {
  mock.setContexts([project, contract]);
  mock.setCurrentContext(project);
});
```
