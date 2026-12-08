---
title: App cookbooks
description: Choose and run focused Fusion Framework examples for application development.
category: Guide
tag:
  - app
  - cookbooks
  - examples
---

# App cookbooks

Fusion Framework cookbooks are small, runnable examples for a specific feature or
integration. They are useful for learning an API, checking how modules compose, and
validating a pattern before adapting it to an application.

```mermaid
flowchart LR
  Feature["Choose a feature"] --> Cookbook["Open matching cookbook"]
  Cookbook --> Source["Inspect config and source"]
  Source --> Run["Run in the local dev portal"]
  Run --> Adapt["Adapt the smallest relevant pattern"]
```

> [!TIP]
> **For newcomers:** Start with [Basic React App](/cookbooks/react-app-basic/), then pick one
> feature cookbook. Avoid copying a whole example when only one integration is relevant.

## Run a cookbook from the repository

Clone the monorepo, build its workspace packages, then start the cookbook from its folder:

```sh
git clone https://github.com/equinor/fusion-framework.git
cd fusion-framework
pnpm install
pnpm build:packages
cd cookbooks/app-react
pnpm dev
```

Follow the development-server URL printed in the terminal. The
[cookbook index](/cookbooks/) lists all README-backed examples and focused router test
recipes.

> [!NOTE]
> **For experts:** Cookbooks are tested, versioned examples, not normative API contracts.
> Check the exported package API and release version when adapting them.

## FAQ

### Should I use a cookbook as a starter template?

Only if its scope matches your app. Cookbooks intentionally demonstrate one pattern; use
the CLI template for a general application scaffold.

### Do I need the monorepo clone to run an example?

The repository instructions above assume a clone so workspace dependencies are available.
For a new project, use the [CLI application workflow](/guide/app/getting-started/).

### How do I find the source for an example?

Each cookbook page links to a README-backed route; the source lives in its corresponding
`cookbooks/<name>/` directory.
