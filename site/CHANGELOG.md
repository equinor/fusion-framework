# @equinor/fusion-framework-docs

## 0.6.1-next.0

### Patch Changes

- 0f31d32: Refresh the routing prerelease cohort against the current stable baseline, including the Dev Portal appearance toggle and the Astro routing guides. Preserve the React Router v8 release line without repeating its major bump.

## 0.6.1

### Patch Changes

- cebfbfa: Update the AI CLI and AI module docs to show `gpt-6-luna` as the default chat model and document the new `--reasoning-effort` option.

## 0.6.0

### Minor Changes

- 2f5cc56: Replace the VuePress documentation site with an Astro 7 site (`site/`) featuring Discover, Build, and Engage hubs, auto-discovered package documentation across all workspace packages, native package version badges, theme-aware Mermaid rendering, and styled newcomer/expert GitHub Alert callouts.

  Overhaul all 68 package `README.md` files, 171 package `docs/*.md` deep-dive guides, and 32 `site/src/content/docs/` pages for consistency across junior developers, senior developers, architects, and AI/RAG retrieval, with Mermaid diagrams, contextual audience callouts, `pnpm`-only instructions, and FAQs.
