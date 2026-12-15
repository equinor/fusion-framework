# Change Log

## 5.0.16-next.1

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-observable@9.3.1-next.0
  - @equinor/fusion-framework-module-navigation@8.0.2-next.0
  - @equinor/fusion-framework-react-module-context@7.0.9-next.0

## 5.0.16-next.0

### Patch Changes

- Updated dependencies [29a3609]
- Updated dependencies [b1b2c06]
  - @equinor/fusion-framework-cli@15.9.0-next.0
  - @equinor/fusion-framework-react-app@14.5.0-next.0

## 5.0.15

### Patch Changes

- Updated dependencies [e5180fc]
  - @equinor/fusion-framework-module-navigation@8.0.0

## 5.0.15-next.0

### Patch Changes

- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework-cli@15.7.3-next.0
  - @equinor/fusion-framework-react-app@14.3.9-next.0
  - @equinor/fusion-observable@9.2.6-next.0

## 5.0.14

### Patch Changes

- b5a3976: Internal: bump `concurrently` from `10.0.6` to `10.0.7` for cookbook app and mock-server startup.

## 5.0.14-next.0

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework-module-navigation@8.0.0-next.0
  - @equinor/fusion-framework-react-app@14.3.8-next.0
  - @equinor/fusion-framework-cli@15.7.2-next.0
  - @equinor/fusion-framework-react-module-context@7.0.7-next.0

## 5.0.13

### Patch Changes

- ea519ce: Add an integration regression test showing that a child app resolves a same-ID parent context to its configured context type.

## 5.0.12

### Patch Changes

- 84f07b7: Internal: use explicit IPv4 loopback addresses for Playwright application listeners, readiness checks, API proxies, and mock clients so Windows tests do not depend on ambiguous `localhost` address-family resolution.
- 84f07b7: Internal: replace ineffective hook-dependency lint suppressions with intent comments, preserving the existing query and initial log-fetch behavior.

## 5.0.11

### Patch Changes

- 5479006: Internal: wait up to 20 seconds for mounted cookbook UI before Playwright feature assertions, cap each test at 45 seconds, probe the served SPA bootstrap module, and retain failure traces, screenshots, and HTML reports. No retries are added.
- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- 1aeab73: Internal: upgrade the test toolchain to Vitest 5 through the shared `vitest` pnpm catalog, keeping `vitest`, `@vitest/browser-playwright`, and `vitest-browser-react` aligned for browser-mode tests. Browser tests now use Vitest 5's explicit partial-text assertions and locator matching where needed.

## 5.0.10

### Patch Changes

- f0e9cc0: Internal: use the workspace Playwright catalog so all packages resolve a single compatible version.

## 5.0.9

### Patch Changes

- 9859239: Internal: bump `@faker-js/faker` from `10.5.0` to `10.6.0`.

## 5.0.8

### Patch Changes

- f663b46: Internal: add Vitest coverage for the `App` component, rendering it through the cookbook's real `configure` via the plugin's `render` fixture; no runtime changes. Coverage includes the seeded initial context on startup, the related-context items resolved for it (excluding the current item itself), switching to a different context via the app's own context module ref (the fixture's `app`), and the related-context section updating along with it.
- f663b46: Add deterministic Context API mocks, a `dev:mock` command, and Playwright browser coverage for
  current and related contexts, including a visual regression baseline. Expand the Vitest suite with
  empty-state and `useRelatedContext` hook coverage.
- f663b46: Internal: update the test suite for `@equinor/fusion-framework-vitest-plugin-react-app`'s `configure`→`configureApp` and `env`→`appEnv` fixture renames; no behavior changes.
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-framework-cli@15.3.0
  - @equinor/fusion-framework-react-app@14.1.0

## 5.0.7

### Patch Changes

- @equinor/fusion-framework-react-app@14.0.0

## 5.0.6

### Patch Changes

- Updated dependencies [b92698d]
  - @equinor/fusion-framework-react-app@13.0.0

## 5.0.5

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` warnings in `App.tsx` and `useRelatedContext.ts`. No behavior change.

## 5.0.4

### Patch Changes

- 2680570: Internal: bump `odata-query` from `8.0.7` to `8.1.0`.

## 5.0.3

### Patch Changes

- Updated dependencies [658af0e]
  - @equinor/fusion-observable@9.1.0
  - @equinor/fusion-framework-react-app@12.0.0

## 5.0.2

### Patch Changes

- Updated dependencies [e4969db]
  - @equinor/fusion-framework-react-app@11.0.0

## 5.0.1

### Patch Changes

- Updated dependencies [8d7b8a1]
- Updated dependencies [4711dbc]
  - @equinor/fusion-framework-cli@15.0.0

## 5.0.0

### Major Changes

- abffa53: Upgrade cookbooks for React 19 and React Router v7 compatibility.

  All cookbooks updated to use React 19 peer dependencies and aligned with the latest Fusion Framework packages.

### Patch Changes

- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [ae92f13]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [aaa3f74]
- Updated dependencies [c123c39]
- Updated dependencies [3de232c]
- Updated dependencies [32bcf83]
  - @equinor/fusion-framework-cli@14.0.0
  - @equinor/fusion-framework-module-navigation@7.0.0
  - @equinor/fusion-framework-react-app@10.0.0
  - @equinor/fusion-framework-react-module-context@7.0.0
  - @equinor/fusion-observable@9.0.0

## 4.1.84

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`0a3a23c`](https://github.com/equinor/fusion-framework/commit/0a3a23c230778d64c23fa3008d59d80908d44f45), [`5cc81f5`](https://github.com/equinor/fusion-framework/commit/5cc81f58ad159f9308b1fe028f04629c407dac37), [`9d4d520`](https://github.com/equinor/fusion-framework/commit/9d4d520e9d3c3a3c4ef68a96952fbbc6f6d34720), [`40328c3`](https://github.com/equinor/fusion-framework/commit/40328c3a1489ad29c7bbc03fa283e1daa9a9ee2e), [`0dc5e05`](https://github.com/equinor/fusion-framework/commit/0dc5e058d4adb28ee72a1aac6dbdbc4da84741e9), [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581)]:
  - @equinor/fusion-framework-cli@13.3.16
  - @equinor/fusion-framework-module-navigation@6.0.1
  - @equinor/fusion-framework-react-app@9.0.8
  - @equinor/fusion-framework-react-module-context@6.2.34
  - @equinor/fusion-observable@8.5.8

## 4.1.83

### Patch Changes

- Updated dependencies [[`8719068`](https://github.com/equinor/fusion-framework/commit/8719068b723975db90a1b4bee59808734eb87e20), [`8719068`](https://github.com/equinor/fusion-framework/commit/8719068b723975db90a1b4bee59808734eb87e20)]:
  - @equinor/fusion-framework-cli@13.3.0
  - @equinor/fusion-framework-react-app@9.0.0

## 4.1.82

### Patch Changes

- Updated dependencies [[`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633)]:
  - @equinor/fusion-framework-cli@13.0.0

## 4.1.81

### Patch Changes

