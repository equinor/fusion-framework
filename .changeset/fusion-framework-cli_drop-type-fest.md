---
"@equinor/fusion-framework-cli": patch
---

Import `PackageJson` from `read-package-up` instead of the `devDependencies`-only `type-fest` package, fixing the phantom `type-fest` import in published CLI type declarations and removing `type-fest` from `devDependencies`.

Replaces: https://github.com/equinor/fusion-framework/pull/6101
