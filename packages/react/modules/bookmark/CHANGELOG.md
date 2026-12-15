# Change Log

## 7.0.6-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-bookmark@4.2.3-next.0
  - @equinor/fusion-framework-react@9.0.7-next.0

## 7.0.5

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 7.0.4

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-bookmark@4.2.0

## 7.0.4-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 7.0.4-next.0

### Patch Changes

- Updated dependencies [d8b1f10]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-bookmark@4.2.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0
  - @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 7.0.3

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.

## 7.0.2

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 7.0.1

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 7.0.0

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.
- Updated dependencies [f663b46]
  - @equinor/fusion-framework-module-bookmark@4.1.0

## 6.0.1

### Patch Changes

- 80c3e4a: Internal: add intent comments to control-flow statements across `useBookmark.ts`, `useCurrentBookmark.ts`, and `useBookmarkNavigate.ts` to satisfy the `require-intent-comment/flow` lint rule. No functional change.
- 80c3e4a: Internal: add missing TSDoc comment to `useHasBookmark` to satisfy the `require-hook-tsdoc` lint rule. No functional change.

## 6.0.0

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
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-bookmark@4.0.0
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-react-module@4.0.0
  - @equinor/fusion-observable@9.0.0

## 5.0.2

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module-bookmark@3.0.6
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-framework-react@7.4.20
  - @equinor/fusion-framework-react-module@3.1.14
  - @equinor/fusion-observable@8.5.8

## 5.0.1

### Patch Changes

