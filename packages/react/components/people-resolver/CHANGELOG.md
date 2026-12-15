# @equinor/fusion-framework-react-components-people-provider

## 2.0.12-next.0

### Patch Changes

- @equinor/fusion-framework-module-services@8.2.3-next.0
  - @equinor/fusion-framework-react@9.0.7-next.0
  - @equinor/fusion-query@7.0.10-next.0

## 2.0.11

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187
- c374baf: Clarify that `PersonController.getPhoto` takes named Azure ID/UPN identifiers, not full person data. Document UPN-to-Azure-ID resolution, the shared Azure-ID-keyed photo cache, and Azure ID precedence when both identifiers are supplied. No API or runtime behavior changes.
  
  Fixes #5088.

## 2.0.10

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-services@8.2.0

## 2.0.10-next.0

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
  - @equinor/fusion-query@7.0.8-next.0

## 2.0.9

### Patch Changes

- dd359f8: Internal: suppress the Biome 2.6 `noComponentHookFactories` rule for the intentional component factory in `makeResolver`. Runtime behavior is unchanged.

## 2.0.9-next.0

### Patch Changes

- Updated dependencies [f150ff4]
  - @equinor/fusion-framework-module-services@8.2.0-next.0
  - @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 2.0.8

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.

## 2.0.7

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 2.0.6

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 2.0.5

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 2.0.4

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` `no-todo-without-issue` warning by referencing tracking issue #5088.
- 80c3e4a: Internal: align source filenames with their exports (`PeopleResolver.tsx` → `PeopleResolverComponent.tsx`, `makeResolver.tsx` → `make-resolver.tsx`) while preserving existing public entrypoints; no public API changes.
- 80c3e4a: Internal: add intent comments to `.pipe()` operator chains in `PersonController.ts` and `create-resolver.ts`, replacing several non-functional placeholder comments with meaningful ones, to satisfy the `require-intent-comment/rxjs` lint rule. No functional change.
- 80c3e4a: Internal: add missing TSDoc comments to `PeopleResolverComponent`, `PeopleResolverProvider`, and to the `PersonController` class, its constructor, and its public/protected methods, to satisfy the `require-tsdoc`/`require-component-tsdoc` lint rules. No functional change.
- 80c3e4a: Internal: add intent comments to control-flow statements and iterator calls in `PeopleResolver.tsx`, `PeopleResolverProvider.tsx`, and `create-resolver.ts` to satisfy the `require-intent-comment/flow` and `require-intent-comment/iterators` lint rules. No functional change.
- 80c3e4a: Internal: added intent comments to control-flow and RxJS iterator constructs
  in `PersonController.ts`, satisfying the `require-intent-comment` lint rule.
  No behavior change.
- 80c3e4a: Internal: add missing intent comments for `as`/`as unknown as` type assertions and inline separate re-exports at their definition site, per `fusion-lint`'s `require-intent-comment/type-assertion` and `no-separate-export` rules. No behavior changes.

## 2.0.3

### Patch Changes

- 033f11d: Update the dev portal and people provider packages to use the latest person components.
  - Update the dev portal and people provider packages to use `@equinor/fusion-wc-person` 3.5.5.
  - Pull in the latest person component fixes without changing either package API.

## 2.0.2

### Patch Changes

- 71a7131: Internal: update @equinor/fusion-wc-person dependency to version 3.5.3.

## 2.0.1

### Patch Changes

- ed3786d: Internal: update `@equinor/fusion-wc-person` from `^3.4.0` to `^3.4.1` for the development and people provider packages; no public API changes.

## 2.0.0

### Major Changes

- abffa53: Major version bump for Fusion Framework React 19 release.

  All packages are bumped to the next major version as part of the React 19 upgrade. This release drops support for React versions below 18 and includes breaking changes across the framework.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React Router upgraded from v6 to v7
  - Navigation module refactored with new history API
  - `renderComponent` and `renderApp` now use `createRoot` API

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading
  - Replace `NavigationProvider.createRouter()` with `@equinor/fusion-framework-react-router`
  - See individual package changelogs for package-specific migration steps

- abffa53: Require React 18+ as peer dependency. React 17 is no longer supported.

  **Migration:** Update your application to React 18+ to continue using these packages.

  Closes https://github.com/equinor/fusion-framework/issues/3504

- abffa53: Upgrade to React 19 and remove support for React versions lower than 18.

  **Breaking changes:**
  - Peer dependencies now require React 18 or 19 (`^18.0.0 || ^19.0.0`)
  - React 16 and 17 are no longer supported
  - Dev dependencies upgraded to React 19.2.1 and @types/react 19.2.7

  **Migration:**
  - Update your React version to 18.0.0 or higher before upgrading these packages
  - If using React 16 or 17, upgrade to React 18 or 19 first

  Closes https://github.com/equinor/fusion-framework/issues/3504

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module-services@8.0.0
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-react-module@4.0.0
  - @equinor/fusion-query@7.0.0

## 1.6.3

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module-services@7.2.1
  - @equinor/fusion-framework-react@7.4.20
  - @equinor/fusion-framework-react-module@3.1.14
  - @equinor/fusion-query@6.0.4

## 1.6.2

### Patch Changes

- [#4143](https://github.com/equinor/fusion-framework/pull/4143) [`e38face`](https://github.com/equinor/fusion-framework/commit/e38facee6d29f1d93cdc08fe90aba3369335d522) Thanks [@eikeland](https://github.com/eikeland)! - Internal: update `@equinor/fusion-wc-person` to `3.4.0` in development dependencies for dev portal and people provider packages; no public API changes.

## 1.6.1

### Patch Changes

- [#4120](https://github.com/equinor/fusion-framework/pull/4120) [`e8438fd`](https://github.com/equinor/fusion-framework/commit/e8438fdfe3d89b0135ef914068a75307f83ddd08) Thanks [@eikeland](https://github.com/eikeland)! - Fix web component type compatibility by updating `@equinor/fusion-wc-person` to 3.3.1.

## 1.6.0

### Minor Changes

- [#4095](https://github.com/equinor/fusion-framework/pull/4095) [`f09b26f`](https://github.com/equinor/fusion-framework/commit/f09b26f100a94bf3c841be9830525aa2c734b180) Thanks [@eikeland](https://github.com/eikeland)! - Add `suggest` and `resolve` methods to People API client for improved people picker functionality.

  The People service now supports:
  - **suggest**: Autocomplete/typeahead for people picker with optional system account filtering
  - **resolve**: Batch resolution of person identifiers to full person objects

  ```typescript
  // Suggest people based on search query
  const suggestions = await peopleClient.suggest("json$", {
    method: "POST",
    body: JSON.stringify({
      queryString: "john",
      types: ["Person", "SystemAccount"],
    }),
  });

  // Resolve multiple person identifiers
  const resolved = await peopleClient.resolve("json$", {
    method: "POST",
    body: JSON.stringify({
      identifiers: ["user1@example.com", "user2@example.com"],
    }),
  });
  ```

  The React people-resolver component has been updated to leverage these new endpoints with built-in query caching.
  A cookbook example is also available demonstrating the integration using the new PeoplePicker and PeopleViewer components in the app-react-people cookbook.

### Patch Changes

- Updated dependencies [[`f09b26f`](https://github.com/equinor/fusion-framework/commit/f09b26f100a94bf3c841be9830525aa2c734b180)]:
  - @equinor/fusion-framework-module-services@7.2.0

## 1.5.25

### Patch Changes

- [#3542](https://github.com/equinor/fusion-framework/pull/3542) [`2d4fd18`](https://github.com/equinor/fusion-framework/commit/2d4fd18394e8545b4616140a93a369d5ae77ccbc) Thanks [@eikeland](https://github.com/eikeland)! - Updated person component dependencies for improved functionality and bug fixes.
  - Updated `@equinor/fusion-react-person` from `^0.10.3` to `^0.10.10` in app-react-people cookbook
  - Updated `@equinor/fusion-wc-person` from `^3.1.8` to `^3.2.4` in dev-portal and people-resolver packages

## 1.5.24

### Patch Changes

- Updated dependencies [[`d3bcafe`](https://github.com/equinor/fusion-framework/commit/d3bcafed8b8c5a02ebe68693588cb376ed5e1b0e)]:
  - @equinor/fusion-query@6.0.0

## 1.5.23

### Patch Changes

- [#3446](https://github.com/equinor/fusion-framework/pull/3446) [`706c8a3`](https://github.com/equinor/fusion-framework/commit/706c8a3eebd7a4cb86cf457f50252a4a61520c15) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated @equinor/fusion-wc-person from 3.2.0 to 3.2.1.

## 1.5.22

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - update @equinor/fusion-wc-person dependency to version 3.1.8

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module-services@7.0.0
  - @equinor/fusion-framework-react@7.4.17
  - @equinor/fusion-framework-react-module@3.1.13

## 1.5.21

### Patch Changes

- Updated dependencies [[`4447dd9`](https://github.com/equinor/fusion-framework/commit/4447dd9da60305eade68241ffbe670c4c7dde19a)]:
  - @equinor/fusion-framework-module-services@6.0.4
  - @equinor/fusion-framework-react@7.4.16

## 1.5.20

### Patch Changes

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-module-services@6.0.3
  - @equinor/fusion-framework-react@7.4.15
  - @equinor/fusion-query@5.2.11

## 1.5.19

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.14
  - @equinor/fusion-query@5.2.10
  - @equinor/fusion-framework-module-services@6.0.2

## 1.5.18

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.13
  - @equinor/fusion-query@5.2.9
  - @equinor/fusion-framework-module-services@6.0.2

## 1.5.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.12

## 1.5.16

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.11
  - @equinor/fusion-query@5.2.8
  - @equinor/fusion-framework-module-services@6.0.2
  - @equinor/fusion-framework-react-module@3.1.12

## 1.5.15

### Patch Changes

- Updated dependencies [[`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module-services@6.0.1
  - @equinor/fusion-framework-react@7.4.10
  - @equinor/fusion-query@5.2.7
  - @equinor/fusion-framework-react-module@3.1.11

