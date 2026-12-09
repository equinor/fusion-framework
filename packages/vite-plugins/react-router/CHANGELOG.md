# @equinor/fusion-framework-vite-plugin-react-router

## 0.2.0-next.1

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.

## 0.2.0-next.0

### Minor Changes

- 9af4697: Wire route-module `middleware` exports into generated routes.
  
  A route module used with the routing DSL can now `export const middleware = [...]`, directly or as a re-export. The plugin imports it next to `clientLoader`, `action`, `handle`, `ErrorElement` and the other route exports, and passes it as the route's `middleware` property. Modules without a `middleware` export generate the same output as before. Ref equinor/fusion-core-tasks#2352.

### Patch Changes

- c0335a0: Inspect TypeScript/JSX route-module exports with Rolldown/Oxc without executing pages or following imports, including local aliases and quoted-source re-exports. Ignore comments, strings and type-only exports so middleware is neither invented nor silently omitted. Fail explicitly when an existing route module cannot be inspected. Use Rolldown instead of introducing an esbuild dependency in the Vite plugin.

## 0.1.7

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 0.1.6

No changes in this release.

## 0.1.6-next.0

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```

## 0.1.5

### Patch Changes

- 0ea9997: Internal: add intent comments to the DSL import scanner to satisfy `fusion-lint`. No behavior change.

## 0.1.4

### Patch Changes

- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 0.1.3

### Patch Changes

- fa4dba6: Fix catastrophic regex backtracking when scanning route modules. Route modules that contain long runs of whitespace inside unfinished `route()`, `layout()`, or DSL `import { ... }` statements could previously stall the Vite transform for seconds to minutes. Route DSL detection, transformation, and import removal behave the same as before.
  
  Resolves CodeQL `js/polynomial-redos` alerts in `react-router-plugin.ts`.

## 0.1.2

### Patch Changes

- 0d1e372: Internal: generate `src/version.ts` in each package's `prebuild` so direct builds and `prepack` no longer depend on the root install script having run. No change to the published output.

## 0.1.1

### Patch Changes

- ce443ae: Generate unique import aliases when route modules in different directories share a basename.
  
  Fixes #5601

## 0.1.0

### Minor Changes

- f7fceec: Add a dedicated Vite plugin package for compiling the Fusion React Router file-route DSL without depending on the router runtime package.
