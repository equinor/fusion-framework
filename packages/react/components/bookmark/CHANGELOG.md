# Change Log

## 3.0.1-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-react@9.0.7-next.0
  - @equinor/fusion-framework-react-module-bookmark@7.0.6-next.0

## 3.0.0

### Major Changes

- 17c063a: Bookmark components now use EDS CSS custom properties (`var(--eds-color-…)`) instead of the `@equinor/eds-tokens` JavaScript `tokens` object, so row hover and borders, section headings, shared icons and messages follow the active EDS colour scheme, including dark mode.
  
  **Breaking:** the host must load `@equinor/eds-tokens/css/variables`. There are no literal colour fallbacks, so without the stylesheet row borders, hover backgrounds, headings, icons and messages lose their colours. `@equinor/eds-tokens` is no longer a peer dependency. The dev portal already loads the stylesheet.
  
  **Migration:** add `@equinor/eds-tokens` (^2.0.0) to the host and import its CSS variables once at the app or portal entry point:
  
  ```ts
  import '@equinor/eds-tokens/css/variables';
  ```
  
  Refs equinor/fusion-core-tasks#2755

## 2.0.9

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 2.0.8

No changes in this release.

## 2.0.8-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0

## 2.0.8-next.0

### Patch Changes

- @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-react-module-bookmark@7.0.4-next.0

## 2.0.7

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 2.0.6

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959
- 0d1e372: Import `styled` as a named export from `styled-components`. The default import resolves to the CommonJS module object under native Node ESM, which left `styled.div` undefined; the named export works for bundlers and Node alike.

## 2.0.5

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 2.0.4

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 2.0.3

### Patch Changes

- efad984: Show accessible loading feedback for the app name while the edit bookmark modal resolves its app manifest.

