# Roles V2 client, caching, pagination, and testing

This reference covers the `RolesClient`, custom client contract, reads, mutations, errors, and tests for `@equinor/fusion-framework-module-roles`.

## Read role assignments

`modules.roles` exposes promise-based reads for account assignments:

```ts
const [
  activeAssignments,
  claimableAssignments,
  standingAssignments,
] = await Promise.all([
  modules.roles.getActiveAccessRoleAssignments(),
  modules.roles.getConsolidatedClaimableRoleAssignments(),
  modules.roles.getConsolidatedRoleAssignments(),
]);
```

Use `hasAccessRole(names, options)` when a boolean is sufficient. `required: true` requires every supplied role; otherwise any matching role is enough. `{ assert: true }` throws `RequiredAccessRolesError` when the selected condition is false. Name matching is exact and case-sensitive.

`createAccessRoleCheck(provider, names, options?)` creates observable state for one immutable active-role predicate. Subscribe to `state$`, call `load()`, and use `refresh()` to bypass the provider cache. Call `dispose()` and unsubscribe when the state resource is no longer needed. Only the newest overlapping operation updates the state observable.

```ts
import { createAccessRoleCheck } from '@equinor/fusion-framework-module-roles';

const access = createAccessRoleCheck(
  modules.roles,
  ['Reports.Read'],
  { required: true },
);
const subscription = access.state$.subscribe((state) => {
  renderAccessState(state.hasAccessRole, state.isLoading, state.error);
});
await access.load();
subscription.unsubscribe();
access.dispose();
```

## Cache behavior

The built-in `RolesClient` caches active-access, consolidated-claimable, consolidated-role, and claim-eligibility reads for one minute through `@equinor/fusion-query`. Concurrent matching reads share an in-flight request.

Pass `{ refresh: true }` to any of the three collection reads to invalidate its cached value before loading. `hasAccessRole` accepts the same option.

Successful activation and deactivation invalidate active-access, claimable, and claim-eligibility caches. They deliberately do not invalidate consolidated-role assignments because those assignments are outside the claim/deactivation mutation scope.

> [!NOTE]
> **For experts:** Reads can remain cached for one minute after role changes made
> elsewhere; pass `{ refresh: true }` when a fresh server read is required.

## Iterate access-role pages

`modules.roles.getAccessRoles(signal?)` is a lazy async generator. It yields one page at a time, does not accumulate or prefetch the full registry, and requests the next page only when the consumer advances the iterator.

```ts
const controller = new AbortController();
for await (const page of modules.roles.getAccessRoles(controller.signal)) {
  await processPage(page);
  if (hasEnoughResults()) {
    break;
  }
}
```

Breaking the loop prevents future requests. The optional `AbortSignal` can cancel an in-flight request. Page failures reject iteration with a `RolesError`. Assignment collections remain promise-based arrays because their endpoints are not paginated.

## Provide a custom client

`RolesModuleConfigurator.setClient()` accepts an `IRolesClient` or a builder callback. The module calls `client.initialize({ resolveCurrentAccountIdentifier })` before creating the provider.

```ts
enableRoles(configurator, (builder) => {
  builder.setClient(async () => createMyRolesClient());
});
```

The resolver must be retained and called for each account-scoped operation so account switching and sign-out affect subsequent requests. Custom clients should emit one result and complete, or report failure through the observable error channel. The provider converts client observables to promises and the paginated role stream.

Direct `RolesClient` construction takes an HTTP client and account resolver:

```ts
const client = new RolesClient(httpClient, resolveCurrentAccountIdentifier);
```

The built-in client exposes protected transport, account resolver, query resources, and request helpers for extension. Mutations are not cached or retried; subscribing to a custom client's mutation observable more than once can execute it more than once.

> [!WARNING]
> Subscribe to a custom mutation observable only once per intended mutation; each subscription may send another request.

## Test with in-memory assignments

Use `@equinor/fusion-framework-module-roles/mock` when a test needs known assignment data without HTTP, authentication, or service discovery. It runs the production module initializer and provider with a static client.

```ts
import { enableRolesMock } from '@equinor/fusion-framework-module-roles/mock';

enableRolesMock(configurator, (mock) => {
  mock.setActiveAccessRoleAssignments([
    { systemName: 'Reports', accessRoleName: 'Reports.Read' },
  ]);
});
```

The mock configurator also supports `setConsolidatedClaimableRoleAssignments`, `setConsolidatedRoleAssignments`, `requireAccessRoles`, and `setClient`. Use a test-runner spy to override provider behavior that static data cannot express.

## Test the real client with generated HTTP responses

When testing account resolution, request construction, response validation, or caching, enable the regular Roles module and point service discovery at the Fusion OpenAPI mock server. The Roles V2 contract is available in the `fusion` preset:

```sh
pnpm exec fusion-mock --preset=fusion --port 4010
```

Configure the test discovery endpoint as `http://localhost:4010/@fusion-mock/discovery`, then call `enableRoles(configurator)`. Use the mock server's control API to override an operation for a failure case and reset that override between tests.

## Operational telemetry

When the telemetry module is enabled, provider operations emit `fusion.roles.<operation>.duration` with `success`, `failure`, or `cancelled` outcomes. Failures add one sanitized `fusion.roles.<operation>.failure` exception. Account, assignment, role identifiers, request arguments, and original errors are not recorded; the provider's `RolesError` behavior is unchanged.
