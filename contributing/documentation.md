# Documentation System

Standards and workflows for maintaining Fusion Framework markdown documentation.

## Quick Reference

| Task | When | Command/Location |
|------|------|------------------|
| Update READMEs | API/functionality changes | `packages/*/README.md` |
| Add feature docs | New capabilities | `packages/*/docs/` |
| Register new doc routes | New package or guide page | `site/src/lib/docs-manifest.ts` & `site/src/lib/sidebar.ts` |
| Test locally | Before PR | `pnpm --dir site dev` |
| Validate build | Before merge | `pnpm build:docs` |
| Create changeset | Consumer-affecting changes | `.changeset/[name].md` |
| Check links | PR review | CI + manual verification |

**Key Rules:**
- Documentation lives with code in `packages/*/docs/`, `cookbooks/*/README.md`, `contributing/`, and `README.md`
- Register repo-backed routes in `site/src/lib/docs-manifest.ts` and navigation entries in `site/src/lib/sidebar.ts`
- Site-only guides and hybrid pages live in `site/src/content/docs/`
- All docs use **pure GitHub-flavored Markdown**
- Follow conventional commits for documentation updates

## Architecture

The documentation system uses a **colocated architecture** where docs live alongside code and are loaded directly into the Astro site (`site/`) via a Content Layer loader.

### File Structure
```
packages/
├── cli/
│   ├── docs/           # Feature-specific documentation
│   │   ├── application.md
│   │   └── auth.md
│   └── README.md       # Main package documentation
└── modules/http/
    ├── docs/          # Optional module docs
    └── README.md      # Main module documentation

site/
├── src/
│   ├── content/docs/         # Site-only guides and hybrid pages
│   ├── lib/docs-manifest.ts  # Declarative route -> source file mapping
│   ├── lib/docs-loader.ts    # Astro Content Layer loader
│   └── lib/sidebar.ts        # Navbar and section sidebar configuration
```

### Astro Integration
Astro loads package, cookbook, and contributor Markdown directly from the repository using `site/src/lib/docs-manifest.ts`:

```ts
{ id: 'cli', source: 'packages/cli/README.md', title: 'CLI' }
```

Site-only or hybrid pages under `site/src/content/docs/` can also include repository Markdown with `<!-- @include: @repo/packages/cli/README.md -->`.

### Markdown Standards
- **Pure GitHub-flavored Markdown** for maximum compatibility
- No framework-specific syntax in package source files
- Standard formatting for code blocks, tables, and links
- Route titles and descriptions are configured in `site/src/lib/docs-manifest.ts` (or frontmatter for `site/src/content/docs/` pages)