## 2.0.2

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` `no-todo-without-issue` warnings by referencing tracking issues (#5089-#5095) and removing a stale empty TODO.
- 80c3e4a: Internal: align bookmark source filenames with their exported symbols; no public API changes.
- 80c3e4a: Internal: add intent comments to control-flow statements and iterator calls across bookmark UI components and hooks to satisfy the `require-intent-comment/flow` and `require-intent-comment/iterators` lint rules. No functional change.
- 80c3e4a: Internal: add intent comments to control-flow statements in `ImportBookmark.tsx` to satisfy the `require-intent-comment/flow` lint rule. No functional change.
- 80c3e4a: Internal: add intent comments to `.pipe()` operator chains in `Bookmark.tsx` and `ImportBookmark.tsx` to satisfy the `require-intent-comment/rxjs` lint rule. No functional change.
- 80c3e4a: Internal: add missing TSDoc comments to `Bookmark`, `BookmarkProvider`, `useBookmarkComponentContext`, `useBookmarkGrouping`, `CreateBookmarkModal`, `EditBookmarkModal`, `BookmarkFilter`, `ImportBookmarkModal`, `Loading`, `Message`, `Section`, `MoreMenu`, `Row`, `SectionList`, and `SharedIcon` to satisfy the `require-component-tsdoc`/`require-hook-tsdoc` lint rules. No functional change.
- 80c3e4a: Internal: split multi-export files into one export per file and convert pure interop re-exports to `export { X } from 'y'` syntax, per `fusion-lint`'s `single-export-per-file` rule. Also removed `modules/event/src/EventProvider.tsx`, a fully dead duplicate of `eventContext.ts`/`useEventProvider.ts`/`useModulesEventProvider.ts` with no remaining consumers. No behavior changes.

## 2.0.1

### Patch Changes

- 4f71408: Internal: Bump `@equinor/eds-core-react` from 2.4.1 to 2.5.0.
- 1fc204f: Internal: Bump `@equinor/eds-icons` from 1.3.0 to 1.4.0 (adds `partial_completion` icon).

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

### Minor Changes

- abffa53: Update EDS (Equinor Design System) packages to latest versions: `@equinor/eds-core-react` to ^2.2.0, `@equinor/eds-icons` to ^1.1.0, `@equinor/eds-tokens` to ^2.1.1, and `@equinor/eds-utils` to ^2.0.0.

  These are major version updates from the 0.x series. Consumers should verify compatibility with their applications, particularly if using `@equinor/fusion-react-side-sheet` which may require updates to support the new EDS versions.

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-react-module-bookmark@6.0.0
  - @equinor/fusion-observable@9.0.0

## 1.1.3

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-react@7.4.20
  - @equinor/fusion-framework-react-module-bookmark@5.0.2
  - @equinor/fusion-observable@8.5.8

## 1.1.2

### Patch Changes

- [#3714](https://github.com/equinor/fusion-framework/pull/3714) [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8) Thanks [@odinr](https://github.com/odinr)! - Fix MSAL v4 compatibility in bookmark SharedIcon component.
  - Replace deprecated defaultAccount with account property
  - Ensure proper account information access for bookmark sharing logic

  This change ensures the bookmark component works correctly with MSAL v4 while maintaining backward compatibility.

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-react@7.4.19

## 1.1.1

### Patch Changes

- [#3515](https://github.com/equinor/fusion-framework/pull/3515) [`6cb288b`](https://github.com/equinor/fusion-framework/commit/6cb288b9e1ec4fae68ae6899735c176837bb4275) Thanks [@odinr](https://github.com/odinr)! - ## Global Biome Configuration Modernization

  **Workspace-wide changes:**
  - Remove 19 rule overrides from `biome.json` to use Biome's strict "error" defaults
  - Enable `correctness/useUniqueElementIds` accessibility rule globally
  - Reduce configuration size by 40% (60+ → ~35 lines)
  - Eliminate all custom linting rule customizations

  **Package-specific changes:**
  - Replace static IDs with React `useId()` hooks in bookmark and dev-portal components
  - Fix `suspicious/noAssignInExpressions` violations in context, legacy-interopt, and observable packages
  - Update 11 React components for accessibility compliance

  **Impact:** All packages now use consistent, strict code quality enforcement with zero custom rule overrides.

  resolves: [#3494](https://github.com/equinor/fusion-framework/issues/3494)
  resolves: [#3495](https://github.com/equinor/fusion-framework/issues/3495)

- Updated dependencies [[`6cb288b`](https://github.com/equinor/fusion-framework/commit/6cb288b9e1ec4fae68ae6899735c176837bb4275)]:
  - @equinor/fusion-observable@8.5.5

## 1.1.0

### Minor Changes

- [#3363](https://github.com/equinor/fusion-framework/pull/3363) [`adb5176`](https://github.com/equinor/fusion-framework/commit/adb5176d2e4d14fb4c055ecd43d4c21c751a9a1d) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated @equinor/eds-utils from 0.8.5 to 0.9.0

  ### Changes
  - Updated @equinor/eds-utils dependency to latest version
  - Added Firefox detection utility support

  ### Links
  - [GitHub releases](https://github.com/equinor/design-system/releases)
  - [Changelog](https://github.com/equinor/design-system/blob/develop/packages/eds-utils/CHANGELOG.md)

### Patch Changes

- [#3400](https://github.com/equinor/fusion-framework/pull/3400) [`aed6c53`](https://github.com/equinor/fusion-framework/commit/aed6c5385df496a86d06dc0af9dacafc255ea605) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @equinor/eds-core-react from 0.45.1 to 0.49.0

  ### New Features
  - ✨ Always show "add new option" in Autocomplete when onAddNewOption is provided
  - ✨ Tabs call onChange with provided value if present
  - ✨ Add disabled prop to Tooltip
  - ✨ Autocomplete allow option-label prop to be used without type of object
  - ✨ Add support for adding new options in Autocomplete

  ### Bug Fixes
  - 🐛 Autocomplete - Don't call onOptionsChange when clicking "Add new"
  - 🐛 Table - Fix Firefox table header wrapping issue
  - 🐛 Tabs documentation type mismatch - update onChange parameter from number to number | string
  - 🐛 DatePicker Disable back button in year range based on year, not month
  - 🐛 Tabs now allow 'null' value as child element 'Tabs.List' and 'Tabs.Panel'
  - 🐛 Autocomplete prevent onAddNewOption from being called twice in Strict Mode
  - 🐛 Table export table row with pascal case
  - 🐛 Autocomplete: Improvements to placeholder text
  - 🐛 Menu: Ensure onClose is called when a MenuItem without onClick is clicked

  ### Links
  - [GitHub releases](https://github.com/equinor/design-system/releases/tag/eds-core-react%400.49.0)
  - [npm changelog](https://www.npmjs.com/package/@equinor/eds-core-react?activeTab=versions)

- [#3366](https://github.com/equinor/fusion-framework/pull/3366) [`daa362e`](https://github.com/equinor/fusion-framework/commit/daa362e7d92ad362e46d666c434d0f09687abad5) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update @equinor/eds-core-react from 0.48.0 to 0.49.0

  ### Changes
  - Updated @equinor/eds-core-react dependency to latest version across all packages
  - Fixed peerDependencies version mismatch in bookmark package
  - Includes bug fixes for Autocomplete and Table components
  - Adds new Autocomplete features for "add new option" functionality

  ### Affected Packages
  - packages/dev-portal
  - packages/react/components/bookmark
  - cookbooks/app-react-feature-flag
  - cookbooks/app-react-people

  ### Links
  - [GitHub releases](https://github.com/equinor/design-system/releases)
  - [Full Changelog](https://github.com/equinor/design-system/compare/eds-core-react@0.48.0...eds-core-react@0.49.0)

- Updated dependencies [[`29f6710`](https://github.com/equinor/fusion-framework/commit/29f6710238baf9b29f42394b30cb8b97f25462c3), [`7bb88c6`](https://github.com/equinor/fusion-framework/commit/7bb88c6247f3d93eccf363d610116c519f1ecff4), [`11143fa`](https://github.com/equinor/fusion-framework/commit/11143fa3002fb8a6c095052a04c7e596c56bafa8)]:
  - @equinor/fusion-observable@8.5.3

## 1.0.31

### Patch Changes

- [#3298](https://github.com/equinor/fusion-framework/pull/3298) [`6480bf1`](https://github.com/equinor/fusion-framework/commit/6480bf197db9428fed80299c235f0608db0ca6a3) Thanks [@dependabot](https://github.com/apps/dependabot)! - bump @equinor/eds-core-react from 0.43.0 to 0.48.0

## 1.0.30

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-react-module-bookmark@5.0.0
  - @equinor/fusion-framework-react@7.4.17

## 1.0.29

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.16
  - @equinor/fusion-framework-react-module-bookmark@4.0.12

## 1.0.28

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@4.0.11

## 1.0.27

### Patch Changes

- Updated dependencies [[`a506490`](https://github.com/equinor/fusion-framework/commit/a5064902f84d59eec7f64df13057918fcff1aad1)]:
  - @equinor/fusion-framework-react-module-bookmark@4.0.10

## 1.0.26

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@4.0.9

## 1.0.25

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@4.0.8

## 1.0.24

### Patch Changes

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-react-module-bookmark@4.0.7
  - @equinor/fusion-framework-react@7.4.15

## 1.0.23

### Patch Changes

- Updated dependencies [[`0d22e3c`](https://github.com/equinor/fusion-framework/commit/0d22e3c486ab11c40f14fb1f11f0b718e7bf1593)]:
  - @equinor/fusion-observable@8.5.1
  - @equinor/fusion-framework-react@7.4.14
  - @equinor/fusion-framework-react-module-bookmark@4.0.6

## 1.0.22

### Patch Changes

- Updated dependencies [[`08c3a15`](https://github.com/equinor/fusion-framework/commit/08c3a150a3b6fa2297bc714e91debbb1011009f2)]:
  - @equinor/fusion-framework-react-module-bookmark@4.0.5

## 1.0.21

### Patch Changes

- [#3097](https://github.com/equinor/fusion-framework/pull/3097) [`a2551fe`](https://github.com/equinor/fusion-framework/commit/a2551fe0267b4098c711b902ac4f53b91dff06df) Thanks [@Noggling](https://github.com/Noggling)! - Added the ability to copy bookmarks to the clipboard in the bookmark component when bookmark is shared with the user. This allows users to easily share bookmarks with others by copying the bookmark link to their clipboard.

- Updated dependencies [[`d247ec7`](https://github.com/equinor/fusion-framework/commit/d247ec7482a4d5231657875f6c6733ce37df07c9), [`89f80e4`](https://github.com/equinor/fusion-framework/commit/89f80e41dac04e71518c7314cada86ecc835708d)]:
  - @equinor/fusion-observable@8.5.0
  - @equinor/fusion-framework-react@7.4.13
  - @equinor/fusion-framework-react-module-bookmark@4.0.4

## 1.0.20

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.12
  - @equinor/fusion-framework-react-module-bookmark@4.0.3

## 1.0.19

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-observable@8.4.9
  - @equinor/fusion-framework-react-module-bookmark@4.0.2
  - @equinor/fusion-framework-react@7.4.11

## 1.0.18

### Patch Changes

- Updated dependencies [[`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-react-module-bookmark@4.0.1
  - @equinor/fusion-observable@8.4.8
  - @equinor/fusion-framework-react@7.4.10