## 1.5.14

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@6.0.0
  - @equinor/fusion-framework-react@7.4.9
  - @equinor/fusion-framework-react-module@3.1.10
  - @equinor/fusion-query@5.2.6

## 1.5.13

### Patch Changes

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module-services@5.1.4
  - @equinor/fusion-framework-react@7.4.8
  - @equinor/fusion-query@5.2.5
  - @equinor/fusion-framework-react-module@3.1.9

## 1.5.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.7

## 1.5.11

### Patch Changes

- [#2973](https://github.com/equinor/fusion-framework/pull/2973) [`cb1d8d7`](https://github.com/equinor/fusion-framework/commit/cb1d8d70711f6965b2b7567ea687d69f22e4a471) Thanks [@odinr](https://github.com/odinr)! - update @equinor/fusion-wc-person dependency to version 3.1.8

- Updated dependencies [[`134863f`](https://github.com/equinor/fusion-framework/commit/134863fa96bcd5f799bc621f755b1605d0c1255c)]:
  - @equinor/fusion-framework-module-services@5.1.3
  - @equinor/fusion-query@5.2.4
  - @equinor/fusion-framework-react@7.4.6

## 1.5.10

### Patch Changes

- [#2965](https://github.com/equinor/fusion-framework/pull/2965) [`5ae4048`](https://github.com/equinor/fusion-framework/commit/5ae4048366d899c53d5d48e1b1cbcfff67a3e3a4) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update `@equinor/fusion-wc-person` to 3.1.7

## 1.5.9

### Patch Changes

- Updated dependencies [[`5139102`](https://github.com/equinor/fusion-framework/commit/5139102838c30f73f3fcbc81fb6e78814f86445c)]:
  - @equinor/fusion-framework-react@7.4.5
  - @equinor/fusion-framework-module-services@5.1.2

## 1.5.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.4

## 1.5.7

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`0a7cfc1`](https://github.com/equinor/fusion-framework/commit/0a7cfc18a2debea272bc934c473ede9510c0368d)]:
  - @equinor/fusion-framework-react-module@3.1.8
  - @equinor/fusion-framework-module-services@5.1.2
  - @equinor/fusion-framework-react@7.4.3
  - @equinor/fusion-query@5.2.3

## 1.5.6

### Patch Changes

- [#2877](https://github.com/equinor/fusion-framework/pull/2877) [`b547618`](https://github.com/equinor/fusion-framework/commit/b547618f2dfbebc350f4285c36ab481f591c0c5c) Thanks [@odinr](https://github.com/odinr)! - update fusion react and web components

## 1.5.5

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.2

## 1.5.4

### Patch Changes

- [#2853](https://github.com/equinor/fusion-framework/pull/2853) [`97578f5`](https://github.com/equinor/fusion-framework/commit/97578f57c704194f1022e9b4338335689feea9be) Thanks [@odinr](https://github.com/odinr)! - removed useless react fragments from `PeopleResolverProvider`

- [#2855](https://github.com/equinor/fusion-framework/pull/2855) [`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1) Thanks [@odinr](https://github.com/odinr)! - Conformed to Biome `linter.correctness.useExhaustiveDependencies`

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24), [`2fe6241`](https://github.com/equinor/fusion-framework/commit/2fe624186640c3b30079c7d76f0e3af65f64f5d2), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-react-module@3.1.7
  - @equinor/fusion-framework-module-services@5.1.1
  - @equinor/fusion-query@5.2.2
  - @equinor/fusion-framework-react@7.4.1

## 1.5.3

### Patch Changes

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-react@7.4.0
  - @equinor/fusion-framework-react-module-bookmark@3.0.0
  - @equinor/fusion-framework-module-services@5.1.0

## 1.5.2

### Patch Changes

- [#2801](https://github.com/equinor/fusion-framework/pull/2801) [`c2ffb02`](https://github.com/equinor/fusion-framework/commit/c2ffb026edacd3dc9eed570dc83aa71c3e58adea) Thanks [@eikeland](https://github.com/eikeland)! - Updating fwc-person to resolve height issues on variant dense

## 1.5.1

### Patch Changes

- [#2791](https://github.com/equinor/fusion-framework/pull/2791) [`0f87836`](https://github.com/equinor/fusion-framework/commit/0f878368780f57df07dc766bc0afb945ca1346ce) Thanks [@eikeland](https://github.com/eikeland)! - Updating `@equinor/fusion-wc-person` to get latest fixes in dev-portal

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.8
  - @equinor/fusion-framework-react-module-bookmark@2.3.2
  - @equinor/fusion-query@5.2.1
  - @equinor/fusion-framework-module-services@5.1.0

## 1.5.0

### Minor Changes

- [#2765](https://github.com/equinor/fusion-framework/pull/2765) [`595ef3b`](https://github.com/equinor/fusion-framework/commit/595ef3b6bca396787f40c8bf1a0f7bf41314dfb6) Thanks [@odinr](https://github.com/odinr)! - Removed previous positions from PersonController

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.7
  - @equinor/fusion-framework-react-module-bookmark@2.3.1

## 1.4.19

### Patch Changes

- [#2696](https://github.com/equinor/fusion-framework/pull/2696) [`7897219`](https://github.com/equinor/fusion-framework/commit/789721988959ea21a4ebe769128d5a92de90a678) Thanks [@AndrejNikolicEq](https://github.com/AndrejNikolicEq)! - wc-person component update from 3.1.0 to 3.1.1

- Updated dependencies [[`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb)]:
  - @equinor/fusion-framework-module-services@5.1.0
  - @equinor/fusion-framework-react-module-bookmark@2.3.0
  - @equinor/fusion-framework-react@7.3.6

## 1.4.18

### Patch Changes

- Updated dependencies [[`a965fbe`](https://github.com/equinor/fusion-framework/commit/a965fbeb9544b74f7d7b4aaa1e57c50d2ae4a564)]:
  - @equinor/fusion-query@5.2.0
  - @equinor/fusion-framework-react@7.3.5
  - @equinor/fusion-framework-react-module-bookmark@2.2.4
  - @equinor/fusion-framework-module-services@5.0.1

## 1.4.17

### Patch Changes

- Updated dependencies [[`2343667`](https://github.com/equinor/fusion-framework/commit/234366756878550ed7405610f384d69fb6a89967)]:
  - @equinor/fusion-framework-module-services@5.0.1
  - @equinor/fusion-framework-react@7.3.4
  - @equinor/fusion-framework-react-module-bookmark@2.2.3

## 1.4.16

### Patch Changes

- [#2639](https://github.com/equinor/fusion-framework/pull/2639) [`98dfe48`](https://github.com/equinor/fusion-framework/commit/98dfe48602531c9b364ea7efe355392567c26f7c) Thanks [@AndrejNikolicEq](https://github.com/AndrejNikolicEq)! - Updated `@equinor/fusion-wc-person` dependency from version `^3.0.6` to `^3.1.0`

## 1.4.15

### Patch Changes

- [#2632](https://github.com/equinor/fusion-framework/pull/2632) [`b136b45`](https://github.com/equinor/fusion-framework/commit/b136b4565da1af09c8447956716f3d9f0ea91698) Thanks [@eikeland](https://github.com/eikeland)! - ### Changes

  Updated `@equinor/fusion-wc-person` dependency from version `^3.0.5` to `^3.0.6`

## 1.4.14

### Patch Changes

- [#2591](https://github.com/equinor/fusion-framework/pull/2591) [`445760c`](https://github.com/equinor/fusion-framework/commit/445760ce73e1d76303c83c367a394adfb5b7a479) Thanks [@eikeland](https://github.com/eikeland)! - ### Updated Dependencies:
  - Updated @equinor/fusion-wc-person to ^3.0.5 in package.json.

## 1.4.13

### Patch Changes

- Updated dependencies [[`30767a2`](https://github.com/equinor/fusion-framework/commit/30767a2f72b54c2a3ea98ce08186017e34ae16bd)]:
  - @equinor/fusion-query@5.1.5
  - @equinor/fusion-framework-react@7.3.3
  - @equinor/fusion-framework-react-module-bookmark@2.2.2
  - @equinor/fusion-framework-module-services@5.0.0

## 1.4.12

### Patch Changes

- Updated dependencies [[`7e67ae1`](https://github.com/equinor/fusion-framework/commit/7e67ae127a3a5256df925ae6bd472aa32b8d9292)]:
  - @equinor/fusion-framework-react-module-bookmark@2.2.1

## 1.4.11

### Patch Changes

- Updated dependencies [[`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641), [`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641)]:
  - @equinor/fusion-framework-react-module-bookmark@2.2.0
  - @equinor/fusion-framework-module-services@5.0.0
  - @equinor/fusion-framework-react@7.3.2

## 1.4.10

### Patch Changes

- Updated dependencies [[`21db01b`](https://github.com/equinor/fusion-framework/commit/21db01bbe5113b07aaa715d554378561e1a5223d)]:
  - @equinor/fusion-query@5.1.4
  - @equinor/fusion-framework-react@7.3.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.19
  - @equinor/fusion-framework-module-services@4.1.5

## 1.4.9

### Patch Changes

- [#2494](https://github.com/equinor/fusion-framework/pull/2494) [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251) Thanks [@odinr](https://github.com/odinr)! - Updating fusion-wc-person to fix issues when using selectedPerson = null in PersonSelect component.

  Updated the following dependencies
  - `@equinor/fusion-wc-person` from `^3.0.1` to `^3.0.3` in `packages/cli/package.json` and `packages/react/components/people-resolver/package.json`.

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-react@7.3.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.18

## 1.4.8

### Patch Changes

- [#2493](https://github.com/equinor/fusion-framework/pull/2493) [`4839295`](https://github.com/equinor/fusion-framework/commit/4839295263f07704bc43930351ce34dfb27a4c81) Thanks [@eikeland](https://github.com/eikeland)! - Updating fusion-wc-person to fix issues when using selectedPerson = null in PersonSelect component.

  Updated the following dependencies
  - `@equinor/fusion-wc-person` from `^3.0.1` to `^3.0.3` in `packages/cli/package.json` and `packages/react/components/people-resolver/package.json`.

- Updated dependencies [[`73af73e`](https://github.com/equinor/fusion-framework/commit/73af73e5582ca27b132210af8ba308b80e036d51)]:
  - @equinor/fusion-framework-module-services@4.1.5
  - @equinor/fusion-framework-react@7.2.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.17

## 1.4.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@4.1.4
  - @equinor/fusion-framework-react@7.2.2
  - @equinor/fusion-framework-react-module@3.1.6
  - @equinor/fusion-framework-react-module-bookmark@2.1.16

## 1.4.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.1.15
  - @equinor/fusion-framework-react@7.2.1
  - @equinor/fusion-query@5.1.3
  - @equinor/fusion-framework-module-services@4.1.3

## 1.4.5

### Patch Changes

- Updated dependencies [[`be2e925`](https://github.com/equinor/fusion-framework/commit/be2e92532f4a4b8f0b2c9e12d4adf942d380423e), [`843edd9`](https://github.com/equinor/fusion-framework/commit/843edd96f2a01ebd814766105902977cdc1cdf8e)]:
  - @equinor/fusion-query@5.1.2
  - @equinor/fusion-framework-react@7.2.0
  - @equinor/fusion-framework-module-services@4.1.3
  - @equinor/fusion-framework-react-module@3.1.5
  - @equinor/fusion-framework-react-module-bookmark@2.1.14

## 1.4.4

### Patch Changes

- [#2389](https://github.com/equinor/fusion-framework/pull/2389) [`a3543e3`](https://github.com/equinor/fusion-framework/commit/a3543e31353c9eac25140842643cb8e27e9b187e) Thanks [@eikeland](https://github.com/eikeland)! - Updating fusion(react|wc)-person to fix issues with clearing component

- Updated dependencies [[`decb9e9`](https://github.com/equinor/fusion-framework/commit/decb9e9e3d1bb1b0577b729a1e7ae812afdd83cb)]:
  - @equinor/fusion-query@5.1.1
  - @equinor/fusion-framework-react@7.1.4
  - @equinor/fusion-framework-react-module-bookmark@2.1.13
  - @equinor/fusion-framework-module-services@4.1.2
  - @equinor/fusion-framework-react-module@3.1.4

## 1.4.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.1.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.12

## 1.4.2

### Patch Changes

- [#2333](https://github.com/equinor/fusion-framework/pull/2333) [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1) Thanks [@odinr](https://github.com/odinr)! - Updated `TypeScript` to 5.5.3

- [#2335](https://github.com/equinor/fusion-framework/pull/2335) [`a723e86`](https://github.com/equinor/fusion-framework/commit/a723e8605059ad126602d053c65114c3ce908964) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update @equinor/fusion-wc-person to 2.6.9

- [#2320](https://github.com/equinor/fusion-framework/pull/2320) [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee) Thanks [@odinr](https://github.com/odinr)! - Removed the `removeComments` option from the `tsconfig.base.json` file.

  Removing the `removeComments` option allows TypeScript to preserve comments in the compiled JavaScript output. This can be beneficial for several reasons:
  1. Improved debugging: Preserved comments can help developers understand the code better during debugging sessions.
  2. Documentation: JSDoc comments and other important code documentation will be retained in the compiled output.
  3. Source map accuracy: Keeping comments can lead to more accurate source maps, which is crucial for debugging and error tracking.

  No action is required from consumers of the library. This change affects the build process and doesn't introduce any breaking changes or new features.

  Before:

  ```json
  {
    "compilerOptions": {
      "module": "ES2022",
      "target": "ES6",
      "incremental": true,
      "removeComments": true,
      "preserveConstEnums": true,
      "sourceMap": true,
      "moduleResolution": "node"
    }
  }
  ```

  After:

  ```json
  {
    "compilerOptions": {
      "module": "ES2022",
      "target": "ES6",
      "incremental": true,
      "preserveConstEnums": true,
      "sourceMap": true,
      "moduleResolution": "node"
    }
  }
  ```

  This change ensures that comments are preserved in the compiled output, potentially improving the development and debugging experience for users of the Fusion Framework.

- Updated dependencies [[`5e20ce1`](https://github.com/equinor/fusion-framework/commit/5e20ce17af709f0443b7110bfc952ff8d8d81dee), [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1), [`29ff796`](https://github.com/equinor/fusion-framework/commit/29ff796ebb3a643c604e4153b6798bde5992363c), [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee), [`5e20ce1`](https://github.com/equinor/fusion-framework/commit/5e20ce17af709f0443b7110bfc952ff8d8d81dee)]:
  - @equinor/fusion-query@5.1.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.11
  - @equinor/fusion-framework-react-module@3.1.3
  - @equinor/fusion-framework-module-services@4.1.1
  - @equinor/fusion-framework-react@7.1.2

## 1.4.1

### Patch Changes

- [#2270](https://github.com/equinor/fusion-framework/pull/2270) [`b739416`](https://github.com/equinor/fusion-framework/commit/b7394165a573e545152cfcedc2ddae186ec94112) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - - Update fusion-wc-person to resolve issue with positioning

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.1.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.10
  - @equinor/fusion-query@5.0.5
  - @equinor/fusion-framework-module-services@4.1.0

## 1.4.0

### Minor Changes

- [#2181](https://github.com/equinor/fusion-framework/pull/2181) [`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8) Thanks [@odinr](https://github.com/odinr)! - ## @equinor/fusion-framework-module-services

  Updated the `PeopleApiClient.photo` method to properly type the response as `PersonPhotoApiResponse<TVersion>` instead of `Blob`. This allows for more accurate type checking when using the method.

  To update your code:
  - If you are using the `PeopleApiClient.photo` method directly, no changes are needed. The method will now properly type the response.
  - If you have custom type assertions or checks around the response from `PeopleApiClient.photo`, you may need to update them to handle `PersonPhotoApiResponse<TVersion>` instead of `Blob`.

  Example:

  ```ts
  // Before
  const photoResponse: Blob = await peopleApiClient.photo("v2", "blob", {
    azureId: "123",
  });
  console.log(typeof photoResponse); // Blob

  // After
  const photoResponse: PersonPhotoApiResponse<"v2"> =
    await peopleApiClient.photo("v2", "blob", {
      azureId: "123",
    });
  console.log(typeof photoResponse); // Object - { filename: string, blob: Blob }
  ```

### Patch Changes

- Updated dependencies [[`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8), [`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8), [`1681940`](https://github.com/equinor/fusion-framework/commit/16819401db191321637fb2a17390abd98738c103)]:
  - @equinor/fusion-framework-module-services@4.1.0
  - @equinor/fusion-framework-react@7.1.0
  - @equinor/fusion-query@5.0.4
  - @equinor/fusion-framework-react-module-bookmark@2.1.9

## 1.3.8

### Patch Changes

- Updated dependencies [[`6a81125`](https://github.com/equinor/fusion-framework/commit/6a81125ca856bbddbd1ec9e66a30e887cef93f66), [`cd737c2`](https://github.com/equinor/fusion-framework/commit/cd737c2f916747965ece46ed6f33fdadb776c90b)]:
  - @equinor/fusion-query@5.0.3
  - @equinor/fusion-framework-module-services@4.0.2
  - @equinor/fusion-framework-react@7.0.8
  - @equinor/fusion-framework-react-module@3.1.2
  - @equinor/fusion-framework-react-module-bookmark@2.1.8

## 1.3.7

### Patch Changes

- Updated dependencies [[`bd3d3e1`](https://github.com/equinor/fusion-framework/commit/bd3d3e165b3cbcef8f2c7b3219d21387731e5995)]:
  - @equinor/fusion-query@5.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.1.7
  - @equinor/fusion-framework-react@7.0.7
  - @equinor/fusion-framework-module-services@4.0.1

## 1.3.6

### Patch Changes

- Updated dependencies [[`491c2e0`](https://github.com/equinor/fusion-framework/commit/491c2e05a2383dc7aa310f11ba6f7325a69e7197)]:
  - @equinor/fusion-query@5.0.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.6
  - @equinor/fusion-framework-react@7.0.6
  - @equinor/fusion-framework-module-services@4.0.1

## 1.3.5

### Patch Changes

- Updated dependencies [[`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2)]:
  - @equinor/fusion-query@5.0.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.5
  - @equinor/fusion-framework-react@7.0.5
  - @equinor/fusion-framework-module-services@4.0.1

## 1.3.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@4.0.1
  - @equinor/fusion-framework-react@7.0.4
  - @equinor/fusion-framework-react-module-bookmark@2.1.4

## 1.3.3

### Patch Changes

- Updated dependencies [[`f5e4090`](https://github.com/equinor/fusion-framework/commit/f5e4090fa285db8dc10e09b450cee5767437d883)]:
  - @equinor/fusion-query@4.2.0
  - @equinor/fusion-framework-react@7.0.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.3
  - @equinor/fusion-framework-module-services@4.0.1

## 1.3.2

### Patch Changes

- [#2050](https://github.com/equinor/fusion-framework/pull/2050) [`1cf4003`](https://github.com/equinor/fusion-framework/commit/1cf400389d8d15afbacdc33789130e268c492a0c) Thanks [@AndrejNikolicEq](https://github.com/AndrejNikolicEq)! - Person component update

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@4.0.1
  - @equinor/fusion-framework-react@7.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.1.2

## 1.3.1

### Patch Changes

- [#1981](https://github.com/equinor/fusion-framework/pull/1981) [`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc) Thanks [@eikeland](https://github.com/eikeland)! - Align package exports with node10+ documentation.

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-react-module@3.1.1
  - @equinor/fusion-framework-module-services@4.0.1
  - @equinor/fusion-framework-react@7.0.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.1

## 1.3.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- [#1945](https://github.com/equinor/fusion-framework/pull/1945) [`b59d314`](https://github.com/equinor/fusion-framework/commit/b59d3142a551574117d3cdeb274cceb996459000) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - bump @equinor/fusion-wc-person from 2.6.4 to 2.6.5

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-react-module-bookmark@2.1.0
  - @equinor/fusion-framework-react-module@3.1.0
  - @equinor/fusion-framework-module-services@4.0.0
  - @equinor/fusion-framework-react@7.0.0
  - @equinor/fusion-query@4.1.0

## 1.2.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.35
  - @equinor/fusion-framework-react@6.0.5

## 1.2.5

### Patch Changes

- [#1926](https://github.com/equinor/fusion-framework/pull/1926) [`6f3315a`](https://github.com/equinor/fusion-framework/commit/6f3315a83ea43d5355a5d95c1e9e4caf6f6b7c72) Thanks [@eikeland](https://github.com/eikeland)! - Updating fusion-wc-person to fix issues with multiple tasks

## 1.2.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@6.0.4
  - @equinor/fusion-framework-react-module-bookmark@2.0.34

## 1.2.3

### Patch Changes

- [#1902](https://github.com/equinor/fusion-framework/pull/1902) [`06d3739`](https://github.com/equinor/fusion-framework/commit/06d373990b481bcae361cfa4fa8a905b4256c7d8) Thanks [@eikeland](https://github.com/eikeland)! - Updates cli dep fwc-person and improve people cookbook

## 1.2.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@6.0.3
  - @equinor/fusion-framework-react-module-bookmark@2.0.33

## 1.2.1

### Patch Changes

- [#1839](https://github.com/equinor/fusion-framework/pull/1839) [`f2e5d9f`](https://github.com/equinor/fusion-framework/commit/f2e5d9f78546b4e933f012d58081439a1c2f5554) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bumps @equinor/fusion-wc-person to 2.5.1

## 1.2.0

### Minor Changes

- [#1827](https://github.com/equinor/fusion-framework/pull/1827) [`91a5782`](https://github.com/equinor/fusion-framework/commit/91a5782d22b25c562a1c65cc702bee1c96b97737) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update @equinor/fusion-react-person to 0.7.0 and @equinor/fusion-wc-person to 2.4.0

## 1.1.15

### Patch Changes

- Updated dependencies [[`2a813bc`](https://github.com/equinor/fusion-framework/commit/2a813bc0a32f53e7515f16f8b5cba1cf1e5018a3)]:
  - @equinor/fusion-framework-react@6.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.0.32
  - @equinor/fusion-framework-module-services@3.2.4
  - @equinor/fusion-framework-react-module@3.0.8

## 1.1.14

### Patch Changes

- [#1745](https://github.com/equinor/fusion-framework/pull/1745) [`09f8dd2`](https://github.com/equinor/fusion-framework/commit/09f8dd2dad31e8de47409e6bd751f74e3dd02607) Thanks [@Noggling](https://github.com/Noggling)! - Removed todo and add fallback to PeopleResolveProvider

## 1.1.13

### Patch Changes

- Updated dependencies [[`fdbe12f`](https://github.com/equinor/fusion-framework/commit/fdbe12f258aeb98d91094f16f2d8ce229d7b13ee)]:
  - @equinor/fusion-framework-react@6.0.1
  - @equinor/fusion-framework-react-module-bookmark@2.0.31
  - @equinor/fusion-query@4.0.6
  - @equinor/fusion-framework-module-services@3.2.3

## 1.1.12

### Patch Changes

- Updated dependencies [[`8b031c3`](https://github.com/equinor/fusion-framework/commit/8b031c31f314deeffdf395fc847e4279b61aab7e)]:
  - @equinor/fusion-framework-react@6.0.0
  - @equinor/fusion-framework-react-module-bookmark@2.0.30

## 1.1.11

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.29

## 1.1.10

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.9
  - @equinor/fusion-framework-react-module-bookmark@2.0.28

## 1.1.9

### Patch Changes

- [#1565](https://github.com/equinor/fusion-framework/pull/1565) [`4e7dbce`](https://github.com/equinor/fusion-framework/commit/4e7dbce1a92b093bec91d48d38afd7b70fe03296) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @equinor/fusion-wc-person from 2.1.8 to 2.3.0

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.8
  - @equinor/fusion-framework-module-services@3.2.3
  - @equinor/fusion-framework-react-module-bookmark@2.0.27

## 1.1.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@3.2.3
  - @equinor/fusion-framework-react@5.3.7
  - @equinor/fusion-framework-react-module-bookmark@2.0.26

## 1.1.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-services@3.2.3
  - @equinor/fusion-framework-react@5.3.6
  - @equinor/fusion-framework-react-module-bookmark@2.0.25

## 1.1.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.5
  - @equinor/fusion-framework-react-module-bookmark@2.0.24
  - @equinor/fusion-query@4.0.5
  - @equinor/fusion-framework-module-services@3.2.3

## 1.1.5

### Patch Changes

- Updated dependencies [[`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-react-module-bookmark@2.0.23
  - @equinor/fusion-framework-module-services@3.2.3
  - @equinor/fusion-framework-react@5.3.4
  - @equinor/fusion-query@4.0.4
  - @equinor/fusion-framework-react-module@3.0.7

## 1.1.4

### Patch Changes

- [`22909e77`](https://github.com/equinor/fusion-framework/commit/22909e77488b099697dccec93e7ac8416dc4a5bd) Thanks [@odinr](https://github.com/odinr)! - updated @equinor/fusion-wc-person to 2.2.0

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.22

## 1.1.3

### Patch Changes

- [#1498](https://github.com/equinor/fusion-framework/pull/1498) [`7287fa3d`](https://github.com/equinor/fusion-framework/commit/7287fa3dca655c84b3a4f5f904e3f423ec341e7a) Thanks [@odinr](https://github.com/odinr)! - bump @equinor/fusion-wc-person from 2.1.0 to 2.1.8

## 1.1.2

### Patch Changes

- Updated dependencies [[`446b63ce`](https://github.com/equinor/fusion-framework/commit/446b63ce44b59a3aaab4399c0d877d3a1b560a0e)]:
  - @equinor/fusion-query@4.0.3
  - @equinor/fusion-framework-react-module-bookmark@2.0.21
  - @equinor/fusion-framework-react@5.3.3
  - @equinor/fusion-framework-module-services@3.2.2

## 1.1.1

### Patch Changes

- [#1375](https://github.com/equinor/fusion-framework/pull/1375) [`f50ea5da`](https://github.com/equinor/fusion-framework/commit/f50ea5dab449ce7a5e3071f65fac4e800a619eec) Thanks [@odinr](https://github.com/odinr)! - update people deps

## 1.1.0

### Minor Changes

- [`3e38c9cc`](https://github.com/equinor/fusion-framework/commit/3e38c9cc925fc0456837e42e7ee3ac55e9553bad) Thanks [@odinr](https://github.com/odinr)! - Observer provided abort signal

### Patch Changes

- [`cc7bcfb5`](https://github.com/equinor/fusion-framework/commit/cc7bcfb51187fb757b95793356da4a11b233d930) Thanks [@odinr](https://github.com/odinr)! - update @equinor/fusion-wc-person to 1.1.1

- [#1306](https://github.com/equinor/fusion-framework/pull/1306) [`f65c4531`](https://github.com/equinor/fusion-framework/commit/f65c453178e2c581acb154d5839971c75f60fa86) Thanks [@odinr](https://github.com/odinr)! - Allow providing fallback image

  when defining a `PeopleResolverProvider`, one might want to provide a blob for fallback when a person photo is not found.

  > this will increase the general resolve time, since repeating request for resolving a person photo will not execute a new query until cache expires

  ```tsx
  import { PeopleResolverProvider } from "@equinor/fusion-framework-react-components-people-provider";
  import fallbackSvg from "./resources/fallback-photo.svg";

  const fallbackImage = new Blob([fallbackSvg], { type: "image/svg+xml" });

  const App = () => (
    <PeopleResolverProvider options={{ fallbackImage }}>
      ...children
    </PeopleResolverProvider>
  );
  ```

- [`9f121865`](https://github.com/equinor/fusion-framework/commit/9f121865254a0c76c4a812e6e42bfe3c7086c714) Thanks [@odinr](https://github.com/odinr)! - update types

- [`518b8476`](https://github.com/equinor/fusion-framework/commit/518b8476bb40255d05e937663d3a513de479a1f8) Thanks [@odinr](https://github.com/odinr)! - fixed query args for abort signal

- [#1345](https://github.com/equinor/fusion-framework/pull/1345) [`9d9f629e`](https://github.com/equinor/fusion-framework/commit/9d9f629e007df38db75067781b251b7e5e9673da) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - update @equinor/fusion-wc-person to 2.0.1

- [`63592229`](https://github.com/equinor/fusion-framework/commit/63592229cea4d3606289738fe14b432e9978623f) Thanks [@odinr](https://github.com/odinr)! - fixed prop interface of `PeopleResolverComponent`

- Updated dependencies [[`ddc31c35`](https://github.com/equinor/fusion-framework/commit/ddc31c3571e36be057095238cf22e78051f423b0), [`7ad31761`](https://github.com/equinor/fusion-framework/commit/7ad3176102f92da108b67ede6fdf29b76149bed9)]:
  - @equinor/fusion-framework-module-services@3.2.2
  - @equinor/fusion-query@4.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.0.20
  - @equinor/fusion-framework-react@5.3.2

## 1.0.1

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-react@5.3.1
  - @equinor/fusion-framework-react-module-bookmark@2.0.19
  - @equinor/fusion-framework-react-module@3.0.6
  - @equinor/fusion-query@4.0.1

## 1.0.0

### Major Changes

- [#1255](https://github.com/equinor/fusion-framework/pull/1255) [`de46f0a2`](https://github.com/equinor/fusion-framework/commit/de46f0a2ce93134fc32bf587d29dd32d7ab9a8d9) Thanks [@odinr](https://github.com/odinr)! - Component for providing people api resources to the @equinor/fusion-wc-person and @equinor/fusion-react-person components

  mapping and caching of `@equinor/fusion-framework-module-services/people`

  > Strongly collated to the Fusion ecosystems

  ```tsx
  import { PeopleResolverProvider } from "@equinor/fusion-framework-react-components-people-provider";

  <PeopleResolverProvider>
    <fwc-person-avatar azureId="cbc6480d-12c1-467e-b0b8-cfbb22612daa"></fwc-person-avatar>
    <fwc-person-card azureId="cbc6480d-12c1-467e-b0b8-cfbb22612daa"></fwc-person-card>
    <fwc-person-list-item azureId="cbc6480d-12c1-467e-b0b8-cfbb22612daa"></fwc-person-list-item>
  </PeopleResolverProvider>;
  ```

  > we might in the future provide a module which provides same functionality as the resolver
  >
  > atm there are no flexible way to configure this provider since the api models are strongly collated to the models of the components
  >
  > if requested we can create a provider for the functionality

### Patch Changes

- Updated dependencies [[`3896fbec`](https://github.com/equinor/fusion-framework/commit/3896fbec3458dbe2ebd66e772465d5f89cd20658), [`ebcabd0e`](https://github.com/equinor/fusion-framework/commit/ebcabd0e6945e1420a0a9a7d82bd9255da1b8578), [`8739a5a6`](https://github.com/equinor/fusion-framework/commit/8739a5a65d8aaa46ce9ef56cce013efeeb006e8a)]:
  - @equinor/fusion-framework-react@5.3.0
  - @equinor/fusion-query@4.0.0
  - @equinor/fusion-framework-react-module-bookmark@2.0.18
