# @equinor/fusion-framework-cookbook-app-react-ai

## 0.0.10-next.0

### Patch Changes

- aaf4280: Internal: remove a `@ts-expect-error` in `createFusionSearchTool` that no longer suppresses an error, so the cookbook type-checks on its own.
  
  refs equinor/fusion-core-tasks#1626

## 0.0.10

### Patch Changes

- cebfbfa: Create the chat model with `reasoningEffort: 'none'`, so tool calling keeps working with the new `gpt-6-luna` default.

## 0.0.9

### Patch Changes

- f36008f: Update the AI cookbook's locked @assistant-ui/react dependency to 0.15.33 and compatible helper releases.
- 191e993: Internal: bump `@assistant-ui/react` from `0.15.34` to `0.15.36`.
  
  Internal: bump `@assistant-ui/react-markdown` from `0.14.25` to `0.14.26`.

## 0.0.8

No changes in this release.

## 0.0.8-next.0

### Patch Changes

- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.

## 0.0.7

### Patch Changes

- 922767b: Internal: bump `@assistant-ui/react-markdown` from `0.14.23` to `0.14.24`.
  
  Internal: bump `@assistant-ui/react` from `0.15.31` to `0.15.32` for the AI cookbook, including upstream streaming, accessibility, scroll-lock, and composer fixes.

## 0.0.6

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.

## 0.0.5

### Patch Changes

- dd9d118: Internal: bump `@assistant-ui/react` from `0.15.16` to `0.15.17`.
- 6ceda71: Internal: bump `@assistant-ui/react-markdown` from `0.14.12` to `0.14.13`.

## 0.0.4

### Patch Changes

- f663b46: Internal: promote packages already published on the `next` prerelease channel to their stable versions.

## 0.0.3

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` warnings (`filename-convention`, `require-intent-comment`). Renamed `fusion-index.ts` to `create-fusion-search-tool.ts` and clarified control-flow comments in `useFusionAiRuntime.ts`. No behavior change.

## 0.0.2

### Patch Changes

- 0e81a32: Internal: bump @assistant-ui/react from 0.12.28 to 0.14.5.
- fdf2365: Internal: bump @assistant-ui/react-markdown from 0.12.11 to 0.14.0.

## 0.0.1

### Patch Changes

- f045ac0: Internal: upgrade `zod` from 4.3.6 to 4.4.3; no public API changes.
