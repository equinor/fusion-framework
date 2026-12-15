# Change Log

## 7.0.9-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-query@7.0.10-next.0
  - @equinor/fusion-framework-module-context@9.1.3-next.0

## 7.0.8

### Patch Changes

- de95578: Publish a patch from the public Fusion Framework repository to restore npm build provenance for consumers using pnpm's `trustPolicy: no-downgrade`. This changeset does not change package APIs or runtime behavior.
  
  Refs: https://github.com/equinor/fusion-core-tasks/issues/3187

## 7.0.7

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-context@9.1.0

## 7.0.7-next.1

### Patch Changes

- daa0612: Internal: publish every package on the `next` pre-release tag so the whole framework can be installed as a coherent set.
  
  Packages without their own changes are bumped only to receive a `-next.N` version and the `next` dist-tag on npm. Install with:
  
  ```bash
  pnpm add @equinor/fusion-framework-react-app@next
  ```
- Updated dependencies [daa0612]
  - @equinor/fusion-observable@9.2.6-next.0
  - @equinor/fusion-query@7.0.8-next.0

## 7.0.7-next.0

### Patch Changes

- Updated dependencies [d8b1f10]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-context@9.1.0-next.0
  - @equinor/fusion-framework-react-module@4.0.7-next.0

## 7.0.6

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.

## 7.0.5

### Patch Changes

- 0d1e372: Publish spec-compliant ESM that loads under native Node, not only through a bundler.
  
  Every package now declares `"type": "module"`, and every relative import in the emitted `dist/esm` carries an explicit `.js` extension. Previously, tools that hand dependencies to Node's ESM resolver — such as Vitest with externalized dependencies — failed with `ERR_MODULE_NOT_FOUND` on imports like `./FrameworkConfigurator`. Consumers can remove the `server.deps.inline: [/@equinor\/fusion-framework/]` Vitest workaround once on these versions.
  
  Bundled builds are unaffected; Vite, webpack, and Rollup resolve the explicit extensions as before.
  
  Ref: https://github.com/equinor/fusion/issues/959

## 7.0.4

### Patch Changes

- d04e564: Internal: restrict published package contents to compiled distribution files and required runtime artifacts so editor tooling does not load workspace TypeScript configurations from dependencies.

## 7.0.3

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-framework-module-context@9.0.0

## 7.0.2

### Patch Changes

- 80c3e4a: Internal: added a missing intent comment for object-merge logic; no public API changes.
- 80c3e4a: Internal: add intent comment to the `useCurrentContext` control-flow statement to satisfy the `require-intent-comment/flow` lint rule. No functional change.
- 80c3e4a: Internal: add missing TSDoc comments to `useCurrentContext`, `useModuleQueryContext`, and `useQueryContext` to satisfy the `require-hook-tsdoc` lint rule. No functional change.
- 80c3e4a: Internal: split multi-export files into one export per file and convert pure interop re-exports to `export { X } from 'y'` syntax, per `fusion-lint`'s `single-export-per-file` rule. Also removed `modules/event/src/EventProvider.tsx`, a fully dead duplicate of `eventContext.ts`/`useEventProvider.ts`/`useModulesEventProvider.ts` with no remaining consumers. No behavior changes.

## 7.0.1

### Patch Changes

- 86a0599: Clarify the React context module README by documenting all package exports and linking to the existing app-scoped context wrapper documentation.

## 7.0.0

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
  - @equinor/fusion-framework-module-context@8.0.0
  - @equinor/fusion-framework-react-module@4.0.0
  - @equinor/fusion-observable@9.0.0
  - @equinor/fusion-query@7.0.0

## 6.2.34

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-module-context@7.0.3
  - @equinor/fusion-framework-react-module@3.1.14
  - @equinor/fusion-observable@8.5.8
  - @equinor/fusion-query@6.0.4

## 6.2.33

### Patch Changes