See [GitHub's basic writing and formatting syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) for reference.

## Changesets for Documentation

**Consumer-facing documentation changes require a changeset** for `@equinor/fusion-framework-docs` to publish updated docs.

Repository-internal markdown such as workflow instructions, prompts, agent definitions, and skill-catalog content does not use the docs package changeset.

### Changeset Format

```md
---
"@equinor/fusion-framework-docs": patch
---

Improve documentation for framework configuration options with additional code examples and troubleshooting guide.
```

See [changeset.md](changeset.md) for complete guidelines and examples.

## Package Documentation Structure

Keep documentation with code using this standardized structure:

### Directory Layout
```
packages/
├── cli/
│   ├── docs/           # Feature-specific documentation
│   │   ├── application.md    # App development guide
│   │   ├── auth.md          # Authentication setup
│   │   └── migration-v10-to-v11.md  # Migration guides
│   └── README.md       # CLI overview, installation, quick start
├── modules/http/
│   ├── docs/          # Advanced usage docs (optional)
│   │   └── interceptors.md
│   └── README.md      # Module overview, basic usage
└── react/
    ├── docs/          # Framework-specific docs
    │   ├── hooks.md
    │   └── components.md
    └── README.md      # React integration guide
```

### Content Guidelines

**README.md** (Required for all packages):
- Package overview and purpose
- Installation instructions
- Basic usage examples
- Explain all user-facing entry points, expected usage, and important defaults
- API reference or links to detailed docs
- Migration guides for breaking changes

**docs/\*.md** (Optional, for complex packages):
- Feature-specific guides
- Advanced usage patterns
- API references
- Troubleshooting
- Migration documentation

Use `docs/` whenever advanced workflows, troubleshooting, architecture notes, or migration guidance would make the README noisy or hard to scan.

## Development Workflow

### Local Development
```bash
# Install all dependencies (from project root)
pnpm install

# Start documentation development server
pnpm --dir site dev

# Build documentation for production
pnpm build:docs
```

### Validation & Testing
```bash
# Build all packages and docs (from project root)
pnpm build:all

# Build docs only
pnpm build:docs

# Run docs site unit tests
pnpm --dir site exec vitest run
```

### Making Documentation Changes

1. **Locate the source**: Find docs in `packages/*/README.md` or `packages/*/docs/`
2. **Make changes**: Edit markdown files directly
3. **Test locally**: Run `pnpm --dir site dev` and verify changes
4. **Validate build**: Run `pnpm build:docs` before committing
5. **Create changeset**: If consumer-affecting, add `.changeset/[name].md`
6. **Commit**: Use conventional commit format (e.g., `docs: update cli installation guide`)

### Adding New Documentation

1. **Create files**: Add `README.md` and/or `docs/` directory to package
2. **Register route**: Add the route entry in `site/src/lib/docs-manifest.ts` and link it in `site/src/lib/sidebar.ts`
3. **Validate build**: Run `pnpm build:docs` to verify the page renders and links resolve
4. **Create changeset**: Required for new consumer-facing documentation

## Contributing Guidelines

### Documentation Quality Standards

**Content Requirements:**
- **Accuracy**: Technical information must be correct and current
- **Completeness**: Cover all public APIs and important use cases
- **Clarity**: Use simple language, avoid jargon unless explained
- **Intent**: Explain why an API or workflow exists, not just how to call it
- **Examples**: Include practical code examples for key features
- **Structure**: Use consistent headings, lists, and formatting

**Technical Standards:**
- **GitHub-flavored Markdown**: Avoid site-specific syntax in package READMEs
- **Relative links**: Use relative paths within packages
- **Code blocks**: Include language identifiers (```typescript)
- **Cross-references**: Link to related documentation sections

### Writing Documentation

#### `README.md` Template
```md
# Package Name

Brief description of what this package does.

## Installation

```bash
pnpm add @equinor/package-name
```

## Quick Start

```typescript
import { Something } from '@equinor/package-name';

// Basic usage example
```

## API Reference

- Detailed API docs: `docs/api.md`
- Configuration options: `docs/config.md`

## Migration Guide

Link to `docs/migration-v1-to-v2.md` when a package has breaking changes.
```

#### Feature Documentation
- Start with problem/solution
- Include code examples
- Document edge cases
- Link to related features

### PR Review Checklist

#### Content Quality
- [ ] Documentation accurately reflects implementation
- [ ] Code examples are correct and runnable
- [ ] All public APIs are documented
- [ ] README explains user-facing behavior and intended usage
- [ ] Breaking changes include migration guides

#### Technical Requirements
- [ ] README.md exists for new packages
- [ ] Complex or advanced material is extracted into `packages/*/docs/`
- [ ] Files follow directory structure (`packages/*/docs/`)
- [ ] New pages are registered in `site/src/lib/docs-manifest.ts` and `site/src/lib/sidebar.ts`
- [ ] `pnpm build:docs` passes without errors
- [ ] All internal links resolve correctly
- [ ] External links are valid and accessible
- [ ] Documentation builds successfully in CI

#### Changeset Requirements
- [ ] Changeset created for `@equinor/fusion-framework-docs`
- [ ] Changeset follows proper format (see [changeset.md](changeset.md))
- [ ] Changeset description is clear and descriptive

## Maintainer Workflows

### Maintenance Schedule
- **Daily**: Monitor CI for documentation build failures
- **Weekly**: Review open documentation PRs and issues
- **Monthly**: Run comprehensive validation and freshness checks
- **Quarterly**: Audit documentation coverage and update templates

### Issue Triage & Priority
- **🔴 Critical**: Build failures, broken imports, incorrect docs → Fix within 1 day
- **🟡 High**: Missing documentation, broken links, outdated examples → Fix within 1 week
- **🟢 Medium**: Content improvements, style issues, additional examples → Next sprint
- **🔵 Low**: Typos, formatting inconsistencies, minor improvements → Backlog

### Standards Enforcement
**Automated:**
- Link validation in CI
- Import path verification
- Build success confirmation

**Manual:**
- Technical accuracy review
- Completeness assessment
- Clarity and consistency checks

## Common Issues & Solutions

### Build Failures

**"Missing source file" or "File not found"**
- **Cause**: A `source` path in `site/src/lib/docs-manifest.ts` does not match a file in the repository
- **Solution**: Verify the repo-relative path in `site/src/lib/docs-manifest.ts` (for example `packages/cli/docs/application.md`)

**Import errors with `<!-- @include: -->` or `@[code]`**
- **Cause**: Incorrect `@repo/`, `@packages/`, or `@cookbooks/` path in a `site/src/content/docs/` file
- **Solution**: Use repo-rooted aliases (`@repo/...`, `@packages/...`, `@cookbooks/...`) with forward slashes `/`

### Content Issues

**Documentation doesn't appear on the site**
- **Cause**: The file is not listed in `site/src/lib/docs-manifest.ts` or placed under `site/src/content/docs/`
- **Solution**: Add an entry to `site/src/lib/docs-manifest.ts` and link it in `site/src/lib/sidebar.ts`

**Broken internal links**
- **Cause**: Links work in GitHub but target a repo file not mapped to a site route
- **Solution**: Test links in `pnpm --dir site dev`; `site/src/lib/namespace-links.ts` automatically rewrites links to mapped repo files

**External links failing**
- **Cause**: URLs changed, redirects broken, or HTTPS requirements
- **Solution**: Manually verify URLs work, prefer HTTPS, update to new URLs
- **Prevention**: Check links before committing

### Structure Issues

**Manifest or sidebar out of sync**
- **Cause**: Package docs were added, moved, or removed without updating `site/src/lib/docs-manifest.ts` or `site/src/lib/sidebar.ts`
- **Solution**: Keep `docs-manifest.ts` and `sidebar.ts` aligned with package docs and run `pnpm build:docs`

**Missing package documentation**
- **Cause**: New packages added without README.md
- **Solution**: All packages must have `README.md` in their root
- **Template**: Use the README.md template in Contributing Guidelines

### Content Quality Issues

**Outdated documentation**
- **Cause**: Code changes without documentation updates
- **Solution**: Update docs when APIs change, include migration guides
- **Prevention**: Review docs during code reviews

**Inconsistent formatting**
- **Cause**: Different authors using different styles
- **Solution**: Follow established patterns, use linters for consistency
- **Standards**: Pure GitHub-flavored Markdown, consistent heading levels

### Getting Help

**For Documentation Issues:**
1. **Check existing issues**: Search GitHub issues for similar problems
2. **Validate locally**: Run `pnpm --dir site dev` to test changes
3. **Check build**: Run `pnpm build:docs` to catch import/build issues
4. **Create detailed reports**: Include error messages, file paths, and reproduction steps

**Escalation:**
- **Build failures**: Tag `@equinor/fusion-core` immediately
- **Content issues**: Create issues with "documentation" label
- **General help**: Use `#fusion-framework` Slack channel

---

## Success Criteria

**Technical Quality:**
- ✅ Zero build failures in CI
- ✅ All `site/src/lib/docs-manifest.ts` entries and `@include` directives resolve cleanly
- ✅ All internal and external links functional

**Content Quality:**
- ✅ Complete documentation coverage for all public APIs
- ✅ Accurate, current technical information
- ✅ Clear, well-structured content with examples
- ✅ Consistent formatting and style across packages

**Process Quality:**
- ✅ All documentation PRs include proper changesets
- ✅ Regular maintenance and freshness checks
- ✅ Comprehensive PR reviews with checklists
- ✅ Fast resolution of critical issues