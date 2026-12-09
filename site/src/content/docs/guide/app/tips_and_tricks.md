---
title: App development tips
description: Practical maintenance and quality checks for Fusion Framework applications.
category: Guide
tag:
  - app
  - maintenance
  - tooling
---

# App development tips

Keep a Fusion application easy to upgrade by making package versions, configuration, and
module ownership explicit.

## Keep Fusion Framework packages aligned

Framework packages are released independently, but related packages in one application
should be upgraded deliberately and validated together. Check available updates before
changing dependency ranges:

```sh
pnpm outdated
pnpm update @equinor/fusion-framework-react-app
```

For another package, replace the package name with the exact dependency from your
`package.json`. Review the release notes and run the app's tests after an update; do not
blindly move every dependency to its latest version.

> [!TIP]
> **For newcomers:** If a capability is already available in the portal, consume it from
> the app instead of registering another host-level instance.

## Lint and format consistently

Use the repository's configured linter and formatter rather than mixing unrelated tool
chains. See [Linting](/guide/linting/) for Biome and Fusion Lint setup.

## Separate host and app responsibilities

- Put root framework and authentication setup in the portal host.
- Keep app-specific modules in the app configuration callback.
- Prefer a focused cookbook over copying an entire unrelated app.
- Preserve explicit loading and error states when rendering asynchronous framework data.

> [!NOTE]
> **For experts:** Package alignment does not mean every dependency must use an identical
> version. Follow each package's peer ranges and test the actual supported combination.

## FAQ

### How do I check for package updates?

Run `pnpm outdated`, review each candidate, then update the specific package with
`pnpm update <package-name>`.

### Should all Fusion packages always use the same version?

No. Keep related framework packages compatible with their peer-dependency ranges and
validate upgrades as a set; do not force version equality without a package contract.

### Where are repository lint rules documented?

See [Linting](/guide/linting/) and the generated app configuration.