- [#3714](https://github.com/equinor/fusion-framework/pull/3714) [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8) Thanks [@odinr](https://github.com/odinr)! - Improved all cookbook README documentation for better developer experience.

  All cookbook README files now feature:
  - Code examples matching actual implementations
  - Inline comments explaining patterns and concepts
  - Developer-friendly language for those new to Fusion Framework
  - Focus on what each cookbook demonstrates rather than generic setup
  - Proper TSDoc comments in code blocks
  - Removed installation sections in favor of teaching patterns

  This improves the learning experience for developers exploring framework features through the 18 available cookbooks.

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-cli@12.3.10
  - @equinor/fusion-framework-react-app@8.0.0

## 4.1.80

### Patch Changes

- Updated dependencies [[`6426d40`](https://github.com/equinor/fusion-framework/commit/6426d4051d153a01f2bc37ba7e7f4d0e85a82753), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295)]:
  - @equinor/fusion-framework-cli@12.0.0
  - @equinor/fusion-framework-react-app@7.0.0

## 4.1.79

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-react-app@6.2.6
  - @equinor/fusion-framework-cli@11.0.0
  - @equinor/fusion-framework-module-navigation@6.0.0
  - @equinor/fusion-framework-react-module-context@6.2.32

## 4.1.78

### Patch Changes

- Updated dependencies [[`7ef5afc`](https://github.com/equinor/fusion-framework/commit/7ef5afc96a8c2cebecedc85703be820d84e3885a), [`7ef5afc`](https://github.com/equinor/fusion-framework/commit/7ef5afc96a8c2cebecedc85703be820d84e3885a)]:
  - @equinor/fusion-framework-cli@10.7.6
  - @equinor/fusion-framework-react-app@6.2.5

## 4.1.77

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.5
  - @equinor/fusion-framework-react-app@6.2.5

## 4.1.76

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.5
  - @equinor/fusion-framework-react-app@6.2.4

## 4.1.75

### Patch Changes

- Updated dependencies [[`31e4477`](https://github.com/equinor/fusion-framework/commit/31e447749cffc6d05e9dc3aef8ec49bd29751714)]:
  - @equinor/fusion-framework-cli@10.7.5

## 4.1.74

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.2.3

## 4.1.73

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.2.2

## 4.1.72

### Patch Changes

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-module-navigation@5.0.3
  - @equinor/fusion-framework-react-app@6.2.1
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-module-context@6.2.31

## 4.1.71

### Patch Changes

- Updated dependencies [[`bfa2317`](https://github.com/equinor/fusion-framework/commit/bfa2317c1d23bd606fdbc2e9857b0be69b08e720)]:
  - @equinor/fusion-framework-react-app@6.2.0

## 4.1.70

### Patch Changes

- Updated dependencies [[`0d22e3c`](https://github.com/equinor/fusion-framework/commit/0d22e3c486ab11c40f14fb1f11f0b718e7bf1593)]:
  - @equinor/fusion-observable@8.5.1
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.1.7
  - @equinor/fusion-framework-react-module-context@6.2.30

## 4.1.69

### Patch Changes

- Updated dependencies [[`d247ec7`](https://github.com/equinor/fusion-framework/commit/d247ec7482a4d5231657875f6c6733ce37df07c9), [`89f80e4`](https://github.com/equinor/fusion-framework/commit/89f80e41dac04e71518c7314cada86ecc835708d)]:
  - @equinor/fusion-observable@8.5.0
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.1.6
  - @equinor/fusion-framework-react-module-context@6.2.29

## 4.1.68

### Patch Changes

- Updated dependencies [[`231e24e`](https://github.com/equinor/fusion-framework/commit/231e24eef9ca33db2fbde2fdd1c918eeb620c8c4)]:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-module-context@6.2.28
  - @equinor/fusion-framework-react-app@6.1.5

## 4.1.67

### Patch Changes

- Updated dependencies [[`35cbd12`](https://github.com/equinor/fusion-framework/commit/35cbd12b3ca6d42b0b8b6f8a40dd500fcd1e3672)]:
  - @equinor/fusion-framework-react-app@6.1.4

## 4.1.66

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module-navigation@5.0.2
  - @equinor/fusion-observable@8.4.9
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-app@6.1.3
  - @equinor/fusion-framework-react-module-context@6.2.27

## 4.1.65

### Patch Changes

- Updated dependencies [[`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module-navigation@5.0.1
  - @equinor/fusion-observable@8.4.8
  - @equinor/fusion-framework-react-app@6.1.2
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-module-context@6.2.26

## 4.1.64

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-module-navigation@5.0.0
  - @equinor/fusion-framework-react-app@6.1.1
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-module-context@6.2.25

## 4.1.63

### Patch Changes

- Updated dependencies [[`a297265`](https://github.com/equinor/fusion-framework/commit/a29726554526a4feb6e41c6a9d9db5a4f2b01d3d)]:
  - @equinor/fusion-framework-react-app@6.1.0

## 4.1.62

### Patch Changes

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-module-navigation@4.0.10
  - @equinor/fusion-observable@8.4.7
  - @equinor/fusion-framework-react-app@6.0.10
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-module-context@6.2.24

## 4.1.61

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-module-context@6.2.23
  - @equinor/fusion-framework-react-app@6.0.9

## 4.1.60

### Patch Changes

- Updated dependencies [[`cf67e87`](https://github.com/equinor/fusion-framework/commit/cf67e87c0bf83230fa77ff7a66254cd615675c34)]:
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-app@6.0.8
  - @equinor/fusion-framework-react-module-context@6.2.22

## 4.1.59

### Patch Changes

- Updated dependencies [[`79f1205`](https://github.com/equinor/fusion-framework/commit/79f120535caf65e5f2a97dbca666165b55e53320)]:
  - @equinor/fusion-framework-cli@10.7.2

## 4.1.58

### Patch Changes

- Updated dependencies [[`aac72ce`](https://github.com/equinor/fusion-framework/commit/aac72ce780588c72eb517d3e8c4860f002cc570d), [`6f104e2`](https://github.com/equinor/fusion-framework/commit/6f104e2ed191e77c6127376e035bbf7af80f166b)]:
  - @equinor/fusion-framework-cli@10.7.1
  - @equinor/fusion-framework-react-app@6.0.7

## 4.1.57

### Patch Changes

- Updated dependencies [[`5da6b2d`](https://github.com/equinor/fusion-framework/commit/5da6b2d4cb7fb93ff3784753a0052d3362ab828d)]:
  - @equinor/fusion-framework-cli@10.7.0
  - @equinor/fusion-framework-react-app@6.0.6
  - @equinor/fusion-framework-react-module-context@6.2.21

## 4.1.56

### Patch Changes

- Updated dependencies [[`4b3a72b`](https://github.com/equinor/fusion-framework/commit/4b3a72b57d1069ea4e3fc72d852cbef03bf00d60), [`8362ea2`](https://github.com/equinor/fusion-framework/commit/8362ea223dd9909cb523f0353c80d52aab573a5f)]:
  - @equinor/fusion-framework-cli@10.6.1
  - @equinor/fusion-framework-react-app@6.0.5

## 4.1.55

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.6.0
  - @equinor/fusion-framework-react-app@6.0.4

## 4.1.54

### Patch Changes

- [#2885](https://github.com/equinor/fusion-framework/pull/2885) [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update he `Typescript` version `^5.7.3` to `^5.8.2`

- Updated dependencies [[`4ab33e9`](https://github.com/equinor/fusion-framework/commit/4ab33e91d827d4ff28947eab6c856e9e49866a6f), [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`d20db24`](https://github.com/equinor/fusion-framework/commit/d20db24c73690e90a5860fe5160909c77efa41cb), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`e695290`](https://github.com/equinor/fusion-framework/commit/e69529086e90b1d0d8aaf6d4b1de0e1167ce9424), [`1ad39f5`](https://github.com/equinor/fusion-framework/commit/1ad39f509a33627f2ad877a4125386a80ab8f510)]:
  - @equinor/fusion-framework-cli@10.6.0
  - @equinor/fusion-framework-react-module-context@6.2.20
  - @equinor/fusion-framework-module-navigation@4.0.9
  - @equinor/fusion-observable@8.4.6
  - @equinor/fusion-framework-react-app@6.0.3

## 4.1.53

### Patch Changes

- Updated dependencies [[`a1deeb0`](https://github.com/equinor/fusion-framework/commit/a1deeb07fd60c61eecd61ef038544ecb7c274271)]:
  - @equinor/fusion-framework-cli@10.5.5

## 4.1.52

### Patch Changes

- Updated dependencies [[`b547618`](https://github.com/equinor/fusion-framework/commit/b547618f2dfbebc350f4285c36ab481f591c0c5c)]:
  - @equinor/fusion-framework-cli@10.5.4

## 4.1.51

### Patch Changes

- Updated dependencies [[`012e69c`](https://github.com/equinor/fusion-framework/commit/012e69cacf0601c00de550545fa8cd93538f12c8), [`5bc278a`](https://github.com/equinor/fusion-framework/commit/5bc278a456d5b4b258f82a83a54558df45124427)]:
  - @equinor/fusion-framework-cli@10.5.3
  - @equinor/fusion-framework-react-module-context@6.2.19
  - @equinor/fusion-framework-react-app@6.0.2

## 4.1.50

### Patch Changes

- [#2855](https://github.com/equinor/fusion-framework/pull/2855) [`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1) Thanks [@odinr](https://github.com/odinr)! - fixed `useExhaustiveDependencies`

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`68b180c`](https://github.com/equinor/fusion-framework/commit/68b180c687ad1939d4f3df185c634f5046a55f63), [`c1c9dfa`](https://github.com/equinor/fusion-framework/commit/c1c9dfa5bf0323ab4e146c45c475fa4f6af61088), [`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d), [`6961024`](https://github.com/equinor/fusion-framework/commit/6961024f4ea330ac5d742037623834ee95b05b2b)]:
  - @equinor/fusion-framework-cli@10.5.2
  - @equinor/fusion-framework-module-navigation@4.0.8
  - @equinor/fusion-observable@8.4.5
  - @equinor/fusion-framework-react-app@6.0.1
  - @equinor/fusion-framework-react-module-context@6.2.18

## 4.1.49

### Patch Changes

- Updated dependencies [[`4e2b961`](https://github.com/equinor/fusion-framework/commit/4e2b961ac6ace80b95f2795b3f3b839c763cbb28), [`59348f0`](https://github.com/equinor/fusion-framework/commit/59348f02f7ced10782691f69bae32274b88a4b53)]:
  - @equinor/fusion-framework-cli@10.5.1

## 4.1.48

### Patch Changes

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-react-app@6.0.0
  - @equinor/fusion-framework-cli@10.5.0

## 4.1.47

### Patch Changes

- Updated dependencies [[`c2ffb02`](https://github.com/equinor/fusion-framework/commit/c2ffb026edacd3dc9eed570dc83aa71c3e58adea)]:
  - @equinor/fusion-framework-cli@10.4.2
  - @equinor/fusion-framework-react-app@5.5.4

## 4.1.46

### Patch Changes

- Updated dependencies [[`7f4a381`](https://github.com/equinor/fusion-framework/commit/7f4a381ee3594a8cc1c77f0c13c1ba70223d8bf1), [`0f87836`](https://github.com/equinor/fusion-framework/commit/0f878368780f57df07dc766bc0afb945ca1346ce), [`25dfe68`](https://github.com/equinor/fusion-framework/commit/25dfe68275c4da267cda9a0699dc123e5febc708)]:
  - @equinor/fusion-observable@8.4.4
  - @equinor/fusion-framework-cli@10.4.1
  - @equinor/fusion-framework-react-app@5.5.4
  - @equinor/fusion-framework-react-module-context@6.2.17

## 4.1.45

### Patch Changes

- Updated dependencies [[`22219ab`](https://github.com/equinor/fusion-framework/commit/22219ab3c07b5578c48a012632fe16d9a823a3bf)]:
  - @equinor/fusion-framework-react-app@5.5.3

## 4.1.44

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework-react-app@5.5.2

## 4.1.43

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework-react-app@5.5.1

## 4.1.42

### Patch Changes

- Updated dependencies [[`81a8e9b`](https://github.com/equinor/fusion-framework/commit/81a8e9b2201be89801eddfc8f84f989c3cab26cc), [`a567179`](https://github.com/equinor/fusion-framework/commit/a567179009e1e2f710acb3bf707be0b1f3d7d02b), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`a466c37`](https://github.com/equinor/fusion-framework/commit/a466c371a47d47b6d7a037dd5343bb71972dfc70), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`7897219`](https://github.com/equinor/fusion-framework/commit/789721988959ea21a4ebe769128d5a92de90a678), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb)]:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework-react-app@5.5.0

## 4.1.41

### Patch Changes

- Updated dependencies [[`9ccfe80`](https://github.com/equinor/fusion-framework/commit/9ccfe8024de221ce5b26beec6ab230dfa635f759), [`e36756d`](https://github.com/equinor/fusion-framework/commit/e36756dfff11ca06957a9132df6a89ba47eba338), [`04f0597`](https://github.com/equinor/fusion-framework/commit/04f059702b665c8ec079daba9ba8b8b21eadf9a2), [`4e1e47d`](https://github.com/equinor/fusion-framework/commit/4e1e47d3250027b757ad647534cffcb35add1011), [`9c2b6c5`](https://github.com/equinor/fusion-framework/commit/9c2b6c5f97203aa793dc76a8fcd8c3ec3c7eb810), [`809bee0`](https://github.com/equinor/fusion-framework/commit/809bee089d5d84799a3834294ca02937eaa46a0e)]:
  - @equinor/fusion-framework-cli@10.3.6
  - @equinor/fusion-framework-react-module-context@6.2.16
  - @equinor/fusion-framework-react-app@5.4.2

## 4.1.40

### Patch Changes

- Updated dependencies [[`f60748b`](https://github.com/equinor/fusion-framework/commit/f60748b4f3980f00fa3aed131fef97513f1424c6)]:
  - @equinor/fusion-framework-cli@10.3.5

## 4.1.39

### Patch Changes

- Updated dependencies [[`dfb69b5`](https://github.com/equinor/fusion-framework/commit/dfb69b5d710503cbcec35be70e6e50dd0b9a34f7)]:
  - @equinor/fusion-framework-cli@10.3.4

## 4.1.38

### Patch Changes

- Updated dependencies [[`270f2ba`](https://github.com/equinor/fusion-framework/commit/270f2ba5c7447fff79e3a54130c10614aa35fea7)]:
  - @equinor/fusion-framework-cli@10.3.3
  - @equinor/fusion-framework-react-app@5.4.1

## 4.1.37

### Patch Changes

- Updated dependencies [[`98dfe48`](https://github.com/equinor/fusion-framework/commit/98dfe48602531c9b364ea7efe355392567c26f7c)]:
  - @equinor/fusion-framework-cli@10.3.2

## 4.1.36

### Patch Changes

- Updated dependencies [[`b136b45`](https://github.com/equinor/fusion-framework/commit/b136b4565da1af09c8447956716f3d9f0ea91698)]:
  - @equinor/fusion-framework-cli@10.3.1

## 4.1.35

### Patch Changes

- Updated dependencies [[`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982), [`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982)]:
  - @equinor/fusion-framework-cli@10.3.0
  - @equinor/fusion-framework-react-app@5.4.0

## 4.1.34

### Patch Changes

- Updated dependencies [[`1f9da67`](https://github.com/equinor/fusion-framework/commit/1f9da67df85f466763788039c9f0df67164eb391)]:
  - @equinor/fusion-framework-cli@10.2.5

## 4.1.33

### Patch Changes

- Updated dependencies [[`00fb17d`](https://github.com/equinor/fusion-framework/commit/00fb17d9e753462a7acf6a34281a50194b94db20)]:
  - @equinor/fusion-framework-cli@10.2.4

## 4.1.32

### Patch Changes

- Updated dependencies [[`445760c`](https://github.com/equinor/fusion-framework/commit/445760ce73e1d76303c83c367a394adfb5b7a479)]:
  - @equinor/fusion-framework-cli@10.2.3

## 4.1.31

### Patch Changes

- Updated dependencies [[`30767a2`](https://github.com/equinor/fusion-framework/commit/30767a2f72b54c2a3ea98ce08186017e34ae16bd), [`8dfb437`](https://github.com/equinor/fusion-framework/commit/8dfb4370d1c961a1f24af93344034facaef87646)]:
  - @equinor/fusion-observable@8.4.3
  - @equinor/fusion-framework-cli@10.2.2
  - @equinor/fusion-framework-react-app@5.3.1
  - @equinor/fusion-framework-react-module-context@6.2.15

## 4.1.30

### Patch Changes

- Updated dependencies [[`71f2de5`](https://github.com/equinor/fusion-framework/commit/71f2de516bbbb270e8c110197fb7c90288075b05)]:
  - @equinor/fusion-framework-cli@10.2.1

## 4.1.29

### Patch Changes

- Updated dependencies [[`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641), [`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641)]:
  - @equinor/fusion-framework-react-app@5.3.0
  - @equinor/fusion-framework-cli@10.2.0

## 4.1.28

### Patch Changes

- Updated dependencies [[`71d57c2`](https://github.com/equinor/fusion-framework/commit/71d57c2955861e86f8026068fb7cd4fe39b195f6)]:
  - @equinor/fusion-framework-cli@10.1.0

## 4.1.27

### Patch Changes

- Updated dependencies [[`21db01b`](https://github.com/equinor/fusion-framework/commit/21db01bbe5113b07aaa715d554378561e1a5223d), [`29565b8`](https://github.com/equinor/fusion-framework/commit/29565b80d1fd2287a91009e3315da852665886ec), [`4570ffb`](https://github.com/equinor/fusion-framework/commit/4570ffb0f3bf1561bdd679c9280de83dda0d9bf8), [`1a59364`](https://github.com/equinor/fusion-framework/commit/1a59364477520859a00152e182cdbc4f8f271a27)]:
  - @equinor/fusion-observable@8.4.2
  - @equinor/fusion-framework-cli@10.0.4
  - @equinor/fusion-framework-react-app@5.2.12
  - @equinor/fusion-framework-react-module-context@6.2.14

## 4.1.26

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.0.3
  - @equinor/fusion-framework-react-app@5.2.11

## 4.1.25

### Patch Changes

- Updated dependencies [[`e188193`](https://github.com/equinor/fusion-framework/commit/e188193a09802cfb74bd8aeaa8713b75b10a0638)]:
  - @equinor/fusion-framework-cli@10.0.3

## 4.1.24

### Patch Changes

- Updated dependencies [[`65f03fa`](https://github.com/equinor/fusion-framework/commit/65f03fa01b71d387874dbe8ae21163c7c1c3d4b8)]:
  - @equinor/fusion-framework-cli@10.0.2

## 4.1.23

### Patch Changes

- Updated dependencies [[`e78861a`](https://github.com/equinor/fusion-framework/commit/e78861a17cb0174ad96cd05e1b873e5fee42660f)]:
  - @equinor/fusion-framework-cli@10.0.1

## 4.1.22

### Patch Changes

- [#2494](https://github.com/equinor/fusion-framework/pull/2494) [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251) Thanks [@odinr](https://github.com/odinr)! - Cleaned up app config

  Removed `app.config.*` from the cookbook apps to prevent confusion when using the cookbook apps as a template for new apps.

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-cli@10.0.0
  - @equinor/fusion-framework-react-app@5.2.10

## 4.1.21

### Patch Changes

- Updated dependencies [[`4839295`](https://github.com/equinor/fusion-framework/commit/4839295263f07704bc43930351ce34dfb27a4c81)]:
  - @equinor/fusion-framework-cli@9.13.1
  - @equinor/fusion-framework-react-app@5.2.9

## 4.1.20

### Patch Changes

- Updated dependencies [[`eb11a19`](https://github.com/equinor/fusion-framework/commit/eb11a1952cfa5a1ec8ca40d8f53303ff7c675cbe), [`15152e4`](https://github.com/equinor/fusion-framework/commit/15152e413c054a5f57af93211a470c98c7696caa), [`202cf10`](https://github.com/equinor/fusion-framework/commit/202cf10ae434d6432c8b57c2867b182223c19212)]:
  - @equinor/fusion-framework-cli@9.13.0
  - @equinor/fusion-framework-module-navigation@4.0.7
  - @equinor/fusion-framework-react-app@5.2.8
  - @equinor/fusion-framework-react-module-context@6.2.13

## 4.1.19

### Patch Changes

- Updated dependencies [[`53ff9cc`](https://github.com/equinor/fusion-framework/commit/53ff9ccdbac95ae8d279aed49f173708bbe9adbe), [`80cc4e9`](https://github.com/equinor/fusion-framework/commit/80cc4e95a8f2dd8e8aae9752412faefdb457e9e2), [`f7c143d`](https://github.com/equinor/fusion-framework/commit/f7c143d44a88cc25c377d3ce8c3d1744114b891d)]:
  - @equinor/fusion-framework-cli@9.12.14
  - @equinor/fusion-framework-module-navigation@4.0.6
  - @equinor/fusion-observable@8.4.1
  - @equinor/fusion-framework-react-app@5.2.7
  - @equinor/fusion-framework-react-module-context@6.2.12

## 4.1.18

### Patch Changes

- Updated dependencies [[`67ea61d`](https://github.com/equinor/fusion-framework/commit/67ea61dad8f50e8b8b977008b26374c2f982eb4d)]:
  - @equinor/fusion-framework-cli@9.12.13
  - @equinor/fusion-framework-module-navigation@4.0.5
  - @equinor/fusion-framework-react-app@5.2.6
  - @equinor/fusion-framework-react-module-context@6.2.11

## 4.1.17

### Patch Changes

- Updated dependencies [[`0dd8160`](https://github.com/equinor/fusion-framework/commit/0dd8160b7b840e04ec6a92ed2bf8d00494752a00), [`bbde502`](https://github.com/equinor/fusion-framework/commit/bbde502e638f459379f63968febbc97ebe282b76), [`1a215c4`](https://github.com/equinor/fusion-framework/commit/1a215c45c97d2dfdc8127dc752ec21951bb048be), [`a3543e3`](https://github.com/equinor/fusion-framework/commit/a3543e31353c9eac25140842643cb8e27e9b187e), [`79fa856`](https://github.com/equinor/fusion-framework/commit/79fa8566d27dcc4d38da3a6b3fef1b78223f7458), [`decb9e9`](https://github.com/equinor/fusion-framework/commit/decb9e9e3d1bb1b0577b729a1e7ae812afdd83cb), [`2025368`](https://github.com/equinor/fusion-framework/commit/202536855f736fb58f09442da5ca473325c1141c), [`e092f75`](https://github.com/equinor/fusion-framework/commit/e092f7599f1f2e0e0676a9f10565299272813594), [`db92a9d`](https://github.com/equinor/fusion-framework/commit/db92a9d2132f74e2a72287640e6fdfbe3afa2824), [`6f93346`](https://github.com/equinor/fusion-framework/commit/6f9334672c6dd77237d52508bef8893303f33ca7), [`797095a`](https://github.com/equinor/fusion-framework/commit/797095ab3b51a675159be5541381ca06637a1b71), [`960ca34`](https://github.com/equinor/fusion-framework/commit/960ca34cae26f386e28c16bac00e7932f4f9199a), [`1c7ac1b`](https://github.com/equinor/fusion-framework/commit/1c7ac1b42213f33a668e79d750e0b12b227a7052), [`aae93b9`](https://github.com/equinor/fusion-framework/commit/aae93b95120f1285545ea1b8344817c31e134ff5)]:
  - @equinor/fusion-framework-cli@9.12.12
  - @equinor/fusion-observable@8.4.0
  - @equinor/fusion-framework-module-navigation@4.0.4
  - @equinor/fusion-framework-react-app@5.2.5
  - @equinor/fusion-framework-react-module-context@6.2.10

## 4.1.16

### Patch Changes

- Updated dependencies [[`60afeaa`](https://github.com/equinor/fusion-framework/commit/60afeaab11ad2a76469807142098464bd5442e68), [`9435ee4`](https://github.com/equinor/fusion-framework/commit/9435ee4ddebade18436c5c6bd57ee86b6baf0b24)]:
  - @equinor/fusion-framework-cli@9.12.11
  - @equinor/fusion-framework-react-app@5.2.4

## 4.1.15

### Patch Changes

- [#2333](https://github.com/equinor/fusion-framework/pull/2333) [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1) Thanks [@odinr](https://github.com/odinr)! - Updated `TypeScript` to 5.5.3

- Updated dependencies [[`33d394f`](https://github.com/equinor/fusion-framework/commit/33d394f9718340f579e3f427bc68b59df5030d15), [`b4dd215`](https://github.com/equinor/fusion-framework/commit/b4dd2150b5f3202e4bae9773afd55993043b4a5e), [`86d55b8`](https://github.com/equinor/fusion-framework/commit/86d55b8d27a572f3f62170b1e72aceda54f955e1), [`29ff796`](https://github.com/equinor/fusion-framework/commit/29ff796ebb3a643c604e4153b6798bde5992363c), [`1dd85f3`](https://github.com/equinor/fusion-framework/commit/1dd85f3a408a73df556d1812a5f280945cc100ee), [`4c4471a`](https://github.com/equinor/fusion-framework/commit/4c4471a61d083c6b00d25ebf82952632ff50e200)]:
  - @equinor/fusion-framework-cli@9.12.10
  - @equinor/fusion-framework-react-module-context@6.2.9
  - @equinor/fusion-framework-module-navigation@4.0.3
  - @equinor/fusion-observable@8.3.3
  - @equinor/fusion-framework-react-app@5.2.3

## 4.1.14

### Patch Changes

- Updated dependencies [[`97e41a5`](https://github.com/equinor/fusion-framework/commit/97e41a55d05644b6684c6cb165b65b115bd416eb), [`b739416`](https://github.com/equinor/fusion-framework/commit/b7394165a573e545152cfcedc2ddae186ec94112)]:
  - @equinor/fusion-observable@8.3.2
  - @equinor/fusion-framework-cli@9.12.9
  - @equinor/fusion-framework-react-app@5.2.2
  - @equinor/fusion-framework-react-module-context@6.2.8

## 4.1.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@9.12.8
  - @equinor/fusion-framework-react-app@5.2.1

## 4.1.12

### Patch Changes

- Updated dependencies [[`ba2379b`](https://github.com/equinor/fusion-framework/commit/ba2379b177f23ccc023894e36e50d7fc56c929c8), [`4e64552`](https://github.com/equinor/fusion-framework/commit/4e64552a3c1b0324e1deda93779eab16dbebbed3), [`72f48ec`](https://github.com/equinor/fusion-framework/commit/72f48eccc7262f6c419c60cc32f0dc829601ceab)]:
  - @equinor/fusion-framework-react-app@5.2.0
  - @equinor/fusion-framework-cli@9.12.7
  - @equinor/fusion-observable@8.3.1
  - @equinor/fusion-framework-react-module-context@6.2.7

## 4.1.11

### Patch Changes

- Updated dependencies [[`060a1aa`](https://github.com/equinor/fusion-framework/commit/060a1aa7f4f2ce6b1ddef527a219bf267e488500)]:
  - @equinor/fusion-framework-react-app@5.1.0
  - @equinor/fusion-framework-module-navigation@4.0.2
  - @equinor/fusion-framework-cli@9.12.6
  - @equinor/fusion-framework-react-module-context@6.2.6

## 4.1.10

### Patch Changes

- Updated dependencies [[`3cd63d5`](https://github.com/equinor/fusion-framework/commit/3cd63d58e4e3ffd15bccdebaa94b391e3e3d12f0)]:
  - @equinor/fusion-framework-cli@9.12.5
  - @equinor/fusion-framework-react-module-context@6.2.5
  - @equinor/fusion-framework-react-app@5.0.11

## 4.1.9

### Patch Changes

- Updated dependencies [[`491c2e0`](https://github.com/equinor/fusion-framework/commit/491c2e05a2383dc7aa310f11ba6f7325a69e7197)]:
  - @equinor/fusion-framework-cli@9.12.4
  - @equinor/fusion-framework-react-module-context@6.2.4
  - @equinor/fusion-framework-react-app@5.0.10

## 4.1.8

### Patch Changes

- Updated dependencies [[`5093391`](https://github.com/equinor/fusion-framework/commit/5093391eabda84873041ee89632f26770734b03c), [`0f95a74`](https://github.com/equinor/fusion-framework/commit/0f95a74b78cb5e86bc14c4a0f1f1715415746ef5), [`975f65c`](https://github.com/equinor/fusion-framework/commit/975f65cdae9882279f18e1f9f8d243df03218650), [`cf4a17a`](https://github.com/equinor/fusion-framework/commit/cf4a17a07540b05b0d44de7e188aaaa8f9fef8f8)]:
  - @equinor/fusion-framework-cli@9.12.3
  - @equinor/fusion-framework-module-navigation@4.0.1
  - @equinor/fusion-framework-react-app@5.0.9
  - @equinor/fusion-framework-react-module-context@6.2.3

## 4.1.7

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@9.12.2
  - @equinor/fusion-framework-react-app@5.0.8

## 4.1.6

### Patch Changes

- Updated dependencies [[`572a199`](https://github.com/equinor/fusion-framework/commit/572a199b8b3070af16d76238aa30d7aaf36a115a), [`303c962`](https://github.com/equinor/fusion-framework/commit/303c96234e381ddc3ad86daeff9baaec5ade6bbe)]:
  - @equinor/fusion-observable@8.3.0
  - @equinor/fusion-framework-cli@9.12.1
  - @equinor/fusion-framework-react-app@5.0.7
  - @equinor/fusion-framework-react-module-context@6.2.2

## 4.1.5

### Patch Changes

- Updated dependencies [[`1cf4003`](https://github.com/equinor/fusion-framework/commit/1cf400389d8d15afbacdc33789130e268c492a0c), [`545a090`](https://github.com/equinor/fusion-framework/commit/545a0902bc670724498add3f4fd82f251e9156e6), [`3eba53a`](https://github.com/equinor/fusion-framework/commit/3eba53a7eb113a9985092a3c6166ab6bdd44c02f)]:
  - @equinor/fusion-framework-cli@9.12.0
  - @equinor/fusion-framework-react-app@5.0.6

## 4.1.4

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@9.11.1
  - @equinor/fusion-framework-react-app@5.0.5

## 4.1.3

### Patch Changes

- [#1998](https://github.com/equinor/fusion-framework/pull/1998) [`14530fa`](https://github.com/equinor/fusion-framework/commit/14530fa2d8d7afd45b6849cec2665f2f396bb27f) Thanks [@eikeland](https://github.com/eikeland)! - Updates cli contextselector and resolver

- Updated dependencies [[`14530fa`](https://github.com/equinor/fusion-framework/commit/14530fa2d8d7afd45b6849cec2665f2f396bb27f)]:
  - @equinor/fusion-framework-cli@9.11.0

## 4.1.2

### Patch Changes

- Updated dependencies [[`3d068b5`](https://github.com/equinor/fusion-framework/commit/3d068b5a7b214b62fcae5546f08830ea90f872dc)]:
  - @equinor/fusion-framework-react-app@5.0.4
  - @equinor/fusion-framework-cli@9.10.1
  - @equinor/fusion-framework-react-module-context@6.2.1

## 4.1.1

### Patch Changes

- Updated dependencies [[`e0b95f1`](https://github.com/equinor/fusion-framework/commit/e0b95f1879ecfc108987073a58c3c3150c156aa8)]:
  - @equinor/fusion-framework-react-app@5.0.3

## 4.1.0

### Minor Changes

- [#1953](https://github.com/equinor/fusion-framework/pull/1953) [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904) Thanks [@odinr](https://github.com/odinr)! - updated typescript to 5.4.2

### Patch Changes

- Updated dependencies [[`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904), [`b59d314`](https://github.com/equinor/fusion-framework/commit/b59d3142a551574117d3cdeb274cceb996459000), [`f3ae28d`](https://github.com/equinor/fusion-framework/commit/f3ae28dc6d1d5043605e07e2cd2e83ae799cd904)]:
  - @equinor/fusion-framework-react-module-context@6.2.0
  - @equinor/fusion-framework-module-navigation@4.0.0
  - @equinor/fusion-observable@8.2.0
  - @equinor/fusion-framework-react-app@5.0.0
  - @equinor/fusion-framework-cli@9.10.0

## 4.0.31

### Patch Changes

- [#1933](https://github.com/equinor/fusion-framework/pull/1933) [`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098) Thanks [@odinr](https://github.com/odinr)! - updated cookbook with test if navigation module is enabled with context path update

- Updated dependencies [[`86e7556`](https://github.com/equinor/fusion-framework/commit/86e7556b212f42501ef5e885fea36d20002e43ac), [`701c297`](https://github.com/equinor/fusion-framework/commit/701c29709351ff80864d26311efc72a439cd4098)]:
  - @equinor/fusion-framework-cli@9.9.0
  - @equinor/fusion-framework-react-module-context@6.1.2
  - @equinor/fusion-framework-react-app@4.3.8

## 4.0.30

### Patch Changes

- Updated dependencies [[`057f204`](https://github.com/equinor/fusion-framework/commit/057f204fc01ee6579280b621bc83ca74589acd6b)]:
  - @equinor/fusion-framework-cli@9.8.7

## 4.0.29

### Patch Changes

- Updated dependencies [[`6f3315a`](https://github.com/equinor/fusion-framework/commit/6f3315a83ea43d5355a5d95c1e9e4caf6f6b7c72), [`666780c`](https://github.com/equinor/fusion-framework/commit/666780cb2f6e5b3d5b861a179220362c1bf4b0ad)]:
  - @equinor/fusion-framework-cli@9.8.6

## 4.0.28

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@9.8.5
  - @equinor/fusion-framework-react-app@4.3.7
  - @equinor/fusion-framework-react-module-context@6.1.1

## 4.0.27

### Patch Changes

- Updated dependencies [[`722f43f`](https://github.com/equinor/fusion-framework/commit/722f43f01c7a46175ad72e84c22fb3562d21bc26), [`06d3739`](https://github.com/equinor/fusion-framework/commit/06d373990b481bcae361cfa4fa8a905b4256c7d8)]:
  - @equinor/fusion-framework-cli@9.8.4

## 4.0.26

### Patch Changes

- Updated dependencies [[`fe1a239`](https://github.com/equinor/fusion-framework/commit/fe1a239e9ce9fc0e39b4faf67ffda40d287d5bd2), [`e018c6e`](https://github.com/equinor/fusion-framework/commit/e018c6e5b5f8676b642ded1bb8b5b41bc65f674f), [`b7504d1`](https://github.com/equinor/fusion-framework/commit/b7504d1352a0107383f8f76f9ed7f77744d1f99b)]:
  - @equinor/fusion-framework-cli@9.8.3

## 4.0.25

### Patch Changes

- Updated dependencies [[`6e6ee6b`](https://github.com/equinor/fusion-framework/commit/6e6ee6b7ce280820111e8b98ac8377efb15808ef)]:
  - @equinor/fusion-framework-react-module-context@6.1.0
  - @equinor/fusion-framework-react-app@4.3.6
  - @equinor/fusion-framework-cli@9.8.2

## 4.0.24

### Patch Changes

- [`b5dfe5d2`](https://github.com/equinor/fusion-framework/commit/b5dfe5d29a249e0cca6c9589322931dfedd06acc) Thanks [@odinr](https://github.com/odinr)! - force patch bump, realign missing snapshot

## 4.0.23

### Patch Changes

- [#1237](https://github.com/equinor/fusion-framework/pull/1237) [`9075e84a`](https://github.com/equinor/fusion-framework/commit/9075e84ad5e9327d8adf8ffebaf51942da5a8773) Thanks [@odinr](https://github.com/odinr)! - updated typings

  after type enhancement in [@equinor/fusion-observable](https://github.com/equinor/fusion-framework/blob/1b1a98a982323fe8384e8564e6229af7dc615839/packages/utils/observable/CHANGELOG.md#810), some type errors was discovered in `@equinor/fusion-framework-cookbook-app-react-context` mentioned in [issue 1212](https://github.com/equinor/fusion-framework/issues/1212)

- Updated dependencies [[`780b229a`](https://github.com/equinor/fusion-framework/commit/780b229a709d83b275e88473df0236b3f218c037), [`9f570356`](https://github.com/equinor/fusion-framework/commit/9f570356939f077e0a6ca101fa0b7e51d369f7b4), [`0d84d39e`](https://github.com/equinor/fusion-framework/commit/0d84d39ed9d452aa7bb8bc4dfc6ff2e46d3af82b)]:
  - @equinor/fusion-framework-cli@9.1.0

## 4.0.22

### Patch Changes

- Updated dependencies [[`a424aef5`](https://github.com/equinor/fusion-framework/commit/a424aef5dc6575204a9448b74e0170192147b1b3), [`a424aef5`](https://github.com/equinor/fusion-framework/commit/a424aef5dc6575204a9448b74e0170192147b1b3), [`a424aef5`](https://github.com/equinor/fusion-framework/commit/a424aef5dc6575204a9448b74e0170192147b1b3), [`a424aef5`](https://github.com/equinor/fusion-framework/commit/a424aef5dc6575204a9448b74e0170192147b1b3)]:
  - @equinor/fusion-framework-cli@9.0.0

## 4.0.21

### Patch Changes

- [#1109](https://github.com/equinor/fusion-framework/pull/1109) [`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862) Thanks [@odinr](https://github.com/odinr)! - Change packaged manager from yarn to pnpm

  conflicts of `@types/react` made random outcomes when using `yarn`

  this change should not affect consumer of the packages, but might conflict dependent on local package manager.

- [#1125](https://github.com/equinor/fusion-framework/pull/1125) [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump react and @types/react to react 18.2

  only dev deps updated should not affect any consumers

  see [react changelog](https://github.com/facebook/react/releases) for details

- [#1145](https://github.com/equinor/fusion-framework/pull/1145) [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272) Thanks [@dependabot](https://github.com/apps/dependabot)! - build(deps): bump rxjs from 7.5.7 to [7.8.1](https://github.com/ReactiveX/rxjs/blob/7.8.1/CHANGELOG.md)

- Updated dependencies [[`7ec195d4`](https://github.com/equinor/fusion-framework/commit/7ec195d42098fec8794db13e83b71ef7753ff862), [`542356ee`](https://github.com/equinor/fusion-framework/commit/542356eecfcc1bc8b896e71377308a1de29f4ab9), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`f672d0bb`](https://github.com/equinor/fusion-framework/commit/f672d0bba71a7ea6cd08135778fda67ff38f3ac3), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`2dccccd1`](https://github.com/equinor/fusion-framework/commit/2dccccd124fbe3cdde2132c29c27d3da9fc6f1f5), [`1a055b21`](https://github.com/equinor/fusion-framework/commit/1a055b21e07f84bc5d35cc891586aa9aa0bdf661), [`8e7ae77c`](https://github.com/equinor/fusion-framework/commit/8e7ae77cfcadddc4b59e6bb57e620b84e5e1c647), [`46201069`](https://github.com/equinor/fusion-framework/commit/46201069505f2526d1bdec05c134da17012b6d31), [`d276fc5d`](https://github.com/equinor/fusion-framework/commit/d276fc5d514566d05c64705076a1cb91c6a44272), [`dfee1f79`](https://github.com/equinor/fusion-framework/commit/dfee1f79c9b70c2c2f27c12096000e6fc1e8ff7a), [`6887c016`](https://github.com/equinor/fusion-framework/commit/6887c0164102e17b4a6d6f16193d9e34a0f41149)]:
  - @equinor/fusion-framework-react-module-context@6.0.10
  - @equinor/fusion-observable@8.1.0
  - @equinor/fusion-framework-react-app@4.1.3
  - @equinor/fusion-framework-cli@8.0.1

## 4.0.20

### Patch Changes

- Updated dependencies [[`1a2880d2`](https://github.com/equinor/fusion-framework/commit/1a2880d2e4c80ac5ce08f63ca3699fe77e4b565c), [`713c94d9`](https://github.com/equinor/fusion-framework/commit/713c94d9a493f5aecb9fefa44942f83bd30ae29c)]:
  - @equinor/fusion-framework-cli@8.0.0

## 4.0.19

### Patch Changes

- [#955](https://github.com/equinor/fusion-framework/pull/955) [`b0310b3b`](https://github.com/equinor/fusion-framework/commit/b0310b3b3668f72bdc973e5fee50118dbe17823f) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Remove leading `/` in package's main property for the cookbooks.

## 4.0.18

### Patch Changes

- [#946](https://github.com/equinor/fusion-framework/pull/946) [`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352) Thanks [@odinr](https://github.com/odinr)! - Build/update typescript to 5

- Updated dependencies [[`5a160d88`](https://github.com/equinor/fusion-framework/commit/5a160d88981ddfe861d391cfefe10f54dda3d352)]:
  - @equinor/fusion-framework-cli@7.0.12
  - @equinor/fusion-framework-react-app@4.1.1

## 4.0.17

### Patch Changes

- [#943](https://github.com/equinor/fusion-framework/pull/943) [`6fb3fb86`](https://github.com/equinor/fusion-framework/commit/6fb3fb8610f5ed5777d13bde71d8d92b0da31d8a) Thanks [@odinr](https://github.com/odinr)! - **add build script**
  this is not required, but nice to know that cookbooks builds...

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.0.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.15...@equinor/fusion-framework-cookbook-app-react-context@4.0.16) (2023-05-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.14...@equinor/fusion-framework-cookbook-app-react-context@4.0.15) (2023-05-23)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.14](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.13...@equinor/fusion-framework-cookbook-app-react-context@4.0.14) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.12...@equinor/fusion-framework-cookbook-app-react-context@4.0.13) (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 4.0.12 (2023-05-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.10...@equinor/fusion-framework-cookbook-app-react-context@4.0.11) (2023-05-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.9...@equinor/fusion-framework-cookbook-app-react-context@4.0.10) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.8...@equinor/fusion-framework-cookbook-app-react-context@4.0.9) (2023-05-11)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 4.0.8 (2023-05-10)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.6...@equinor/fusion-framework-cookbook-app-react-context@4.0.7) (2023-05-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.5...@equinor/fusion-framework-cookbook-app-react-context@4.0.6) (2023-05-05)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 4.0.5 (2023-04-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 4.0.4 (2023-04-18)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.2...@equinor/fusion-framework-cookbook-app-react-context@4.0.3) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.1...@equinor/fusion-framework-cookbook-app-react-context@4.0.2) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@4.0.0...@equinor/fusion-framework-cookbook-app-react-context@4.0.1) (2023-04-17)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [4.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.1.0...@equinor/fusion-framework-cookbook-app-react-context@4.0.0) (2023-04-16)

### Bug Fixes

- **cookbooks/app-react-context:** update cookbook ([aa57521](https://github.com/equinor/fusion-framework/commit/aa57521de3c51ae3521177dedd380801570cf6db))

## [3.1.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.42...@equinor/fusion-framework-cookbook-app-react-context@3.1.0) (2023-04-14)

### Features

- **cookbooks/app-react-context:** add related context ([52e9e96](https://github.com/equinor/fusion-framework/commit/52e9e9682e92c5824f42118ea0ce573d1c00f87e))

## [3.0.42](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.39...@equinor/fusion-framework-cookbook-app-react-context@3.0.42) (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.41](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.39...@equinor/fusion-framework-cookbook-app-react-context@3.0.41) (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.40](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.39...@equinor/fusion-framework-cookbook-app-react-context@3.0.40) (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.39](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.38...@equinor/fusion-framework-cookbook-app-react-context@3.0.39) (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.38](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.37...@equinor/fusion-framework-cookbook-app-react-context@3.0.38) (2023-04-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.37](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.36...@equinor/fusion-framework-cookbook-app-react-context@3.0.37) (2023-04-13)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.36](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.35...@equinor/fusion-framework-cookbook-app-react-context@3.0.36) (2023-04-11)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.35](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.34...@equinor/fusion-framework-cookbook-app-react-context@3.0.35) (2023-03-31)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.34](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.32...@equinor/fusion-framework-cookbook-app-react-context@3.0.34) (2023-03-31)

### Bug Fixes

- **coockbooks:** pre-fixing package name with forward slash in package.json ([671785d](https://github.com/equinor/fusion-framework/commit/671785de0283b01c0852fe23d1231d30d295f4ec))

## [3.0.33](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.32...@equinor/fusion-framework-cookbook-app-react-context@3.0.33) (2023-03-31)

### Bug Fixes

- **coockbooks:** pre-fixing package name with forward slash in package.json ([671785d](https://github.com/equinor/fusion-framework/commit/671785de0283b01c0852fe23d1231d30d295f4ec))

## [3.0.32](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.31...@equinor/fusion-framework-cookbook-app-react-context@3.0.32) (2023-03-28)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.31](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.30...@equinor/fusion-framework-cookbook-app-react-context@3.0.31) (2023-03-27)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.30](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.29...@equinor/fusion-framework-cookbook-app-react-context@3.0.30) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.29](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.28...@equinor/fusion-framework-cookbook-app-react-context@3.0.29) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.28](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.27...@equinor/fusion-framework-cookbook-app-react-context@3.0.28) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 3.0.27 (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 3.0.26 (2023-03-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.25](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.24...@equinor/fusion-framework-cookbook-app-react-context@3.0.25) (2023-03-21)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.24](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.23...@equinor/fusion-framework-cookbook-app-react-context@3.0.24) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.23](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.22...@equinor/fusion-framework-cookbook-app-react-context@3.0.23) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.22](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.21...@equinor/fusion-framework-cookbook-app-react-context@3.0.22) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.21](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.21...@equinor/fusion-framework-cookbook-app-react-context@3.0.21) (2023-03-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.21](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.20...@equinor/fusion-framework-cookbook-app-react-context@3.0.21) (2023-03-17)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.20](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.19...@equinor/fusion-framework-cookbook-app-react-context@3.0.20) (2023-03-10)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 3.0.19 (2023-03-09)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.18](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.17...@equinor/fusion-framework-cookbook-app-react-context@3.0.18) (2023-03-09)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.17](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.16...@equinor/fusion-framework-cookbook-app-react-context@3.0.17) (2023-03-06)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.15...@equinor/fusion-framework-cookbook-app-react-context@3.0.16) (2023-02-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.14...@equinor/fusion-framework-cookbook-app-react-context@3.0.15) (2023-02-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.14](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.13...@equinor/fusion-framework-cookbook-app-react-context@3.0.14) (2023-02-13)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.11...@equinor/fusion-framework-cookbook-app-react-context@3.0.13) (2023-02-09)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.11...@equinor/fusion-framework-cookbook-app-react-context@3.0.12) (2023-02-02)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 3.0.11 (2023-02-02)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.9...@equinor/fusion-framework-cookbook-app-react-context@3.0.10) (2023-02-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.7...@equinor/fusion-framework-cookbook-app-react-context@3.0.9) (2023-02-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.7...@equinor/fusion-framework-cookbook-app-react-context@3.0.8) (2023-02-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.6...@equinor/fusion-framework-cookbook-app-react-context@3.0.7) (2023-02-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.5...@equinor/fusion-framework-cookbook-app-react-context@3.0.6) (2023-02-01)

### Bug Fixes

- **cookbooks:** fixing path to references ([0cf722c](https://github.com/equinor/fusion-framework/commit/0cf722c395f03542fef32a72069d8ff1f1943276))

## [3.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.4...@equinor/fusion-framework-cookbook-app-react-context@3.0.5) (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.3...@equinor/fusion-framework-cookbook-app-react-context@3.0.4) (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.2...@equinor/fusion-framework-cookbook-app-react-context@3.0.3) (2023-01-30)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@3.0.1...@equinor/fusion-framework-cookbook-app-react-context@3.0.2) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 3.0.1 (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.37...@equinor/fusion-framework-cookbook-app-react-context@3.0.0) (2023-01-27)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [3.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.37...@equinor/fusion-framework-cookbook-app-react-context@3.0.0-alpha.0) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.37](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.36...@equinor/fusion-framework-cookbook-app-react-context@2.1.37) (2023-01-26)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 2.1.36 (2023-01-19)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.35](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.34...@equinor/fusion-framework-cookbook-app-react-context@2.1.35) (2023-01-17)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.34](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.33...@equinor/fusion-framework-cookbook-app-react-context@2.1.34) (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 2.1.33 (2023-01-16)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.32](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.31...@equinor/fusion-framework-cookbook-app-react-context@2.1.32) (2023-01-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.31](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.30...@equinor/fusion-framework-cookbook-app-react-context@2.1.31) (2023-01-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 2.1.30 (2023-01-10)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.29](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.28...@equinor/fusion-framework-cookbook-app-react-context@2.1.29) (2023-01-04)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.28](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.27...@equinor/fusion-framework-cookbook-app-react-context@2.1.28) (2023-01-04)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.27](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.26...@equinor/fusion-framework-cookbook-app-react-context@2.1.27) (2023-01-04)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.26](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.25...@equinor/fusion-framework-cookbook-app-react-context@2.1.26) (2023-01-04)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.25](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.24...@equinor/fusion-framework-cookbook-app-react-context@2.1.25) (2023-01-04)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.24](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.23...@equinor/fusion-framework-cookbook-app-react-context@2.1.24) (2022-12-22)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.23](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.22...@equinor/fusion-framework-cookbook-app-react-context@2.1.23) (2022-12-21)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.22](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.21...@equinor/fusion-framework-cookbook-app-react-context@2.1.22) (2022-12-21)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.21](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.20...@equinor/fusion-framework-cookbook-app-react-context@2.1.21) (2022-12-21)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.20](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.19...@equinor/fusion-framework-cookbook-app-react-context@2.1.20) (2022-12-19)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.19](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.18...@equinor/fusion-framework-cookbook-app-react-context@2.1.19) (2022-12-16)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.18](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.17...@equinor/fusion-framework-cookbook-app-react-context@2.1.18) (2022-12-16)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.17](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.16...@equinor/fusion-framework-cookbook-app-react-context@2.1.17) (2022-12-16)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.15...@equinor/fusion-framework-cookbook-app-react-context@2.1.16) (2022-12-14)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.14...@equinor/fusion-framework-cookbook-app-react-context@2.1.15) (2022-12-13)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.14](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.13...@equinor/fusion-framework-cookbook-app-react-context@2.1.14) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.12...@equinor/fusion-framework-cookbook-app-react-context@2.1.13) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.11...@equinor/fusion-framework-cookbook-app-react-context@2.1.12) (2022-12-12)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.10...@equinor/fusion-framework-cookbook-app-react-context@2.1.11) (2022-12-12)

### Bug Fixes

- **context:** method for contextParameterFn on enableContext ([398658d](https://github.com/equinor/fusion-framework/commit/398658de26355a8ca99aea291963b8c302df3ddc))

## [2.1.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.9...@equinor/fusion-framework-cookbook-app-react-context@2.1.10) (2022-12-12)

### Bug Fixes

- **cookbooks/app-react-context:** update context content ([7120315](https://github.com/equinor/fusion-framework/commit/7120315750543e61e2291e4075b007310b8894fb))

## [2.1.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.8...@equinor/fusion-framework-cookbook-app-react-context@2.1.9) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.7...@equinor/fusion-framework-cookbook-app-react-context@2.1.8) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.6...@equinor/fusion-framework-cookbook-app-react-context@2.1.7) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.5...@equinor/fusion-framework-cookbook-app-react-context@2.1.6) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.4...@equinor/fusion-framework-cookbook-app-react-context@2.1.5) (2022-12-08)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.3...@equinor/fusion-framework-cookbook-app-react-context@2.1.4) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.2...@equinor/fusion-framework-cookbook-app-react-context@2.1.3) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.1...@equinor/fusion-framework-cookbook-app-react-context@2.1.2) (2022-12-06)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.1.0...@equinor/fusion-framework-cookbook-app-react-context@2.1.1) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.1.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.0.3...@equinor/fusion-framework-cookbook-app-react-context@2.1.0) (2022-12-05)

### Features

- **contextselector:** set context type in app-react-context ([99d0b37](https://github.com/equinor/fusion-framework/commit/99d0b37a676f485646d5a55e872efeba53e48233))
- header with contextselector and logo ([174ed3d](https://github.com/equinor/fusion-framework/commit/174ed3d14383b6a813d2264ad5dfd9397fe17185))

### Bug Fixes

- **cookbooks:** update render initialize ([dedcfea](https://github.com/equinor/fusion-framework/commit/dedcfea1099adf380cc84418feb899dfe53fcd92))

## [2.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.0.2...@equinor/fusion-framework-cookbook-app-react-context@2.0.3) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.0.1...@equinor/fusion-framework-cookbook-app-react-context@2.0.2) (2022-12-05)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.0.1](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@2.0.0...@equinor/fusion-framework-cookbook-app-react-context@2.0.1) (2022-12-02)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [2.0.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.18...@equinor/fusion-framework-cookbook-app-react-context@2.0.0) (2022-12-02)

### Features

- update exiting debounce hooks ([27e716c](https://github.com/equinor/fusion-framework/commit/27e716ca253206d532e0f02233beb6f29c10de22))

## [2.0.0-alpha.0](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.18...@equinor/fusion-framework-cookbook-app-react-context@2.0.0-alpha.0) (2022-12-02)

### Features

- update exiting debounce hooks ([dd3eb5f](https://github.com/equinor/fusion-framework/commit/dd3eb5ff1a05edd6c25fd1ad65c0b68d50f5799a))

## [1.0.18](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.17...@equinor/fusion-framework-cookbook-app-react-context@1.0.18) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.17](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.16...@equinor/fusion-framework-cookbook-app-react-context@1.0.17) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.16](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.15...@equinor/fusion-framework-cookbook-app-react-context@1.0.16) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.15](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.14...@equinor/fusion-framework-cookbook-app-react-context@1.0.15) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.14](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.13...@equinor/fusion-framework-cookbook-app-react-context@1.0.14) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.13](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.12...@equinor/fusion-framework-cookbook-app-react-context@1.0.13) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.12](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.11...@equinor/fusion-framework-cookbook-app-react-context@1.0.12) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.11](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.10...@equinor/fusion-framework-cookbook-app-react-context@1.0.11) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.10](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.9...@equinor/fusion-framework-cookbook-app-react-context@1.0.10) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.9](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.8...@equinor/fusion-framework-cookbook-app-react-context@1.0.9) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.8](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.7...@equinor/fusion-framework-cookbook-app-react-context@1.0.8) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.7](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.6...@equinor/fusion-framework-cookbook-app-react-context@1.0.7) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.6](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.5...@equinor/fusion-framework-cookbook-app-react-context@1.0.6) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.5](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.4...@equinor/fusion-framework-cookbook-app-react-context@1.0.5) (2022-12-01)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.4](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.3...@equinor/fusion-framework-cookbook-app-react-context@1.0.4) (2022-11-23)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## [1.0.3](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.2...@equinor/fusion-framework-cookbook-app-react-context@1.0.3) (2022-11-23)

### Bug Fixes

- **cookbooks:** update render initialize ([dedcfea](https://github.com/equinor/fusion-framework/commit/dedcfea1099adf380cc84418feb899dfe53fcd92))

## [1.0.2](https://github.com/equinor/fusion-framework/compare/@equinor/fusion-framework-cookbook-app-react-context@1.0.1...@equinor/fusion-framework-cookbook-app-react-context@1.0.2) (2022-11-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context

## 1.0.1 (2022-11-20)

**Note:** Version bump only for package @equinor/fusion-framework-cookbook-app-react-context