- Updated dependencies [[`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295)]:
  - @equinor/fusion-framework-module-bookmark@3.0.0
  - @equinor/fusion-framework-react@7.4.18

## 5.0.0

### Patch Changes

- [#3075](https://github.com/equinor/fusion-framework/pull/3075) [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253) Thanks [@odinr](https://github.com/odinr)! - Refactored the `Bookmark` type to be an intersection of `BookmarkWithoutData` and an optional `payload` property, improving type safety and flexibility. Updated `useBookmarkNavigate` to use proper TypeScript typing for bookmark events.

  **Module Bookmark Changes:**
  - Refactored `Bookmark` type in `packages/modules/bookmark/src/types.ts`
  - Added export for `BookmarkProviderEvents` type in `packages/modules/bookmark/src/index.ts`
  - Updated JSDoc comment from `@note` to `@remarks` in `packages/modules/bookmark/src/BookmarkClient.ts`
  - Reordered tsconfig references (event before services)

  **React Changes:**
  - Updated `packages/react/modules/bookmark/src/portal/useBookmarkNavigate.ts` to use proper TypeScript typing for bookmark provider events
  - Removed React paths configuration from `packages/react/app/tsconfig.json`

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-module-bookmark@2.2.0
  - @equinor/fusion-framework-module@5.0.0
  - @equinor/fusion-framework-react@7.4.17
  - @equinor/fusion-framework-react-module@3.1.13

## 4.0.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.15
  - @equinor/fusion-framework-react@7.4.16

## 4.0.11

### Patch Changes

- Updated dependencies [[`0bdd7f4`](https://github.com/equinor/fusion-framework/commit/0bdd7f4c3f166421b7703c374821b52a578a24e6)]:
  - @equinor/fusion-framework-module-bookmark@2.1.15

## 4.0.10

### Patch Changes

- [#3166](https://github.com/equinor/fusion-framework/pull/3166) [`a506490`](https://github.com/equinor/fusion-framework/commit/a5064902f84d59eec7f64df13057918fcff1aad1) Thanks [@Noggling](https://github.com/Noggling)! - Update selector logic to only return a bookmark if its appKey matches the current app's appKey. This ensures bookmarks are correctly filtered and only relevant bookmarks are returned for the active application.

## 4.0.9

### Patch Changes

- Updated dependencies [[`9982c09`](https://github.com/equinor/fusion-framework/commit/9982c096f57e7928dbb65b3ca1d647646852963f)]:
  - @equinor/fusion-framework-module-bookmark@2.1.14

## 4.0.8

### Patch Changes

- Updated dependencies [[`9cc3adc`](https://github.com/equinor/fusion-framework/commit/9cc3adcf502a3488a80c7a9b2a71eae0910a7b9f)]:
  - @equinor/fusion-framework-module-bookmark@2.1.13

## 4.0.7

### Patch Changes

- [#3088](https://github.com/equinor/fusion-framework/pull/3088) [`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d) Thanks [@eikeland](https://github.com/eikeland)! - chore: update package typesVersions
  - Updated package.json typesVersions.
  - Ensures backward compatibility with older node versions.
  - Ensured consistency with workspace and repository configuration.

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-module-bookmark@2.1.12
  - @equinor/fusion-framework-react@7.4.15

## 4.0.6

### Patch Changes

- Updated dependencies [[`0d22e3c`](https://github.com/equinor/fusion-framework/commit/0d22e3c486ab11c40f14fb1f11f0b718e7bf1593)]:
  - @equinor/fusion-observable@8.5.1
  - @equinor/fusion-framework-module-bookmark@2.1.11
  - @equinor/fusion-framework-react@7.4.14

## 4.0.5

### Patch Changes

- [#3109](https://github.com/equinor/fusion-framework/pull/3109) [`08c3a15`](https://github.com/equinor/fusion-framework/commit/08c3a150a3b6fa2297bc714e91debbb1011009f2) Thanks [@Noggling](https://github.com/Noggling)! - update useBookmarkNavigate to trigger on onCurrentBookmarkChanged event

## 4.0.4

### Patch Changes

- Updated dependencies [[`d247ec7`](https://github.com/equinor/fusion-framework/commit/d247ec7482a4d5231657875f6c6733ce37df07c9), [`89f80e4`](https://github.com/equinor/fusion-framework/commit/89f80e41dac04e71518c7314cada86ecc835708d)]:
  - @equinor/fusion-observable@8.5.0
  - @equinor/fusion-framework-module-bookmark@2.1.10
  - @equinor/fusion-framework-react@7.4.13

## 4.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.9
  - @equinor/fusion-framework-react@7.4.12

## 4.0.2

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-observable@8.4.9
  - @equinor/fusion-framework-module@4.4.2
  - @equinor/fusion-framework-module-bookmark@2.1.9
  - @equinor/fusion-framework-react@7.4.11
  - @equinor/fusion-framework-react-module@3.1.12

## 4.0.1

### Patch Changes

- [#3054](https://github.com/equinor/fusion-framework/pull/3054) [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Re-add typesVersions from package.json files

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1
  - @equinor/fusion-framework-module-bookmark@2.1.8
  - @equinor/fusion-observable@8.4.8
  - @equinor/fusion-framework-react@7.4.10
  - @equinor/fusion-framework-react-module@3.1.11

## 4.0.0

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42)]:
  - @equinor/fusion-framework-module@4.4.0
  - @equinor/fusion-framework-module-bookmark@2.1.7
  - @equinor/fusion-framework-react@7.4.9
  - @equinor/fusion-framework-react-module@3.1.10

## 3.0.8

### Patch Changes

- [#3012](https://github.com/equinor/fusion-framework/pull/3012) [`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43) Thanks [@odinr](https://github.com/odinr)! - removed `typesVersions` from packages, since we no longer support TS < 4.7, also corrected `types` path in package.json

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module-bookmark@2.1.6
  - @equinor/fusion-observable@8.4.7
  - @equinor/fusion-framework-react@7.4.8
  - @equinor/fusion-framework-module@4.3.8
  - @equinor/fusion-framework-react-module@3.1.9

## 3.0.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.5
  - @equinor/fusion-framework-react@7.4.7

## 3.0.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.5
  - @equinor/fusion-framework-react@7.4.6

## 3.0.5

### Patch Changes

- Updated dependencies [[`5139102`](https://github.com/equinor/fusion-framework/commit/5139102838c30f73f3fcbc81fb6e78814f86445c), [`88aab5c`](https://github.com/equinor/fusion-framework/commit/88aab5c50c3ae77d80ce420902db0ba843a8d85f)]:
  - @equinor/fusion-framework-react@7.4.5
  - @equinor/fusion-framework-module-bookmark@2.1.4

## 3.0.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.3
  - @equinor/fusion-framework-react@7.4.4

## 3.0.3

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- [#2901](https://github.com/equinor/fusion-framework/pull/2901) [`8c6c598`](https://github.com/equinor/fusion-framework/commit/8c6c598fce973f9c24426d5e108cc3301d2da139) Thanks [@odinr](https://github.com/odinr)! - refactor: adhere to Biome `useOptionalChain`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`d20db24`](https://github.com/equinor/fusion-framework/commit/d20db24c73690e90a5860fe5160909c77efa41cb), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424)]:
  - @equinor/fusion-framework-react-module@3.1.8
  - @equinor/fusion-framework-module-bookmark@2.1.3
  - @equinor/fusion-observable@8.4.6
  - @equinor/fusion-framework-react@7.4.3
  - @equinor/fusion-framework-module@4.3.7

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.2
  - @equinor/fusion-framework-react@7.4.2

## 3.0.1

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-module@4.3.6
  - @equinor/fusion-framework-react-module@3.1.7
  - @equinor/fusion-observable@8.4.5
  - @equinor/fusion-framework-module-bookmark@2.1.2
  - @equinor/fusion-framework-react@7.4.1

## 3.0.0

### Patch Changes

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-react@7.4.0
  - @equinor/fusion-framework-module-bookmark@2.1.1

## 2.3.2

### Patch Changes

- Updated dependencies [[`7f4a381`](https://github.com/equinor/fusion-framework/commit/7f4a381ee3594a8cc1c77f0c13c1ba70223d8bf1)]:
  - @equinor/fusion-observable@8.4.4
  - @equinor/fusion-framework-module-bookmark@2.1.1
  - @equinor/fusion-framework-react@7.3.8

## 2.3.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.1.0
  - @equinor/fusion-framework-react@7.3.7

## 2.3.0

### Minor Changes

- [#2691](https://github.com/equinor/fusion-framework/pull/2691) [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb) Thanks [@odinr](https://github.com/odinr)! - refactored React wirering to align with module

### Patch Changes

- Updated dependencies [[`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb)]:
  - @equinor/fusion-framework-module-bookmark@2.1.0
  - @equinor/fusion-framework-react@7.3.6

## 2.2.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.0.2
  - @equinor/fusion-framework-react@7.3.5

## 2.2.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@2.0.1
  - @equinor/fusion-framework-react@7.3.4

## 2.2.2

### Patch Changes

- Updated dependencies [[`30767a2`](https://github.com/equinor/fusion-framework/commit/30767a2f72b54c2a3ea98ce08186017e34ae16bd)]:
  - @equinor/fusion-observable@8.4.3
  - @equinor/fusion-framework-react@7.3.3
  - @equinor/fusion-framework-module-bookmark@2.0.1

## 2.2.1

### Patch Changes

- [#2575](https://github.com/equinor/fusion-framework/pull/2575) [`7e67ae1`](https://github.com/equinor/fusion-framework/commit/7e67ae127a3a5256df925ae6bd472aa32b8d9292) Thanks [@odinr](https://github.com/odinr)! - fixed import path in `useBookmark` hook

## 2.2.0

### Minor Changes

- [#2410](https://github.com/equinor/fusion-framework/pull/2410) [`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641) Thanks [@odinr](https://github.com/odinr)! - Added new hooks `useBookmarkProvider` and `useHasBookmark` with support for custom bookmark providers. This allows for more flexible bookmark management within the Fusion Framework React Bookmark Module.

  Developers can now directly use `useBookmarkProvider` to get the bookmark provider instance and `useHasBookmark` to check if bookmark creators are present. This enhancement facilitates better integration with custom bookmark logic and improves the module's usability.

  To adapt to these changes, consumers should consider utilizing the new hooks in their applications for enhanced bookmark management capabilities. Additionally, the removal of certain dependencies and the restructuring of `package.json` dependencies and peerDependencies sections should be noted and adjusted for in project setups.

### Patch Changes

- Updated dependencies [[`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641)]:
  - @equinor/fusion-framework-module-bookmark@2.0.0
  - @equinor/fusion-framework-react@7.3.2

## 2.1.19

### Patch Changes

- Updated dependencies [[`21db01b`](https://github.com/equinor/fusion-framework/commit/21db01bbe5113b07aaa715d554378561e1a5223d)]:
  - @equinor/fusion-observable@8.4.2
  - @equinor/fusion-query@5.1.4
  - @equinor/fusion-framework-react@7.3.1
  - @equinor/fusion-framework-module-bookmark@1.2.13
  - @equinor/fusion-framework-module-context@5.0.13

## 2.1.18

### Patch Changes

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-react@7.3.0
  - @equinor/fusion-framework-module-bookmark@1.2.12

## 2.1.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.2.12
  - @equinor/fusion-framework-module-context@5.0.12
  - @equinor/fusion-framework-react@7.2.3

## 2.1.16

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.2.12
  - @equinor/fusion-framework-module-context@5.0.12
  - @equinor/fusion-framework-react@7.2.2
  - @equinor/fusion-framework-react-module@3.1.6

## 2.1.15

### Patch Changes

- Updated dependencies [[`f7c143d`](https://github.com/equinor/fusion-framework/commit/f7c143d44a88cc25c377d3ce8c3d1744114b891d)]:
  - @equinor/fusion-observable@8.4.1
  - @equinor/fusion-framework-module-context@5.0.11
  - @equinor/fusion-framework-module-bookmark@1.2.11
  - @equinor/fusion-framework-react@7.2.1
  - @equinor/fusion-query@5.1.3

## 2.1.14

### Patch Changes

- Updated dependencies [[`be2e925`](https://github.com/equinor/fusion-framework/commit/be2e92532f4a4b8f0b2c9e12d4adf942d380423e), [`843edd9`](https://github.com/equinor/fusion-framework/commit/843edd96f2a01ebd814766105902977cdc1cdf8e)]:
  - @equinor/fusion-query@5.1.2
  - @equinor/fusion-framework-react@7.2.0
  - @equinor/fusion-framework-module-bookmark@1.2.10
  - @equinor/fusion-framework-module-context@5.0.10
  - @equinor/fusion-framework-react-module@3.1.5

## 2.1.13

### Patch Changes

- Updated dependencies [[`bbde502`](https://github.com/equinor/fusion-framework/commit/bbde502e638f459379f63968febbc97ebe282b76), [`decb9e9`](https://github.com/equinor/fusion-framework/commit/decb9e9e3d1bb1b0577b729a1e7ae812afdd83cb), [`e092f75`](https://github.com/equinor/fusion-framework/commit/e092f7599f1f2e0e0676a9f10565299272813594)]:
  - @equinor/fusion-observable@8.4.0
  - @equinor/fusion-query@5.1.1
  - @equinor/fusion-framework-module-bookmark@1.2.9
  - @equinor/fusion-framework-react@7.1.4
  - @equinor/fusion-framework-module-context@5.0.9
  - @equinor/fusion-framework-react-module@3.1.4

## 2.1.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.2.8
  - @equinor/fusion-framework-module-context@5.0.8
  - @equinor/fusion-framework-react@7.1.3

## 2.1.11

### Patch Changes

- [#2333](https://github.com/equinor/fusion-framework/pull/2333) [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1) Thanks [@odinr](https://github.com/odinr)! - Updated `TypeScript` to 5.5.3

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
  - @equinor/fusion-framework-react-module@3.1.3
  - @equinor/fusion-framework-module-bookmark@1.2.8
  - @equinor/fusion-observable@8.3.3
  - @equinor/fusion-framework-module-context@5.0.8
  - @equinor/fusion-framework-react@7.1.2

## 2.1.10

### Patch Changes

- Updated dependencies [[`97e41a5`](https://github.com/equinor/fusion-framework/commit/97e41a55d05644b6684c6cb165b65b115bd416eb)]:
  - @equinor/fusion-observable@8.3.2
  - @equinor/fusion-framework-module-bookmark@1.2.7
  - @equinor/fusion-framework-react@7.1.1
  - @equinor/fusion-query@5.0.5
  - @equinor/fusion-framework-module-context@5.0.7

## 2.1.9

### Patch Changes

- Updated dependencies [[`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8), [`1681940`](https://github.com/equinor/fusion-framework/commit/16819401db191321637fb2a17390abd98738c103), [`72f48ec`](https://github.com/equinor/fusion-framework/commit/72f48eccc7262f6c419c60cc32f0dc829601ceab)]:
  - @equinor/fusion-framework-react@7.1.0
  - @equinor/fusion-query@5.0.4
  - @equinor/fusion-observable@8.3.1
  - @equinor/fusion-framework-module-bookmark@1.2.6
  - @equinor/fusion-framework-module-context@5.0.6

## 2.1.8

### Patch Changes

- Updated dependencies [[`6a81125`](https://github.com/equinor/fusion-framework/commit/6a81125ca856bbddbd1ec9e66a30e887cef93f66), [`cd737c2`](https://github.com/equinor/fusion-framework/commit/cd737c2f916747965ece46ed6f33fdadb776c90b)]:
  - @equinor/fusion-query@5.0.3
  - @equinor/fusion-framework-module-bookmark@1.2.5
  - @equinor/fusion-framework-module-context@5.0.5
  - @equinor/fusion-framework-react@7.0.8
  - @equinor/fusion-framework-react-module@3.1.2

## 2.1.7

### Patch Changes

- Updated dependencies [[`bd3d3e1`](https://github.com/equinor/fusion-framework/commit/bd3d3e165b3cbcef8f2c7b3219d21387731e5995)]:
  - @equinor/fusion-query@5.0.2
  - @equinor/fusion-framework-module-bookmark@1.2.4
  - @equinor/fusion-framework-module-context@5.0.4
  - @equinor/fusion-framework-react@7.0.7

## 2.1.6

### Patch Changes

- Updated dependencies [[`491c2e0`](https://github.com/equinor/fusion-framework/commit/491c2e05a2383dc7aa310f11ba6f7325a69e7197)]:
  - @equinor/fusion-query@5.0.1
  - @equinor/fusion-framework-module-bookmark@1.2.3
  - @equinor/fusion-framework-module-context@5.0.3
  - @equinor/fusion-framework-react@7.0.6

## 2.1.5

### Patch Changes

- Updated dependencies [[`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2)]:
  - @equinor/fusion-query@5.0.0
  - @equinor/fusion-framework-module-bookmark@1.2.2
  - @equinor/fusion-framework-module-context@5.0.2
  - @equinor/fusion-framework-react@7.0.5

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.2.1
  - @equinor/fusion-framework-react@7.0.4

## 2.1.3

### Patch Changes

- Updated dependencies [[`572a199`](https://github.com/equinor/fusion-framework/commit/572a199b8b3070af16d76238aa30d7aaf36a115a), [`f5e4090`](https://github.com/equinor/fusion-framework/commit/f5e4090fa285db8dc10e09b450cee5767437d883)]:
  - @equinor/fusion-observable@8.3.0
  - @equinor/fusion-query@4.2.0
  - @equinor/fusion-framework-module-bookmark@1.2.1
  - @equinor/fusion-framework-react@7.0.3
  - @equinor/fusion-framework-module-context@5.0.1

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.2.0
  - @equinor/fusion-framework-react@7.0.2

## 2.1.1

### Patch Changes

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-react-module@3.1.1
  - @equinor/fusion-framework-react@7.0.1
  - @equinor/fusion-framework-module-bookmark@1.2.0
  - @equinor/fusion-framework-module-context@5.0.0

## 2.1.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-react-module@3.1.0
  - @equinor/fusion-framework-module-bookmark@1.2.0
  - @equinor/fusion-observable@8.2.0
  - @equinor/fusion-framework-module-context@5.0.0
  - @equinor/fusion-framework-react@7.0.0
  - @equinor/fusion-query@4.1.0

## 2.0.35

### Patch Changes

- Updated dependencies [[`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098), [`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098)]:
  - @equinor/fusion-framework-module-context@4.2.0
  - @equinor/fusion-framework-module-bookmark@1.1.2
  - @equinor/fusion-framework-react@6.0.5

## 2.0.34

### Patch Changes

- Updated dependencies [[`7424ad3`](https://github.com/equinor/fusion-framework/commit/7424ad37760904b7897bcafc11d85235246e1381)]:
  - @equinor/fusion-framework-module-context@4.1.1
  - @equinor/fusion-framework-module-bookmark@1.1.2
  - @equinor/fusion-framework-react@6.0.4

## 2.0.33

### Patch Changes

- Updated dependencies [[`6e6ee6b`](https://github.com/equinor/fusion-framework/commit/6e6ee6b7ce280820111e8b98ac8377efb15808ef)]:
  - @equinor/fusion-framework-module-context@4.1.0
  - @equinor/fusion-framework-react@6.0.3
  - @equinor/fusion-framework-module-bookmark@1.1.2

## 2.0.32

### Patch Changes

- Updated dependencies [[`2a813bc`](https://github.com/equinor/fusion-framework/commit/2a813bc0a32f53e7515f16f8b5cba1cf1e5018a3)]:
  - @equinor/fusion-framework-react@6.0.2
  - @equinor/fusion-framework-module-bookmark@1.1.2
  - @equinor/fusion-framework-module-context@4.0.21
  - @equinor/fusion-framework-react-module@3.0.8

## 2.0.31

### Patch Changes

- Updated dependencies [[`036546f`](https://github.com/equinor/fusion-framework/commit/036546f2e3d9c0d289c7145da84e940673027b5e), [`d0c0c6a`](https://github.com/equinor/fusion-framework/commit/d0c0c6a971a478e3f447663bf50b4e3a7cb1517e), [`fdbe12f`](https://github.com/equinor/fusion-framework/commit/fdbe12f258aeb98d91094f16f2d8ce229d7b13ee)]:
  - @equinor/fusion-observable@8.1.5
  - @equinor/fusion-framework-react@6.0.1
  - @equinor/fusion-framework-module-bookmark@1.1.1
  - @equinor/fusion-query@4.0.6
  - @equinor/fusion-framework-module-context@4.0.20

## 2.0.30

### Patch Changes

- Updated dependencies [[`8b031c3`](https://github.com/equinor/fusion-framework/commit/8b031c31f314deeffdf395fc847e4279b61aab7e)]:
  - @equinor/fusion-framework-react@6.0.0

## 2.0.29

### Patch Changes

- Updated dependencies [[`7fea31b`](https://github.com/equinor/fusion-framework/commit/7fea31b049cd7dcce9336ed1bc339165729b0d99)]:
  - @equinor/fusion-framework-module-bookmark@1.1.0

## 2.0.28

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.9

## 2.0.27

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.8
  - @equinor/fusion-framework-module-bookmark@1.0.17

## 2.0.26

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.0.17
  - @equinor/fusion-framework-react@5.3.7

## 2.0.25

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-bookmark@1.0.17
  - @equinor/fusion-framework-react@5.3.6

## 2.0.24

### Patch Changes

- Updated dependencies [[`6ffaabf`](https://github.com/equinor/fusion-framework/commit/6ffaabf120704f2f4f4074a0fa0a17faf77fe22a)]:
  - @equinor/fusion-observable@8.1.4
  - @equinor/fusion-framework-module-bookmark@1.0.17
  - @equinor/fusion-framework-react@5.3.5
  - @equinor/fusion-query@4.0.5
  - @equinor/fusion-framework-module-context@4.0.19

## 2.0.23

### Patch Changes

- [#1595](https://github.com/equinor/fusion-framework/pull/1595) [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125) Thanks [@Gustav-Eikaas](https://github.com/Gustav-Eikaas)! - support for module resolution NodeNext & Bundler

- Updated dependencies [[`4ab2df5`](https://github.com/equinor/fusion-framework/commit/4ab2df5c83439f7fe3fe0846c005427e1793b576), [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-module-context@4.0.18
  - @equinor/fusion-framework-module-bookmark@1.0.16
  - @equinor/fusion-observable@8.1.3
  - @equinor/fusion-framework-react@5.3.4
  - @equinor/fusion-query@4.0.4
  - @equinor/fusion-framework-react-module@3.0.7

## 2.0.22

### Patch Changes

- Updated dependencies [[`6f8c32b8`](https://github.com/equinor/fusion-framework/commit/6f8c32b8e0ae1f4431d09d201b2a305a883cf886)]:
  - @equinor/fusion-framework-module-bookmark@1.0.15

## 2.0.21

### Patch Changes

- Updated dependencies [[`446b63ce`](https://github.com/equinor/fusion-framework/commit/446b63ce44b59a3aaab4399c0d877d3a1b560a0e)]:
  - @equinor/fusion-query@4.0.3
  - @equinor/fusion-framework-module-bookmark@1.0.14
  - @equinor/fusion-framework-module-context@4.0.17
  - @equinor/fusion-framework-react@5.3.3

## 2.0.20

### Patch Changes

- Updated dependencies [[`7ad31761`](https://github.com/equinor/fusion-framework/commit/7ad3176102f92da108b67ede6fdf29b76149bed9)]:
  - @equinor/fusion-query@4.0.2
  - @equinor/fusion-framework-module-bookmark@1.0.13
  - @equinor/fusion-framework-module-context@4.0.16
  - @equinor/fusion-framework-react@5.3.2

## 2.0.19

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-module-bookmark@1.0.12
  - @equinor/fusion-framework-module-context@4.0.15
  - @equinor/fusion-framework-react@5.3.1
  - @equinor/fusion-framework-react-module@3.0.6
  - @equinor/fusion-observable@8.1.2
  - @equinor/fusion-query@4.0.1

## 2.0.18

### Patch Changes

- Updated dependencies [[`3896fbec`](https://github.com/equinor/fusion-framework/commit/3896fbec3458dbe2ebd66e772465d5f89cd20658), [`ebcabd0e`](https://github.com/equinor/fusion-framework/commit/ebcabd0e6945e1420a0a9a7d82bd9255da1b8578), [`8739a5a6`](https://github.com/equinor/fusion-framework/commit/8739a5a65d8aaa46ce9ef56cce013efeeb006e8a)]:
  - @equinor/fusion-framework-react@5.3.0
  - @equinor/fusion-query@4.0.0
  - @equinor/fusion-framework-module-bookmark@1.0.11
  - @equinor/fusion-framework-module-context@4.0.14

## 2.0.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.2.7

## 2.0.16

### Patch Changes

- Updated dependencies [[`6f64d1aa`](https://github.com/equinor/fusion-framework/commit/6f64d1aa5e44af37f0abd76cef36e87761134760), [`758eaaf4`](https://github.com/equinor/fusion-framework/commit/758eaaf436ae28d180e7d91818b41abe0d9624c4)]:
  - @equinor/fusion-observable@8.1.1
  - @equinor/fusion-framework-module-bookmark@1.0.10
  - @equinor/fusion-framework-react@5.2.6
  - @equinor/fusion-query@3.0.7
  - @equinor/fusion-framework-module-context@4.0.13
  - @equinor/fusion-framework-react-module@3.0.5

## 2.0.15

### Patch Changes

- Updated dependencies [[`066d843c`](https://github.com/equinor/fusion-framework/commit/066d843c88cb974150f23f4fb9e7d0b066c93594)]:
  - @equinor/fusion-query@3.0.6
  - @equinor/fusion-framework-module-bookmark@1.0.9
  - @equinor/fusion-framework-module-context@4.0.12
  - @equinor/fusion-framework-react@5.2.5

## 2.0.14

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1125](https://github.com/equinor/fusion-framework/pull/1125) [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump react and @types/react to react 18.2

  only dev deps updated should not affect any consumers

  see [react changelog](https://github.com/facebook/react/releases) for details

- [#1145](https://github.com/equinor/fusion-framework/pull/1145) [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump rxjs from 7.5.7 to [7.8.1](https://github.com/ReactiveX/rxjs/blob/7.8.1/CHANGELOG.md)

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272)]:
  - @equinor/fusion-framework-react-module@3.0.4
  - @equinor/fusion-framework-module-bookmark@1.0.8
  - @equinor/fusion-observable@8.1.0
  - @equinor/fusion-framework-module-context@4.0.11
  - @equinor/fusion-framework-react@5.2.4
  - @equinor/fusion-query@3.0.5

## 2.0.13

### Patch Changes

- [#783](https://github.com/equinor/fusion-framework/pull/783) [`1749da29`](https://github.com/equinor/fusion-framework/commit/1749da290c98c0a43b9fdf2253dfb224e4ccdcd0) Thanks [@Noggling](https://github.com/Noggling)! - updated `CreateBookMarkFn` type to support promise

- Updated dependencies [[`38869a87`](https://github.com/equinor/fusion-framework/commit/38869a87788c340d363e9be1e7fc6ce0e29efa63), [`1a2880d2`](https://github.com/equinor/fusion-framework/commit/1a2880d2e4c80ac5ce08f63ca3699fe77e4b565c)]:
  - @equinor/fusion-query@3.0.4
  - @equinor/fusion-framework-react@5.2.3

## 2.0.12

### Patch Changes

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

- Updated dependencies [[`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c)]:
  - @equinor/fusion-framework-module-context@4.0.9
  - @equinor/fusion-framework-react@5.1.4
  - @equinor/fusion-framework-react-module@3.0.3

## 2.0.11

### Patch Changes

- 727fb935: fix(react-module-bookmark): module can be undefined

  the bookmark module might not been enable, which makes the application crash.

  **TODO:**
  - [ ] create a simpler hook for using bookmark
  - [ ] create a hook for exposing the module
  - [ ] create better documentation

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.9...@equinor/fusion-framework-react-module-bookmark@2.0.10) (2023-05-24)

### Bug Fixes

- **react-module-bookmark:** check if bookmark provider ([af112fb](https://github.com/equinor/fusion-framework/commit/af112fb43f95be28c129be1d31c0d494edb027cc))

## [2.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.8...@equinor/fusion-framework-react-module-bookmark@2.0.9) (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.7...@equinor/fusion-framework-react-module-bookmark@2.0.8) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.6...@equinor/fusion-framework-react-module-bookmark@2.0.7) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 2.0.6 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.4...@equinor/fusion-framework-react-module-bookmark@2.0.5) (2023-05-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.3...@equinor/fusion-framework-react-module-bookmark@2.0.4) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.2...@equinor/fusion-framework-react-module-bookmark@2.0.3) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 2.0.2 (2023-05-10)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@2.0.0...@equinor/fusion-framework-react-module-bookmark@2.0.1) (2023-05-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [2.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@1.0.5...@equinor/fusion-framework-react-module-bookmark@2.0.0) (2023-05-05)

### ⚠ BREAKING CHANGES

- **module-context:** `ContextProvider.setCurrentContext` now returns an `Observable`

### Features

- **module-context:** make setting context as an observable ([21e1c6b](https://github.com/equinor/fusion-framework/commit/21e1c6b64f541ec63dd6ea830410c7bb5cbdd84a))

### Bug Fixes

- **react-legacy-interopt:** fix initial context url ([31f113a](https://github.com/equinor/fusion-framework/commit/31f113aebc2ad09e6a446997e95ecfeef3da2fff))

## 1.0.5 (2023-04-24)

### Bug Fixes

- **react-bookmarks:** added favorites add and remove to useBookmark plus one util ([0da0f5b](https://github.com/equinor/fusion-framework/commit/0da0f5b9fc1ce8edbd227c6e9676170ea422167d))

## 1.0.4 (2023-04-18)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [1.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@1.0.2...@equinor/fusion-framework-react-module-bookmark@1.0.3) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [1.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@1.0.1...@equinor/fusion-framework-react-module-bookmark@1.0.2) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [1.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@1.0.0...@equinor/fusion-framework-react-module-bookmark@1.0.1) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 1.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 0.1.11 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 0.1.10 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 0.1.9 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [0.1.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.7...@equinor/fusion-framework-react-module-bookmark@0.1.8) (2023-04-13)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 0.1.7 (2023-04-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [0.1.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.5...@equinor/fusion-framework-react-module-bookmark@0.1.6) (2023-03-28)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [0.1.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.4...@equinor/fusion-framework-react-module-bookmark@0.1.5) (2023-03-27)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## [0.1.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.3...@equinor/fusion-framework-react-module-bookmark@0.1.4) (2023-03-24)

### Bug Fixes

- **react-module-bookmark:** fix tsconfig ([f3e0714](https://github.com/equinor/fusion-framework/commit/f3e07144b6f769bd039a4699e6cd19a6ef538799))

## [0.1.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.2...@equinor/fusion-framework-react-module-bookmark@0.1.3) (2023-03-24)

### Bug Fixes

- **bookmark-react-module:** allowing for resolving bookmark by id ([50588e7](https://github.com/equinor/fusion-framework/commit/50588e7060c2d58037e5a949ff07bb72c8e4fb77))
- **bookmark-react-module:** fix type ([22219eb](https://github.com/equinor/fusion-framework/commit/22219ebb4b820b50d732e41057e57dca2a02944f))

## [0.1.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-bookmark@0.1.1...@equinor/fusion-framework-react-module-bookmark@0.1.2) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-bookmark

## 0.1.1 (2023-03-24)

### Bug Fixes

- **react-module-bookmark:** added navigation module to devDeps ([1d9083f](https://github.com/equinor/fusion-framework/commit/1d9083f57e62281bc52c649757dc450d2ecf7fdc))
- **react-module-bookmark:** changed import ti type import ([08507d1](https://github.com/equinor/fusion-framework/commit/08507d17e653baf0e42a314476994af63e80464a))

## 0.1.0 (2023-03-22)

### Features

- React bookmark module - hooks for the fusion bookmark module provider ([017c9d2](https://github.com/equinor/fusion-framework/commit/017c9d242ec5769600f38756718ed53456505f12))

### Bug Fixes

- **pr:** Fixing pr comments ([4ee3fb3](https://github.com/equinor/fusion-framework/commit/4ee3fb3b509c7b7560378e18ee51d9c1759a8685))