## 1.0.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.9
  - @equinor/fusion-framework-react-module-bookmark@4.0.0

## 1.0.16

### Patch Changes

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-react-module-bookmark@3.0.8
  - @equinor/fusion-observable@8.4.7
  - @equinor/fusion-framework-react@7.4.8

## 1.0.15

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.7
  - @equinor/fusion-framework-react-module-bookmark@3.0.7

## 1.0.14

### Patch Changes

- [#2969](https://github.com/equinor/fusion-framework/pull/2969) [`cf67e87`](https://github.com/equinor/fusion-framework/commit/cf67e87c0bf83230fa77ff7a66254cd615675c34) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @equinor/eds-core-react from 0.43.0 to 0.45.0

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@3.0.6
  - @equinor/fusion-framework-react@7.4.6

## 1.0.13

### Patch Changes

- Updated dependencies [[`5139102`](https://github.com/equinor/fusion-framework/commit/5139102838c30f73f3fcbc81fb6e78814f86445c)]:
  - @equinor/fusion-framework-react@7.4.5
  - @equinor/fusion-framework-react-module-bookmark@3.0.5

## 1.0.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.4
  - @equinor/fusion-framework-react-module-bookmark@3.0.4

## 1.0.11

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`8c6c598`](https://github.com/equinor/fusion-framework/commit/8c6c598fce973f9c24426d5e108cc3301d2da139), [`d20db24`](https://github.com/equinor/fusion-framework/commit/d20db24c73690e90a5860fe5160909c77efa41cb), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424)]:
  - @equinor/fusion-framework-react-module-bookmark@3.0.3
  - @equinor/fusion-observable@8.4.6
  - @equinor/fusion-framework-react@7.4.3

## 1.0.10

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.4.2
  - @equinor/fusion-framework-react-module-bookmark@3.0.2

## 1.0.9

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-observable@8.4.5
  - @equinor/fusion-framework-react-module-bookmark@3.0.1
  - @equinor/fusion-framework-react@7.4.1

## 1.0.8

### Patch Changes

- [#2827](https://github.com/equinor/fusion-framework/pull/2827) [`4578b18`](https://github.com/equinor/fusion-framework/commit/4578b1835b70bd0869441c8fcf6d188f6440f192) Thanks [@odinr](https://github.com/odinr)! - fixed peer dependencies

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-react@7.4.0
  - @equinor/fusion-framework-react-module-bookmark@3.0.0

## 1.0.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.8
  - @equinor/fusion-framework-react-module-bookmark@2.3.2

## 1.0.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.7
  - @equinor/fusion-framework-react-module-bookmark@2.3.1

## 1.0.5

### Patch Changes

- [#2691](https://github.com/equinor/fusion-framework/pull/2691) [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb) Thanks [@odinr](https://github.com/odinr)! - Minor adjustment to bookmark component

- [#2691](https://github.com/equinor/fusion-framework/pull/2691) [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb) Thanks [@odinr](https://github.com/odinr)! - improved handling of provider

- Updated dependencies [[`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb)]:
  - @equinor/fusion-framework-react-module-bookmark@2.3.0
  - @equinor/fusion-framework-react@7.3.6

## 1.0.4

### Patch Changes

- [#2690](https://github.com/equinor/fusion-framework/pull/2690) [`809bee0`](https://github.com/equinor/fusion-framework/commit/809bee089d5d84799a3834294ca02937eaa46a0e) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump @equinor/eds-icons from 0.21.0 to 0.22.0

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.5
  - @equinor/fusion-framework-react-module-bookmark@2.2.4

## 1.0.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.4
  - @equinor/fusion-framework-react-module-bookmark@2.2.3

## 1.0.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.3
  - @equinor/fusion-framework-react-module-bookmark@2.2.2

## 1.0.1

### Patch Changes

- Updated dependencies [[`7e67ae1`](https://github.com/equinor/fusion-framework/commit/7e67ae127a3a5256df925ae6bd472aa32b8d9292)]:
  - @equinor/fusion-framework-react-module-bookmark@2.2.1

## 1.0.0

### Major Changes

- [#2410](https://github.com/equinor/fusion-framework/pull/2410) [`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641) Thanks [@odinr](https://github.com/odinr)! - **@equinor/fusion-framework-react-module-bookmark:**

  Updated the `Bookmark` component to use the `useBookmarkComponentContext` hook for accessing the bookmark provider and state.
  - Replaced the `useBookmark` hook with `useBookmarkComponentContext` in the `Bookmark` component.
  - Updated the `BookmarkProvider` component to use `createContext` and `useContext` for managing the bookmark provider state.
  - Modified the `CreateBookmarkModal` and `EditBookmarkModal` components to use the `useBookmarkComponentContext` hook.
  - Enhanced the `BookmarkProvider` component to include the current application context.
  - Improved error handling and loading state management in the `Bookmark` component.

### Patch Changes

- Updated dependencies [[`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641)]:
  - @equinor/fusion-framework-react-module-bookmark@2.2.0
  - @equinor/fusion-framework-react@7.3.2

## 0.5.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.3.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.19

## 0.5.2

### Patch Changes

- [#2494](https://github.com/equinor/fusion-framework/pull/2494) [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251) Thanks [@odinr](https://github.com/odinr)! - Adjusted module to the new app service API.

  > [!WARNING]
  > This will introduce breaking changes to the configuration of `AppConfigurator.client`.

  **Added**
  - Introduced `AppClient` class to handle application manifest and configuration queries.
  - Added `zod` to validate the application manifest.

  **Changed**
  - Updated `AppModuleProvider` to use `AppClient` for fetching application manifests and configurations.
  - Modified `AppConfigurator` to utilize `AppClient` for client configuration.
  - Updated `useApps` hook with new input parameter for `filterByCurrentUser` in `fusion-framework-react`.

  **Migration**

  before:

  ```ts
  configurator.setClient({
    getAppManifest: {
      client: {
        fn: ({ appKey }) => httpClient.json$<ApiApp>(`/apps/${appKey}`),
      },
      key: ({ appKey }) => appKey,
    },
    getAppManifests: {
      client: {
        fn: () => httpClient.json$<ApiApp[]>(`/apps`),
      },
      key: () => `all-apps`,
    },
    getAppConfig: {
      client: {
        fn: ({ appKey }) => httpClient.json$<ApiApp>(`/apps/${appKey}/config`),
      },
      key: ({ appKey }) => appKey,
    },
  });
  ```

  after:

  ```ts
  import { AppClient } from `@equinor/fusion-framework-module-app`;
  configurator.setClient(new AppClient());
  ```

  custom client implementation:

  ```ts
  import { AppClient } from `@equinor/fusion-framework-module-app`;
  class CustomAppClient implements IAppClient { ... }
  configurator.setClient(new CustomAppClient());
  ```

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-react@7.3.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.18

## 0.5.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.2.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.17

## 0.5.0

### Minor Changes

- [#2465](https://github.com/equinor/fusion-framework/pull/2465) [`eb11a19`](https://github.com/equinor/fusion-framework/commit/eb11a1952cfa5a1ec8ca40d8f53303ff7c675cbe) Thanks [@dependabot](https://github.com/apps/dependabot)! - updated @equinor/eds-core-react to 0.42.0

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.2.2
  - @equinor/fusion-framework-react-module-bookmark@2.1.16

## 0.4.15

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.1.15
  - @equinor/fusion-framework-react@7.2.1

## 0.4.14

### Patch Changes

- [#2403](https://github.com/equinor/fusion-framework/pull/2403) [`67ea61d`](https://github.com/equinor/fusion-framework/commit/67ea61dad8f50e8b8b977008b26374c2f982eb4d) Thanks [@dependabot](https://github.com/apps/dependabot)! - bump @equinor/eds-core-react from 0.40.1 to 0.41.2

  [see EDS changelog](https://github.com/equinor/design-system/blob/develop/packages/eds-core-react/CHANGELOG.md)

- Updated dependencies [[`843edd9`](https://github.com/equinor/fusion-framework/commit/843edd96f2a01ebd814766105902977cdc1cdf8e)]:
  - @equinor/fusion-framework-react@7.2.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.14

## 0.4.13

### Patch Changes

- [#2350](https://github.com/equinor/fusion-framework/pull/2350) [`960ca34`](https://github.com/equinor/fusion-framework/commit/960ca34cae26f386e28c16bac00e7932f4f9199a) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @equinor/eds-core-react from 0.38.0 to 0.40.1

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.1.4
  - @equinor/fusion-framework-react-module-bookmark@2.1.13

## 0.4.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.1.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.12

## 0.4.11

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

- Updated dependencies [[`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1), [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee)]:
  - @equinor/fusion-framework-react-module-bookmark@2.1.11
  - @equinor/fusion-framework-react@7.1.2

## 0.4.10

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.1.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.10

## 0.4.9

### Patch Changes

- [#2205](https://github.com/equinor/fusion-framework/pull/2205) [`4e64552`](https://github.com/equinor/fusion-framework/commit/4e64552a3c1b0324e1deda93779eab16dbebbed3) Thanks [@odinr](https://github.com/odinr)! - Updated `@equinor/eds-core-react` dependency to version `^0.38.0`
  Updated `@equinor/eds-utils` dependency to version `^0.8.5`
- Updated dependencies [[`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8)]:
  - @equinor/fusion-framework-react@7.1.0
  - @equinor/fusion-framework-react-module-bookmark@2.1.9

## 0.4.8

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.0.8
  - @equinor/fusion-framework-react-module-bookmark@2.1.8

## 0.4.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.1.7
  - @equinor/fusion-framework-react@7.0.7

## 0.4.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.1.6
  - @equinor/fusion-framework-react@7.0.6

## 0.4.5

### Patch Changes

- [#2098](https://github.com/equinor/fusion-framework/pull/2098) [`5093391`](https://github.com/equinor/fusion-framework/commit/5093391eabda84873041ee89632f26770734b03c) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump @equinor/eds-core-react from 0.36.1 to 0.37.0

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.1.5
  - @equinor/fusion-framework-react@7.0.5

## 0.4.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.0.4
  - @equinor/fusion-framework-react-module-bookmark@2.1.4

## 0.4.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.0.3
  - @equinor/fusion-framework-react-module-bookmark@2.1.3

## 0.4.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@7.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.1.2

## 0.4.1

### Patch Changes

- [#1981](https://github.com/equinor/fusion-framework/pull/1981) [`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc) Thanks [@eikeland](https://github.com/eikeland)! - Align package exports with node10+ documentation.

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-react@7.0.1
  - @equinor/fusion-framework-react-module-bookmark@2.1.1

## 0.4.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-react-module-bookmark@2.1.0
  - @equinor/fusion-framework-react@7.0.0

## 0.3.11

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.35
  - @equinor/fusion-framework-react@6.0.5

## 0.3.10

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@6.0.4
  - @equinor/fusion-framework-react-module-bookmark@2.0.34

## 0.3.9

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@6.0.3
  - @equinor/fusion-framework-react-module-bookmark@2.0.33

## 0.3.8

### Patch Changes

- [#1823](https://github.com/equinor/fusion-framework/pull/1823) [`9733563`](https://github.com/equinor/fusion-framework/commit/9733563ad072a6c21d61952d6d71978b88612ac5) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump @equinor/eds-core-react from 0.35.1 to 0.36.0

## 0.3.7

### Patch Changes

- Updated dependencies [[`2a813bc`](https://github.com/equinor/fusion-framework/commit/2a813bc0a32f53e7515f16f8b5cba1cf1e5018a3)]:
  - @equinor/fusion-framework-react@6.0.2
  - @equinor/fusion-framework-react-module-bookmark@2.0.32

## 0.3.6

### Patch Changes

- Updated dependencies [[`fdbe12f`](https://github.com/equinor/fusion-framework/commit/fdbe12f258aeb98d91094f16f2d8ce229d7b13ee)]:
  - @equinor/fusion-framework-react@6.0.1
  - @equinor/fusion-framework-react-module-bookmark@2.0.31

## 0.3.5

### Patch Changes

- [#1754](https://github.com/equinor/fusion-framework/pull/1754) [`81e7db7`](https://github.com/equinor/fusion-framework/commit/81e7db74690aa7284584d3820494cb71e6ad6c91) Thanks [@eikeland](https://github.com/eikeland)! - Updating eds packages to mitigate type errors after latest version, @equinor/ids-icons >= 0.20.0.

- Updated dependencies [[`8b031c3`](https://github.com/equinor/fusion-framework/commit/8b031c31f314deeffdf395fc847e4279b61aab7e)]:
  - @equinor/fusion-framework-react@6.0.0
  - @equinor/fusion-framework-react-module-bookmark@2.0.30

## 0.3.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.29

## 0.3.3

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.9
  - @equinor/fusion-framework-react-module-bookmark@2.0.28

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.8
  - @equinor/fusion-framework-react-module-bookmark@2.0.27

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.7
  - @equinor/fusion-framework-react-module-bookmark@2.0.26

## 0.3.0

### Minor Changes

- [#1615](https://github.com/equinor/fusion-framework/pull/1615) [`750a7f5`](https://github.com/equinor/fusion-framework/commit/750a7f5f96104e33d4a436ff858044516e269c68) Thanks [@Noggling](https://github.com/Noggling)! - Implement a "No Content" message and relocate the "Loading" indicator to the bookmarks component. Additionally, incorporate an effect to handle cases where the "onBookmarksChanged" event is not triggered.

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.6
  - @equinor/fusion-framework-react-module-bookmark@2.0.25

## 0.2.14

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.3.5
  - @equinor/fusion-framework-react-module-bookmark@2.0.24

## 0.2.13

### Patch Changes

- Updated dependencies [[`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-react-module-bookmark@2.0.23
  - @equinor/fusion-framework-react@5.3.4

## 0.2.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.22

## 0.2.11

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.21
  - @equinor/fusion-framework-react@5.3.3

## 0.2.10

### Patch Changes

- [#1348](https://github.com/equinor/fusion-framework/pull/1348) [`0acc8827`](https://github.com/equinor/fusion-framework/commit/0acc8827e5e2df8b5b2aeac5e1a2cd29c4384e78) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @equinor/eds-core-react from 0.32.4 to 0.33.0
  - support for [styled-components@6](https://styled-components.com/releases#v6.0.0)

## 0.2.9

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.20
  - @equinor/fusion-framework-react@5.3.2

## 0.2.8

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-react@5.3.1
  - @equinor/fusion-framework-react-module-bookmark@2.0.19

## 0.2.7

### Patch Changes

- Updated dependencies [[`3896fbec`](https://github.com/equinor/fusion-framework/commit/3896fbec3458dbe2ebd66e772465d5f89cd20658)]:
  - @equinor/fusion-framework-react@5.3.0
  - @equinor/fusion-framework-react-module-bookmark@2.0.18

## 0.2.6

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.2.7
  - @equinor/fusion-framework-react-module-bookmark@2.0.17

## 0.2.5

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react@5.2.6
  - @equinor/fusion-framework-react-module-bookmark@2.0.16

## 0.2.4

### Patch Changes

- [`18b70b98`](https://github.com/equinor/fusion-framework/commit/18b70b98454df296a2a06fa5281ae9b6556d9a67) Thanks [@odinr](https://github.com/odinr)! - test 3

## 0.2.3

### Patch Changes

- [`c9b5f360`](https://github.com/equinor/fusion-framework/commit/c9b5f3605ff6ffe355eec9b709a5a6c5784355e5) Thanks [@odinr](https://github.com/odinr)! - test 2

## 0.2.2

### Patch Changes

- [`f7db2499`](https://github.com/equinor/fusion-framework/commit/f7db249937212f876beb87d2941036f7e5f793d4) Thanks [@odinr](https://github.com/odinr)! - test release

## 0.2.1

### Patch Changes

- [`066d843c`](https://github.com/equinor/fusion-framework/commit/066d843c88cb974150f23f4fb9e7d0b066c93594) Thanks [@odinr](https://github.com/odinr)! - fix typo in styled components

- Updated dependencies []:
  - @equinor/fusion-framework-react-module-bookmark@2.0.15
  - @equinor/fusion-framework-react@5.2.5

## 0.2.0

### Minor Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Removed emotion styling

  issues whit conflicting package when using 3x jss frameworks (mui, styled-components, emotion)

  _this might break jss class generation front-end, since classnames changes_

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1129](https://github.com/equinor/fusion-framework/pull/1129) [`f672d0bb`](https://github.com/equinor/fusion-framework/commit/f672d0bba71a7ea6cd08135778fda67ff38f3ac3) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @equinor/eds-core-react from 0.30.0 to 0.32.4

- [#1122](https://github.com/equinor/fusion-framework/pull/1122) [`1a055b21`](https://github.com/equinor/fusion-framework/commit/1a055b21e07f84bc5d35cc891586aa9aa0bdf661) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update styled-components to [^6.0.7](https://github.com/styled-components/styled-components/releases/tag/v6.0.7)
  - upgraded dev deps of `@equinor/fusion-framework-react-components-bookmark` to react 18, see style-components [changelog](https://github.com/styled-components/styled-components/releases/tag/v6.0.0)
  - removed `@types/style-components` from `@equinor/fusion-framework-react-components-bookmark`

  see style-components [migration guide](https://styled-components.com/docs/faqs#what-do-i-need-to-do-to-migrate-to-v6)

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272)]:
  - @equinor/fusion-framework-react-module-bookmark@2.0.14
  - @equinor/fusion-framework-react@5.2.4

## 0.1.16

### Patch Changes

- [#1047](https://github.com/equinor/fusion-framework/pull/1047) [`1a2880d2`](https://github.com/equinor/fusion-framework/commit/1a2880d2e4c80ac5ce08f63ca3699fe77e4b565c) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump @typescript-eslint/eslint-plugin from 5.59.11 to 6.1.0

  only style semantics updated

- Updated dependencies [[`1a2880d2`](https://github.com/equinor/fusion-framework/commit/1a2880d2e4c80ac5ce08f63ca3699fe77e4b565c), [`1749da29`](https://github.com/equinor/fusion-framework/commit/1749da290c98c0a43b9fdf2253dfb224e4ccdcd0)]:
  - @equinor/fusion-framework-react@5.2.3
  - @equinor/fusion-framework-react-module-bookmark@2.0.13

## 0.1.15

### Patch Changes

- [#958](https://github.com/equinor/fusion-framework/pull/958) [`e50acbb2`](https://github.com/equinor/fusion-framework/commit/e50acbb28ef10c83cf6e7913fa9f03ed971f0957) Thanks [@odinr](https://github.com/odinr)! - _refactor: only added missing deps for stand alone compile_

## 0.1.14

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

## 0.1.13

### Patch Changes

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

- Updated dependencies [[`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c)]:
  - @equinor/fusion-framework-react-module-bookmark@2.0.12

## 0.1.12

### Patch Changes

- 727fb935: fix(react-module-bookmark): module can be undefined

  the bookmark module might not been enable, which makes the application crash.

  **TODO:**
  - [ ] create a simpler hook for using bookmark
  - [ ] create a hook for exposing the module
  - [ ] create better documentation

- Updated dependencies [727fb935]
  - @equinor/fusion-framework-react-module-bookmark@2.0.11

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.1.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.10...@equinor/fusion-framework-react-components-bookmark@0.1.11) (2023-05-24)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.9...@equinor/fusion-framework-react-components-bookmark@0.1.10) (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.8...@equinor/fusion-framework-react-components-bookmark@0.1.9) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.7...@equinor/fusion-framework-react-components-bookmark@0.1.8) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## 0.1.7 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.5...@equinor/fusion-framework-react-components-bookmark@0.1.6) (2023-05-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.4...@equinor/fusion-framework-react-components-bookmark@0.1.5) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.3...@equinor/fusion-framework-react-components-bookmark@0.1.4) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## 0.1.3 (2023-05-10)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.1...@equinor/fusion-framework-react-components-bookmark@0.1.2) (2023-05-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## [0.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-components-bookmark@0.1.0...@equinor/fusion-framework-react-components-bookmark@0.1.1) (2023-05-05)

**Note:** Version bump only for package @equinor/fusion-framework-react-components-bookmark

## 0.1.0 (2023-04-24)

### Features

- **bookmark-component:** new bookmark component for creating and editing bookmarks initial commit ([bd3bfec](https://github.com/equinor/fusion-framework/commit/bd3bfeca877df6076ca711333d0b96a44504c888))

### Bug Fixes

- **bookmark-component:** add group by context ([20291f3](https://github.com/equinor/fusion-framework/commit/20291f3cd8284ff5b0eb2db30f9e4040a870ba70))
- **bookmark-component:** removed comment ([72c7147](https://github.com/equinor/fusion-framework/commit/72c7147609b229fb68576068c0f2944e5e3bbae0))
- **bookmark-component:** styles update, added loading spinner and update with current view' ([d5e1143](https://github.com/equinor/fusion-framework/commit/d5e1143f125410beb46a462e92591e3f9bbb809d))
- **bookmark:** fix linting ([17b179f](https://github.com/equinor/fusion-framework/commit/17b179fbb25243730dd65cc116c86471074faabc))
- pull request feedback fixes ([a0d9aa6](https://github.com/equinor/fusion-framework/commit/a0d9aa69a5ffc4e6da5061df61969d860c4be909))
