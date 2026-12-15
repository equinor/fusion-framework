# @equinor/fusion-framework-module-roles

## 0.4.4-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-telemetry@9.0.2-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.4-next.0
  - @equinor/fusion-query@7.0.10-next.0
  - @equinor/fusion-framework-module-msal@12.1.3-next.0
  - @equinor/fusion-framework-module-http@9.0.1-next.0
  - @equinor/fusion-services@0.3.7-next.0

## 0.4.3

### Patch Changes

- Updated dependencies [0e01ec4]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-observable@9.3.0
  - @equinor/fusion-framework-module-telemetry@9.0.0

## 0.4.2

### Patch Changes

- Updated dependencies [b344e3f]
- Updated dependencies [f317616]
  - @equinor/fusion-framework-module-http@9.0.0

## 0.4.1

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 0.4.0

### Minor Changes

- e5180fc: Report Roles operations as timed operational records. Each operation records one
  `fusion.roles.<operation>.duration` metric, for example
  `fusion.roles.get-access-roles.duration`, with a `success`, `failure` or `cancelled`
  outcome. Aborting `getAccessRoles` and a listener cancelling activation are cancellations;
  failures add one sanitized `.failure` exception. Thrown `RolesError` values are unchanged.
  The `RolesProvider` constructor still accepts a telemetry dependency that implements only
  `trackEvent` and `trackException`; operational records need `track`, so such a provider
  records nothing.
  
  **Migration:** the `RolesProvider.<operation>` debug events and failure exceptions are
  replaced by these records. Failure records no longer carry the original error as a cause;
  read the thrown `RolesError` locally when the cause is needed.
  
  Ref: #5804.

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-msal@12.1.0
  - @equinor/fusion-framework-module-service-discovery@10.3.0
  - @equinor/fusion-framework-module-telemetry@8.0.0
  - @equinor/fusion-framework-module@6.2.0

## 0.4.0-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0
  - @equinor/fusion-query@7.0.8-next.0

## 0.4.0-next.0

### Minor Changes

- f150ff4: Report Roles operations as timed operational records. Each operation records one
  `fusion.roles.<operation>.duration` metric, for example
  `fusion.roles.get-access-roles.duration`, with a `success`, `failure` or `cancelled`
  outcome. Aborting `getAccessRoles` and a listener cancelling activation are cancellations;
  failures add one sanitized `.failure` exception. Thrown `RolesError` values are unchanged.
  The `RolesProvider` constructor still accepts a telemetry dependency that implements only
  `trackEvent` and `trackException`; operational records need `track`, so such a provider
  records nothing.
  
  **Migration:** the `RolesProvider.<operation>` debug events and failure exceptions are
  replaced by these records. Failure records no longer carry the original error as a cause;
  read the thrown `RolesError` locally when the cause is needed.
  
  Ref: #5804.

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
- Updated dependencies [6d7f155]
  - @equinor/fusion-framework-module-event@6.1.4-next.0
  - @equinor/fusion-framework-module-http@8.1.5-next.0
  - @equinor/fusion-framework-module-msal@12.1.0-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.0-next.0
  - @equinor/fusion-framework-module-telemetry@8.0.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0
  - @equinor/fusion-services@0.3.4-next.0

## 0.3.2

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 0.3.1

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [78aa819]
  - @equinor/fusion-framework-module-telemetry@7.2.0

## 0.3.0

### Minor Changes

- e1fab9c: Add `createAccessRoleCheck` for reusable observable active-role state and cache-bypassing refreshes backed by `IRolesProvider.hasAccessRole`.
  
  Implements equinor/fusion-core-tasks#2101.

### Patch Changes

- 43bc1f0: Add an end-to-end Roles V2 adoption guide covering production configuration, active-only and claim-capable React flows, component tests, persona-aware HTTP mocks, Playwright identity, recovery failures, and trusted backend authorization boundaries.
  
  Refs https://github.com/equinor/fusion-core-tasks/issues/2102

## 0.2.2

### Patch Changes

- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-module-msal@12.0.0

## 0.2.1

### Patch Changes

- e026972: Internal: clarify pagination and claimable-role matching intent for source lint compliance; no public API changes.

## 0.2.0

### Minor Changes

- e54d1ef: Add a first-class Fusion Framework module for showing active and claimable Roles V2 assignments,
  claiming a role, checking active roles and claim eligibility, and requiring roles before bootstrap
  through an authenticated, service-discovery-backed provider. The configurator creates the default
  client and module initialization supplies its current-account resolver. The provider emits a
  typed, cancelable role-claim event before activation and records privacy-safe operation telemetry
  when those modules are enabled. Built-in reads use account-isolated Fusion Query caching and
  refresh after a successful claim. Typed Roles, required-role, and claim errors support reliable
  consumer error handling. A `/mock` entry point seeds in-memory role and claim data while exercising
  the production initializer and provider.
  
  Client operations use cold RxJS observables, including single-page access-role responses.
  The provider exposes Promises for unpaged operations and converts access-role page observables
  into a lazy async iterator: consumers control page
  requests and memory use, can stop early, and can abort in-flight requests. Required-role lookups
  coordinate parallel requests so failures cancel sibling work rather than leaving unhandled rejections.
  
  Add role deactivation and explicit read-cache refresh options. Required-role errors support
  cross-bundle recognition and carry recovery operations; hosts can inspect required-role existence,
  descriptions, and claimable assignments even after application initialization fails.
  Await authentication initialization during configuration so failures propagate immediately,
  while checking the currently selected account only when a role operation executes.
  
  Add `getConsolidatedRoleAssignments`, the authoritative source for standing, non-claimable
  assignment state read from `/consolidated-role-assignments`. Active-access `assignmentType` cannot
  reliably distinguish this standing grant from an activated claim, so `getConsolidatedRoleAssignments`
  reads that consolidated endpoint directly instead. Roles V2 never calls these assignments permanent
  — they may still be validity-bounded. This read is cached alongside active-access and claimable reads
  but is deliberately excluded from cache invalidation after a claim or deactivation, since those
  assignments are outside the scope of those mutations.
  
  Rename the read methods to `getActiveAccessRoleAssignments`, `getConsolidatedClaimableRoleAssignments`,
  and `getConsolidatedRoleAssignments`, and the mutation methods to `activateClaimableRoleAssignment`
  and `deactivateClaimableRoleAssignment`, matching their Roles V2 endpoints and inputs. Mutation
  inputs now use `assignmentId` instead of `roleId`.
  
  Align name-only access and recovery checks with Roles V2 backend authorization semantics. Only
  global active assignments satisfy `hasAccessRole`, and recovery exposes only global claimable
  assignments that are inactive and inside their validity window. Claimability checks follow every
  assignment page. Activation now requires the backend's validated reason and 1–24 hour integer
  duration.
  
  Related to #5449.