- Updated dependencies [[`6cb288b`](https://github.com/equinor/fusion-framework/commit/6cb288b9e1ec4fae68ae6899735c176837bb4275), [`d3bcafe`](https://github.com/equinor/fusion-framework/commit/d3bcafed8b8c5a02ebe68693588cb376ed5e1b0e)]:
  - @equinor/fusion-framework-module-context@7.0.1
  - @equinor/fusion-observable@8.5.5
  - @equinor/fusion-query@6.0.0

## 6.2.32

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-context@7.0.0
  - @equinor/fusion-framework-react-module@3.1.13

## 6.2.31

### Patch Changes

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-query@5.2.11
  - @equinor/fusion-framework-module-context@6.0.6

## 6.2.30

### Patch Changes

- Updated dependencies [[`0d22e3c`](https://github.com/equinor/fusion-framework/commit/0d22e3c486ab11c40f14fb1f11f0b718e7bf1593)]:
  - @equinor/fusion-observable@8.5.1
  - @equinor/fusion-query@5.2.10
  - @equinor/fusion-framework-module-context@6.0.5

## 6.2.29

### Patch Changes

- Updated dependencies [[`d247ec7`](https://github.com/equinor/fusion-framework/commit/d247ec7482a4d5231657875f6c6733ce37df07c9), [`89f80e4`](https://github.com/equinor/fusion-framework/commit/89f80e41dac04e71518c7314cada86ecc835708d)]:
  - @equinor/fusion-observable@8.5.0
  - @equinor/fusion-query@5.2.9
  - @equinor/fusion-framework-module-context@6.0.4

## 6.2.28

### Patch Changes

- Updated dependencies [[`231e24e`](https://github.com/equinor/fusion-framework/commit/231e24eef9ca33db2fbde2fdd1c918eeb620c8c4)]:
  - @equinor/fusion-framework-module-context@6.0.3

## 6.2.27

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-observable@8.4.9
  - @equinor/fusion-framework-module-context@6.0.2
  - @equinor/fusion-query@5.2.8
  - @equinor/fusion-framework-react-module@3.1.12

## 6.2.26

### Patch Changes

- Updated dependencies [[`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-observable@8.4.8
  - @equinor/fusion-query@5.2.7
  - @equinor/fusion-framework-module-context@6.0.1
  - @equinor/fusion-framework-react-module@3.1.11

## 6.2.25

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-context@6.0.0
  - @equinor/fusion-framework-react-module@3.1.10
  - @equinor/fusion-query@5.2.6

## 6.2.24

### Patch Changes

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-observable@8.4.7
  - @equinor/fusion-query@5.2.5
  - @equinor/fusion-framework-module-context@5.1.3
  - @equinor/fusion-framework-react-module@3.1.9

## 6.2.23

### Patch Changes

- Updated dependencies [[`2c9fcd6`](https://github.com/equinor/fusion-framework/commit/2c9fcd6bcacb3e1b94d7aa4ad2e9d216a329faa5)]:
  - @equinor/fusion-framework-module-context@5.1.2

## 6.2.22

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-query@5.2.4
  - @equinor/fusion-framework-module-context@5.1.1

## 6.2.21

### Patch Changes

- Updated dependencies [[`5da6b2d`](https://github.com/equinor/fusion-framework/commit/5da6b2d4cb7fb93ff3784753a0052d3362ab828d)]:
  - @equinor/fusion-framework-module-context@5.1.0

## 6.2.20

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`d20db24`](https://github.com/equinor/fusion-framework/commit/d20db24c73690e90a5860fe5160909c77efa41cb), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424)]:
  - @equinor/fusion-framework-react-module@3.1.8
  - @equinor/fusion-observable@8.4.6
  - @equinor/fusion-framework-module-context@5.0.19
  - @equinor/fusion-query@5.2.3

## 6.2.19

### Patch Changes

- Updated dependencies [[`11e18fd`](https://github.com/equinor/fusion-framework/commit/11e18fd755e65d1bbbb9b98638fdb9a98c2c23ab)]:
  - @equinor/fusion-framework-module-context@5.0.18

## 6.2.18

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`2fe6241`](https://github.com/equinor/fusion-framework/commit/2fe624186640c3b30079c7d76f0e3af65f64f5d2), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d)]:
  - @equinor/fusion-framework-react-module@3.1.7
  - @equinor/fusion-observable@8.4.5
  - @equinor/fusion-query@5.2.2
  - @equinor/fusion-framework-module-context@5.0.17

## 6.2.17

### Patch Changes

- Updated dependencies [[`7f4a381`](https://github.com/equinor/fusion-framework/commit/7f4a381ee3594a8cc1c77f0c13c1ba70223d8bf1)]:
  - @equinor/fusion-observable@8.4.4
  - @equinor/fusion-query@5.2.1
  - @equinor/fusion-framework-module-context@5.0.16

## 6.2.16

### Patch Changes

- Updated dependencies [[`a965fbe`](https://github.com/equinor/fusion-framework/commit/a965fbeb9544b74f7d7b4aaa1e57c50d2ae4a564)]:
  - @equinor/fusion-query@5.2.0
  - @equinor/fusion-framework-module-context@5.0.15

## 6.2.15

### Patch Changes

- Updated dependencies [[`30767a2`](https://github.com/equinor/fusion-framework/commit/30767a2f72b54c2a3ea98ce08186017e34ae16bd)]:
  - @equinor/fusion-observable@8.4.3
  - @equinor/fusion-query@5.1.5
  - @equinor/fusion-framework-module-context@5.0.14

## 6.2.14

### Patch Changes

- Updated dependencies [[`21db01b`](https://github.com/equinor/fusion-framework/commit/21db01bbe5113b07aaa715d554378561e1a5223d)]:
  - @equinor/fusion-observable@8.4.2
  - @equinor/fusion-query@5.1.4
  - @equinor/fusion-framework-module-context@5.0.13

## 6.2.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-context@5.0.12
  - @equinor/fusion-framework-react-module@3.1.6

## 6.2.12

### Patch Changes

- Updated dependencies [[`f7c143d`](https://github.com/equinor/fusion-framework/commit/f7c143d44a88cc25c377d3ce8c3d1744114b891d)]:
  - @equinor/fusion-observable@8.4.1
  - @equinor/fusion-framework-module-context@5.0.11
  - @equinor/fusion-query@5.1.3

## 6.2.11

### Patch Changes

- Updated dependencies [[`be2e925`](https://github.com/equinor/fusion-framework/commit/be2e92532f4a4b8f0b2c9e12d4adf942d380423e)]:
  - @equinor/fusion-query@5.1.2
  - @equinor/fusion-framework-module-context@5.0.10
  - @equinor/fusion-framework-react-module@3.1.5

## 6.2.10

### Patch Changes

- Updated dependencies [[`bbde502`](https://github.com/equinor/fusion-framework/commit/bbde502e638f459379f63968febbc97ebe282b76), [`decb9e9`](https://github.com/equinor/fusion-framework/commit/decb9e9e3d1bb1b0577b729a1e7ae812afdd83cb), [`e092f75`](https://github.com/equinor/fusion-framework/commit/e092f7599f1f2e0e0676a9f10565299272813594)]:
  - @equinor/fusion-observable@8.4.0
  - @equinor/fusion-query@5.1.1
  - @equinor/fusion-framework-module-context@5.0.9
  - @equinor/fusion-framework-react-module@3.1.4

## 6.2.9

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
  - @equinor/fusion-observable@8.3.3
  - @equinor/fusion-framework-module-context@5.0.8

## 6.2.8

### Patch Changes

- Updated dependencies [[`97e41a5`](https://github.com/equinor/fusion-framework/commit/97e41a55d05644b6684c6cb165b65b115bd416eb)]:
  - @equinor/fusion-observable@8.3.2
  - @equinor/fusion-query@5.0.5
  - @equinor/fusion-framework-module-context@5.0.7

## 6.2.7

### Patch Changes

- Updated dependencies [[`1681940`](https://github.com/equinor/fusion-framework/commit/16819401db191321637fb2a17390abd98738c103), [`72f48ec`](https://github.com/equinor/fusion-framework/commit/72f48eccc7262f6c419c60cc32f0dc829601ceab)]:
  - @equinor/fusion-query@5.0.4
  - @equinor/fusion-observable@8.3.1
  - @equinor/fusion-framework-module-context@5.0.6

## 6.2.6

### Patch Changes

- Updated dependencies [[`6a81125`](https://github.com/equinor/fusion-framework/commit/6a81125ca856bbddbd1ec9e66a30e887cef93f66), [`cd737c2`](https://github.com/equinor/fusion-framework/commit/cd737c2f916747965ece46ed6f33fdadb776c90b)]:
  - @equinor/fusion-query@5.0.3
  - @equinor/fusion-framework-module-context@5.0.5
  - @equinor/fusion-framework-react-module@3.1.2

## 6.2.5

### Patch Changes

- Updated dependencies [[`bd3d3e1`](https://github.com/equinor/fusion-framework/commit/bd3d3e165b3cbcef8f2c7b3219d21387731e5995)]:
  - @equinor/fusion-query@5.0.2
  - @equinor/fusion-framework-module-context@5.0.4

## 6.2.4

### Patch Changes

- Updated dependencies [[`491c2e0`](https://github.com/equinor/fusion-framework/commit/491c2e05a2383dc7aa310f11ba6f7325a69e7197)]:
  - @equinor/fusion-query@5.0.1
  - @equinor/fusion-framework-module-context@5.0.3

## 6.2.3

### Patch Changes

- Updated dependencies [[`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2), [`b9c1643`](https://github.com/equinor/fusion-framework/commit/b9c164337d984e760d4701d1c534b14cb52aa7e2)]:
  - @equinor/fusion-query@5.0.0
  - @equinor/fusion-framework-module-context@5.0.2

## 6.2.2

### Patch Changes

- Updated dependencies [[`572a199`](https://github.com/equinor/fusion-framework/commit/572a199b8b3070af16d76238aa30d7aaf36a115a), [`f5e4090`](https://github.com/equinor/fusion-framework/commit/f5e4090fa285db8dc10e09b450cee5767437d883)]:
  - @equinor/fusion-observable@8.3.0
  - @equinor/fusion-query@4.2.0
  - @equinor/fusion-framework-module-context@5.0.1

## 6.2.1

### Patch Changes

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-react-module@3.1.1
  - @equinor/fusion-framework-module-context@5.0.0

## 6.2.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-react-module@3.1.0
  - @equinor/fusion-observable@8.2.0
  - @equinor/fusion-framework-module-context@5.0.0
  - @equinor/fusion-query@4.1.0

## 6.1.2

### Patch Changes

- Updated dependencies [[`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098), [`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098)]:
  - @equinor/fusion-framework-module-context@4.2.0

## 6.1.1

### Patch Changes

- Updated dependencies [[`7424ad3`](https://github.com/equinor/fusion-framework/commit/7424ad37760904b7897bcafc11d85235246e1381)]:
  - @equinor/fusion-framework-module-context@4.1.1

## 6.1.0

### Minor Changes

- [#1760](https://github.com/equinor/fusion-framework/pull/1760) [`6e6ee6b`](https://github.com/equinor/fusion-framework/commit/6e6ee6b7ce280820111e8b98ac8377efb15808ef) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - - Add FusionContextSearchError.
  - Potential _BREAKING_:
    - Error in `ContextProvider.ts` are now unwrapped if the thrown error is
      `QueryClientError`.

  ```diff
  index 114f430b1..2640c9a55 100644
  --- a/packages/modules/context/src/ContextProvider.ts
  +++ b/packages/modules/context/src/ContextProvider.ts
  @@ -406,7 +407,15 @@ export class ContextProvider implements IContextProvider {
                   /* @ts-ignore */
                   this.#contextParameterFn({ search, type: this.#contextType }),
               )
  -            .pipe(map((x) => x.value));
  +            .pipe(
  +                catchError((err) => {
  +                    if (err.name === 'QueryClientError') {
  +                        throw err.cause;
  +                    }
  +                    throw err;
  +                }),
  +                map((x) => x.value),
  +            );

           return this.#contextFilter ? query$.pipe(map(this.#contextFilter)) : query$;
       }
  ```

### Patch Changes

- Updated dependencies [[`6e6ee6b`](https://github.com/equinor/fusion-framework/commit/6e6ee6b7ce280820111e8b98ac8377efb15808ef)]:
  - @equinor/fusion-framework-module-context@4.1.0

## 6.0.20

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-context@4.0.21
  - @equinor/fusion-framework-react-module@3.0.8

## 6.0.19

### Patch Changes

- Updated dependencies [[`036546f`](https://github.com/equinor/fusion-framework/commit/036546f2e3d9c0d289c7145da84e940673027b5e), [`d0c0c6a`](https://github.com/equinor/fusion-framework/commit/d0c0c6a971a478e3f447663bf50b4e3a7cb1517e)]:
  - @equinor/fusion-observable@8.1.5
  - @equinor/fusion-query@4.0.6
  - @equinor/fusion-framework-module-context@4.0.20

## 6.0.18

### Patch Changes

- Updated dependencies [[`6ffaabf`](https://github.com/equinor/fusion-framework/commit/6ffaabf120704f2f4f4074a0fa0a17faf77fe22a)]:
  - @equinor/fusion-observable@8.1.4
  - @equinor/fusion-query@4.0.5
  - @equinor/fusion-framework-module-context@4.0.19

## 6.0.17

### Patch Changes

- [#1595](https://github.com/equinor/fusion-framework/pull/1595) [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125) Thanks [@Gustav-Eikaas](https://github.com/Gustav-Eikaas)! - support for module resolution NodeNext & Bundler

- Updated dependencies [[`4ab2df5`](https://github.com/equinor/fusion-framework/commit/4ab2df5c83439f7fe3fe0846c005427e1793b576), [`9c24e84`](https://github.com/equinor/fusion-framework/commit/9c24e847d041dea8384c77439e6b237f5bdb3125)]:
  - @equinor/fusion-framework-module-context@4.0.18
  - @equinor/fusion-observable@8.1.3
  - @equinor/fusion-query@4.0.4
  - @equinor/fusion-framework-react-module@3.0.7

## 6.0.16

### Patch Changes

- Updated dependencies [[`446b63ce`](https://github.com/equinor/fusion-framework/commit/446b63ce44b59a3aaab4399c0d877d3a1b560a0e)]:
  - @equinor/fusion-query@4.0.3
  - @equinor/fusion-framework-module-context@4.0.17

## 6.0.15

### Patch Changes

- Updated dependencies [[`7ad31761`](https://github.com/equinor/fusion-framework/commit/7ad3176102f92da108b67ede6fdf29b76149bed9)]:
  - @equinor/fusion-query@4.0.2
  - @equinor/fusion-framework-module-context@4.0.16

## 6.0.14

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

- Updated dependencies [[`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc)]:
  - @equinor/fusion-framework-module-context@4.0.15
  - @equinor/fusion-framework-react-module@3.0.6
  - @equinor/fusion-observable@8.1.2
  - @equinor/fusion-query@4.0.1

## 6.0.13

### Patch Changes

- Updated dependencies [[`ebcabd0e`](https://github.com/equinor/fusion-framework/commit/ebcabd0e6945e1420a0a9a7d82bd9255da1b8578), [`8739a5a6`](https://github.com/equinor/fusion-framework/commit/8739a5a65d8aaa46ce9ef56cce013efeeb006e8a)]:
  - @equinor/fusion-query@4.0.0
  - @equinor/fusion-framework-module-context@4.0.14

## 6.0.12

### Patch Changes

- Updated dependencies [[`6f64d1aa`](https://github.com/equinor/fusion-framework/commit/6f64d1aa5e44af37f0abd76cef36e87761134760), [`758eaaf4`](https://github.com/equinor/fusion-framework/commit/758eaaf436ae28d180e7d91818b41abe0d9624c4)]:
  - @equinor/fusion-observable@8.1.1
  - @equinor/fusion-query@3.0.7
  - @equinor/fusion-framework-module-context@4.0.13
  - @equinor/fusion-framework-react-module@3.0.5

## 6.0.11

### Patch Changes

- Updated dependencies [[`066d843c`](https://github.com/equinor/fusion-framework/commit/066d843c88cb974150f23f4fb9e7d0b066c93594)]:
  - @equinor/fusion-query@3.0.6
  - @equinor/fusion-framework-module-context@4.0.12

## 6.0.10

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1125](https://github.com/equinor/fusion-framework/pull/1125) [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump react and @types/react to react 18.2

  only dev deps updated should not affect any consumers

  see [react changelog](https://github.com/facebook/react/releases) for details

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272)]:
  - @equinor/fusion-framework-react-module@3.0.4
  - @equinor/fusion-observable@8.1.0
  - @equinor/fusion-framework-module-context@4.0.11
  - @equinor/fusion-query@3.0.5

## 6.0.9

### Patch Changes

- [#905](https://github.com/equinor/fusion-framework/pull/905) [`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c) Thanks [@odinr](https://github.com/odinr)! - **🚧 Chore: dedupe packages**
  - align all versions of typescript
  - update types to build
    - a couple of typecasts did not [satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#satisfies-support-in-jsdoc) and was recasted as `unknwon`, marked with `TODO`, should be fixed in future

- Updated dependencies [[`a7858a1c`](https://github.com/equinor/fusion-framework/commit/a7858a1c01542e2dc94370709f122b4b99c3219c)]:
  - @equinor/fusion-framework-module-context@4.0.9
  - @equinor/fusion-framework-react-module@3.0.3

## 6.0.8

### Patch Changes

- [#898](https://github.com/equinor/fusion-framework/pull/898) [`4551142e`](https://github.com/equinor/fusion-framework/commit/4551142ededdb2f1bf74eae552da26d28cd23057) Thanks [@odinr](https://github.com/odinr)! - refactor(module-react-context): expose module and configurator interface from context module

- Updated dependencies [[`4551142e`](https://github.com/equinor/fusion-framework/commit/4551142ededdb2f1bf74eae552da26d28cd23057)]:
  - @equinor/fusion-framework-module-context@4.0.8

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@6.0.6...@equinor/fusion-framework-react-module-context@6.0.7) (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 6.0.6 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [6.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@6.0.4...@equinor/fusion-framework-react-module-context@6.0.5) (2023-05-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [6.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@6.0.3...@equinor/fusion-framework-react-module-context@6.0.4) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [6.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@6.0.2...@equinor/fusion-framework-react-module-context@6.0.3) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 6.0.2 (2023-05-10)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [6.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@6.0.0...@equinor/fusion-framework-react-module-context@6.0.1) (2023-05-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [6.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@5.0.5...@equinor/fusion-framework-react-module-context@6.0.0) (2023-05-05)

### ⚠ BREAKING CHANGES

- **module-context:** `ContextProvider.setCurrentContext` now returns an `Observable`

### Features

- **module-context:** make setting context as an observable ([21e1c6b](https://github.com/equinor/fusion-framework/commit/21e1c6b64f541ec63dd6ea830410c7bb5cbdd84a))

## 5.0.5 (2023-04-24)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 5.0.4 (2023-04-18)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [5.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@5.0.2...@equinor/fusion-framework-react-module-context@5.0.3) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [5.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@5.0.1...@equinor/fusion-framework-react-module-context@5.0.2) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [5.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@5.0.0...@equinor/fusion-framework-react-module-context@5.0.1) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 5.0.0 (2023-04-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.11 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.10 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.9 (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.8 (2023-04-13)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [4.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@4.0.6...@equinor/fusion-framework-react-module-context@4.0.7) (2023-03-28)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.6 (2023-03-27)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.5 (2023-03-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [4.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@4.0.3...@equinor/fusion-framework-react-module-context@4.0.4) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 4.0.3 (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [4.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@4.0.1...@equinor/fusion-framework-react-module-context@4.0.2) (2023-02-22)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [4.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@4.0.0...@equinor/fusion-framework-react-module-context@4.0.1) (2023-02-20)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [4.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@3.0.2...@equinor/fusion-framework-react-module-context@4.0.0) (2023-02-13)

### ⚠ BREAKING CHANGES

- **utils/observable:** `useObservableInputState` and `useObservableSelectorState` now return full state, not only value

### Bug Fixes

- **utils/observable:** rename `next` to `value`from `useObservableState` ([4a08445](https://github.com/equinor/fusion-framework/commit/4a08445645af2488666564c2da716d32aa5e88c0))
- **utils/observable:** when subject in useObservableState reset state ([9c5c041](https://github.com/equinor/fusion-framework/commit/9c5c041d3d8c0b01bd507ea7f672711d9f5cb653))

## [3.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@3.0.1...@equinor/fusion-framework-react-module-context@3.0.2) (2023-02-09)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 3.0.1 (2023-02-02)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 3.0.0 (2023-02-01)

### ⚠ BREAKING CHANGES

- hook has new return type

### Bug Fixes

- references to useObservableState ([614a569](https://github.com/equinor/fusion-framework/commit/614a5691f856765f07f5d71e39708f80dea49a6e))

## 2.0.1 (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [2.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.23...@equinor/fusion-framework-react-module-context@2.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [2.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.23...@equinor/fusion-framework-react-module-context@2.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.23](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.22...@equinor/fusion-framework-react-module-context@1.0.23) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.22 (2023-01-19)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.21](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.20...@equinor/fusion-framework-react-module-context@1.0.21) (2023-01-17)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.20](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.19...@equinor/fusion-framework-react-module-context@1.0.20) (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.19 (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.18](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.17...@equinor/fusion-framework-react-module-context@1.0.18) (2023-01-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.17 (2023-01-12)

### Bug Fixes

- :bug: context undefined on first render ([790850e](https://github.com/equinor/fusion-framework/commit/790850e8c928e4feb8537a07bd8d5d6afb268bb5))

## 1.0.16 (2022-12-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.14...@equinor/fusion-framework-react-module-context@1.0.15) (2022-12-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.14 (2022-12-13)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.12...@equinor/fusion-framework-react-module-context@1.0.13) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.11...@equinor/fusion-framework-react-module-context@1.0.12) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.10...@equinor/fusion-framework-react-module-context@1.0.11) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.9...@equinor/fusion-framework-react-module-context@1.0.10) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.8...@equinor/fusion-framework-react-module-context@1.0.9) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.7...@equinor/fusion-framework-react-module-context@1.0.8) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.6...@equinor/fusion-framework-react-module-context@1.0.7) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.5...@equinor/fusion-framework-react-module-context@1.0.6) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.4...@equinor/fusion-framework-react-module-context@1.0.5) (2022-12-06)

### Bug Fixes

- **react-module-context:** memo client query fn ([ebfae82](https://github.com/equinor/fusion-framework/commit/ebfae82fcdd4879cdefee07dcc7a5612b7ac81cd))

## [1.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.3...@equinor/fusion-framework-react-module-context@1.0.4) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@1.0.2...@equinor/fusion-framework-react-module-context@1.0.3) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.2 (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 1.0.1 (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [1.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.11...@equinor/fusion-framework-react-module-context@1.0.0) (2022-12-02)

### Features

- update exiting debounce hooks ([27e716c](https://github.com/equinor/fusion-framework/commit/27e716ca253206d532e0f02233beb6f29c10de22))

## [1.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.11...@equinor/fusion-framework-react-module-context@1.0.0-alpha.0) (2022-12-02)

### Features

- update exiting debounce hooks ([dd3eb5f](https://github.com/equinor/fusion-framework/commit/dd3eb5ff1a05edd6c25fd1ad65c0b68d50f5799a))

## [0.4.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.10...@equinor/fusion-framework-react-module-context@0.4.11) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.9...@equinor/fusion-framework-react-module-context@0.4.10) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.8...@equinor/fusion-framework-react-module-context@0.4.9) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.7...@equinor/fusion-framework-react-module-context@0.4.8) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.6...@equinor/fusion-framework-react-module-context@0.4.7) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.5...@equinor/fusion-framework-react-module-context@0.4.6) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.4...@equinor/fusion-framework-react-module-context@0.4.5) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.3...@equinor/fusion-framework-react-module-context@0.4.4) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.2...@equinor/fusion-framework-react-module-context@0.4.3) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.1...@equinor/fusion-framework-react-module-context@0.4.2) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.4.0...@equinor/fusion-framework-react-module-context@0.4.1) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.4.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.3.1...@equinor/fusion-framework-react-module-context@0.4.0) (2022-12-01)

### Features

- **query:** separate query from observable ([1408609](https://github.com/equinor/fusion-framework/commit/140860976c3ee9430a30deebcc8b08da857e5772))

## 0.3.1 (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.3.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.2.1...@equinor/fusion-framework-react-module-context@0.3.0) (2022-11-20)

### Features

- **react-module-context:** allow setting context by id ([c2acbf0](https://github.com/equinor/fusion-framework/commit/c2acbf0e1cb3fb8fd54f822ee76ff153851f2da7))
- **react-module-context:** create hook for query context ([67826a5](https://github.com/equinor/fusion-framework/commit/67826a572d43bb36dd58869acf880f87959429d8))

### Bug Fixes

- **react-module-context:** expose enable context ([59248a5](https://github.com/equinor/fusion-framework/commit/59248a52b1406ed2331b336c02a28a482e2d419f))

## 0.2.1 (2022-11-18)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.2.0 (2022-11-17)

### Features

- update typing of useModule hook ([958dd04](https://github.com/equinor/fusion-framework/commit/958dd0401667e9ebb1a51bced128ae43369cd6c4))

## [0.1.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.1.8...@equinor/fusion-framework-react-module-context@0.1.9) (2022-11-16)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.8 (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.1.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.1.6...@equinor/fusion-framework-react-module-context@0.1.7) (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.6 (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.5 (2022-11-11)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.4 (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.1.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.1.2...@equinor/fusion-framework-react-module-context@0.1.3) (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.2 (2022-11-03)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## [0.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-react-module-context@0.1.0...@equinor/fusion-framework-react-module-context@0.1.1) (2022-11-02)

**Note:** Version bump only for package @equinor/fusion-framework-react-module-context

## 0.1.0 (2022-11-02)

### Features

- **react-module-context:** create react tooling context module ([0864830](https://github.com/equinor/fusion-framework/commit/086483008671d898b4ac901d8729bf700786ee6a))
