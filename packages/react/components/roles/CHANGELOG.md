# @equinor/fusion-framework-react-components-roles

## 0.3.1-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-roles@0.4.4-next.0

## 0.3.0

### Minor Changes

- 17c063a: Role cards, the claim dialog, the claimable-role view and compact role rows now use EDS CSS custom properties (`var(--eds-color-…)` and `var(--eds-elevation-low)`) instead of hard-coded colours, so they follow the active EDS colour scheme, including dark mode.
  
  Roles accepts `@equinor/fusion-react-errorboundary` 3.x as well as 2.x; existing hosts do not need to upgrade that peer.
  
  **Breaking:** the host must load `@equinor/eds-tokens/css/variables`. There are no literal colour fallbacks, so without the stylesheet the compact-row indicators lose their active and inactive colours. This package is pre-1.0, so the breaking change is released as a minor version, which `^0.2` ranges don't pick up. The dev portal already loads the stylesheet.
  
  **Migration:** add `@equinor/eds-tokens` (^2.0.0) to the host and import its CSS variables once at the app or portal entry point:
  
  ```ts
  import '@equinor/eds-tokens/css/variables';
  ```
  
  Refs equinor/fusion-core-tasks#2755

## 0.2.4

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 0.2.3

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-roles@0.4.0

## 0.2.3-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 0.2.3-next.0

### Patch Changes

- Updated dependencies [f150ff4]
  - @equinor/fusion-framework-module-roles@0.4.0-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 0.2.2

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 0.2.1

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959
- 0d1e372: Import `styled` as a named export from `styled-components`. The default import resolves to the CommonJS module object under native Node ESM, which left `styled.div` undefined; the named export works for bundlers and Node alike.

## 0.2.0

### Minor Changes

- 3bc308d: Allow a custom fallback for required-access-role failures in `AccessRoleBoundary` and `RolesProvider`.
  
  Pass `fallbackRender` or `FallbackComponent` (both receive `{ error, resetErrorBoundary }`) to replace the built-in recovery UI. `fallbackRender` takes precedence when both are provided. Unrelated errors are still rethrown to the outer error boundary, and behavior is unchanged when neither prop is set. Adds the `AccessRoleBoundaryFallbackProps` type export.

## 0.1.2

### Patch Changes

- 43bc1f0: Add an end-to-end Roles V2 adoption guide covering production configuration, active-only and claim-capable React flows, component tests, persona-aware HTTP mocks, Playwright identity, recovery failures, and trusted backend authorization boundaries.
  
  Refs https://github.com/equinor/fusion-core-tasks/issues/2102
- 679b588: Preserve confirmed access denial and required role names when optional role recovery metadata is unavailable, with an independent retry for recovery details.
  
  Fixes: https://github.com/equinor/fusion-core-tasks/issues/2103
- Updated dependencies [43bc1f0]
- Updated dependencies [e1fab9c]
  - @equinor/fusion-framework-module-roles@0.3.0

## 0.1.1

### Patch Changes

- f0e9cc0: Internal: use the workspace Playwright catalog so all packages resolve a single compatible version.

## 0.1.0

### Minor Changes

- e54d1ef: Introduce the initial release of `@equinor/fusion-framework-react-components-roles` for Roles V2
  overviews and required-access recovery. Enable the Roles module and mount the React `RolesProvider`
  inside its Fusion module context, then render `RolesView` or consume
  `useActiveAccessRoleAssignments`, `useClaimableRoleAssignments`, and
  `useRoleAssignments`.
  There is no previously published React roles package to upgrade.
  
  `RolesView` offers application cards or compact Claimable, Active, and Expired tabs. Compact expiry
  shortcuts show the three newest eligible assignments from the previous seven days; additional
  assignments remain in Claimable. Activation failures remain visible with preserved audit input,
  including during in-place expiry recovery.
  Background refreshes retain open dialogs and audit input. Invalid expiration metadata is displayed
  separately from missing expiration while retaining browser-local date presentation.
  Active assignment keys include complete scope metadata and distinguish duplicate rows, preserving
  cards and compact rows as collections change.
  The activation dialog labels a one-hour duration as “1 hour” and uses “hours” for longer durations.
  
  Hooks share collection loading, mutation state, and refresh. Mutations take claimable assignment IDs
  and reject on mutation failure, while later refresh failures are reported by collection state.
  Collection reload promises resolve on load errors but reject on store disposal.
  Replacing the module provider resets the React scope, including collections and recovery history.
  
  `AccessRoleBoundary` checks required access-role names before mounting children and recovers missing-role
  errors through the original module provider. Changed requirements or providers trigger another check;
  the gate is not continuous authorization and does not replace backend access enforcement.
  
  Add `useRoleAssignments`, the authoritative source for standing, non-claimable
  assignment state. Active-access `assignmentType` cannot reliably distinguish this standing grant
  from an activated claim, so `RolesView`'s Active tab and compact "Active" tab now render assigned
  access from `useRoleAssignments` rather than inferring it from active-access
  assignments. Roles V2 never calls these assignments permanent, and the UI labels them "Assigned
  roles" rather than "Permanent roles". They carry no `isActive` flag; the compact view computes
  current effectiveness from `validFrom`/`validTo`.
  
  Internal: run component tests with standalone Vitest Chromium configuration instead of the
  app-test plugin, keeping the roles package independent of the CLI and dev portal build graph.

### Patch Changes

- Updated dependencies [e54d1ef]
  - @equinor/fusion-framework-module-roles@0.2.0
