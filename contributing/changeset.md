## Changesets

This repository uses [Changesets](https://github.com/changesets/changesets) to version packages and keep changelogs up to date.

> **Important**<br/>
> Changeset content becomes the release notes presented to consumers. Write summaries as if they will be read by end users of your packages.

### TL;DR
- **Create a changeset for consumer-affecting changes:** New APIs, bug fixes, breaking changes → `patch`/`minor`/`major`
- **Skip for internal-only work:** Refactors, tests, tooling → no changeset unless repo-wide impact
- **Consumer-facing markdown changes need changesets:** Published docs, package READMEs, and other consumer-facing `.md` content → create changeset for `@equinor/fusion-framework-docs`
- **Repo-internal markdown can skip:** Contribution instructions, prompts, workflow docs, agent definitions, and skill-catalog markdown do not use docs changesets
- **One package per changeset preferred:** Group only identical changes across packages
- **Directory:** `.changeset/` (singular) with package-prefixed filename
- **Use `pnpm changeset`** for guided creation; bot validates on PRs
- **Summary:** What changed, why it matters, migration notes if breaking

### When to create a changeset

**Decision Tree:**
1. **Are you on a feature/fix branch?** → Check `.changeset/` for existing changesets first
2. **Is this a workspace root change?** (monorepo config, tooling, CI) → Skip changeset entirely
3. **Are you changing consumer-facing `.md` files?** → Create changeset for `@equinor/fusion-framework-docs`
4. **Are you changing repo-internal `.md` files only?** → Skip changeset and state why in the PR
5. **All other package changes** → Create changeset (`patch`/`minor`/`major`)
   - Even internal refactoring requires a changeset for proper versioning
   - Internal changes use `patch` with clear "internal only" notes

**Version bump guidance:**
- `patch`: Backward-compatible bug fixes, internal changes, or minimal updates
- `minor`: Backward-compatible new features or enhancements
- `major`: Breaking changes requiring consumer updates

**Special cases:**
- **Workspace root only** (cannot be released): Skip changeset entirely
- **Repo-internal markdown only** (instructions, prompts, workflows, skills): Skip changeset entirely
- **Multi-package identical changes** (e.g., same dependency bump): Group in one changeset

### Directory and file naming
- **Directory:** `.changeset/` (singular, not `.changesets/`)
- **Naming convention:** `{package-name}_{short-description}.md`
  - Prefix with package name (exclude `@equinor/` scope)
  - Use kebab-case for multi-word descriptions
  - Keep total filename under 50 characters
  - Examples:
    - `framework_add-invalidate-flag.md`
    - `react-module_http-client-fix.md`
    - `query_cache-improvements.md`

### Frontmatter format
Each file must start with YAML frontmatter listing affected packages and the bump type:

```md
---
"@equinor/fusion-framework": patch
---

Short, clear summary of the change and its impact.
```

Multi-package changes are allowed. **Prefer one package per changeset**, unless the change and the message are identical across packages (e.g., bumping the same dependency version in several packages). In that case, **group them in one changeset** by listing all packages in the frontmatter.

### Choosing the version type
- `major`: breaking API or behavior changes
- `minor`: new, backward-compatible functionality
- `patch`: backward-compatible bug fixes or internal-only changes

### Writing effective summaries

Changeset summaries become the release notes that consumers read. Structure each summary to answer:

1. **What changed** - Brief description of the modification
2. **Why it changed** - Rationale and benefits
3. **How to migrate** (if applicable) - For breaking changes or major updates

**Guidelines:**
- Be specific and consumer-focused - write as if consumers will read this directly
- Prioritize clarity and completeness over strict length limits; a clear, informative single sentence is preferable to an artificially split summary
- Aim for concise summaries, but longer explanations are acceptable when needed to fully explain the change and its impact
- Include code examples only for complex new features
- Reference issues: `Fixes https://github.com/equinor/fusion-framework/issues/123`, `Closes https://github.com/equinor/fusion-framework/issues/123`
- Credit contributors: `Thanks @username for the report`

**Migration notes for breaking changes:**
- One-line migration instruction
- Include before/after code snippets if complex
- Link to migration guide if extensive

### Best Practices
- **Single package per changeset:** Keep changes focused and releases manageable
- **Scope narrowly:** Multiple small changesets > one large changeset for better traceability
- **Update during review:** Modify changesets if PR scope changes
- **Check existing files:** Always scan `.changeset/` on feature branches first
- **Group identical changes:** Only combine packages with identical changes/messages

### Quality Assurance Checklist

Before committing a changeset:
- [ ] Correct directory (`.changeset/`) and naming convention followed
- [ ] Version bump type appropriate (patch/minor/major)
- [ ] Summary clear, concise, and consumer-focused
- [ ] Only affected packages listed in frontmatter
- [ ] Breaking changes include migration notes
- [ ] Internal changes clearly marked (or skipped entirely)
- [ ] Multi-package grouping justified (identical changes only)
- [ ] Related issues referenced and contributors credited

### Examples

**New feature (minor):**
````md
---
"@equinor/fusion-query": minor
---

Add optional `invalidate` argument to `Query.query` for pre-execution cache invalidation.

```typescript
// Before
await query('data');

// After
await query('data', { invalidate: true });
```

Fixes: https://github.com/equinor/fusion-framework/issues/123 — thanks @username for the suggestion
````

**Bug fix (patch):**
```md
---
"@equinor/fusion-framework-react": patch
---

Fix useFramework hook memory leak when component unmounts during async operations.

Prevents stale closure access in cleanup functions.
```

**Breaking change (major):**
```md
---
"@equinor/fusion-framework": major
---

Remove deprecated `createApp` function in favor of `initializeFramework`.

**Migration:** Replace `createApp(config)` with `initializeFramework(config)`.
```

**Multi-package dependency bump:**
```md
---
"@equinor/fusion-framework": patch
"@equinor/fusion-framework-react": patch
"@equinor/fusion-framework-module-http": patch
---

Bump `axios` to 1.6.0 across packages to address security advisory; no public API changes.
```

**Internal refactor (patch):**
```md
---
"@equinor/fusion-framework": patch
---

Internal: refactor module loading to simplify dependency graph; no public API changes.
```

### Git context for changeset generation

**Priority order for determining changes:**
1. **Staged changes** - Analyze only staged files if present
2. **Unstaged changes** - Analyze unstaged files if no staged changes
3. **Branch comparison** - Compare against `origin/${BRANCH}` if remote tracking exists
4. **Fallback** - Compare against `origin/main` if no remote branch found

**Useful commands:**
```bash
# Check for staged changes
git diff --cached --name-only

# Check for unstaged changes
git diff --name-only

# Check current branch and remote tracking
git branch -vv

# Compare against remote branch
git diff --name-only origin/${BRANCH}...HEAD
```

### CLI workflow
Use the guided changeset creation:
```bash
pnpm changeset
```

The Changesets bot validates on PRs and can help create changesets from the GitHub UI.

### Workspace ranges and bundler release cascades
- Public packages under `packages/**` must use `workspace:^` for all runtime `workspace:` dependencies (`dependencies`, `peerDependencies`, and `optionalDependencies`) — rejecting `workspace:*`, `workspace:~`, `workspace:1.2.3`, and other non-`workspace:^` specifiers — so published manifests emit caret ranges that let package managers deduplicate compatible versions (caret ranges allow compatible versions such as `^9.1.0-next.1` -> `9.1.0-next.2` to dedupe, not a single-instance guarantee across incompatible prerelease tuples like `9.2.0-next.0` or stable-only ranges). `pnpm verify:workspace-ranges` enforces this in `pnpm check`, PR CI, and release preflight.
- Because `workspace:^` stops patch bumps from cascading across every package, `pnpm changeset:version` runs `.github/scripts/changeset-version.ts`, which wraps the official `@changesets/*` APIs and injects bundler release cascades **in memory** before `assembleReleasePlan` and `applyReleasePlan` (no temporary `.changeset/*.md` files are written to disk). Run `pnpm changeset:status` to preview pending releases and cascaded bundlers without modifying files.
- Bundler cascade rules and the automatic bump cap (`"maxCascadeBump": "minor"`) live in `.changeset/bundler-cascade.json` alongside `.changeset/config.json`, and every referenced package (`name`, `exclude`, `cascadeOn`) is validated against actual workspace packages on startup so renames fail fast. Any bundler package whose inlined workspace dependencies are releasing (`@equinor/fusion-framework-dev-portal`, `@equinor/fusion-framework-vite-plugin-spa`, `@equinor/fusion-framework-cli`, `@equinor/fusion-framework-lint-lsp`, and `fusion-ts-lint-vscode`) is cascaded automatically, and `@equinor/fusion-framework-cli` also cascades whenever `@equinor/fusion-framework-dev-portal` releases so consumers depending only on `cli` pick up its updated `^` floor. Cascades mirror `patch` and `minor` bumps from triggering dependencies and cap at `maxCascadeBump` (escalating an explicit `patch` to `minor` when needed; only explicit PR changesets trigger a `major` bump).
- Because cascades are injected in memory on top of the base release plan from `@changesets/assemble-release-plan`, Changesets v3 pre-release mode (`.changeset/pre/*.md` and `pre exit`) works natively without duplicate or leftover cascade changeset files.

### AI Agent Guidelines
When automating changeset creation:
- Analyze git state in priority order: staged → unstaged → branch diff
- Create changesets for ALL package changes (internal refactoring still needs versioning)
- Prefer single package per changeset unless changes are identical
- Use package name (without scope) as filename prefix
- Follow the decision tree: workspace root → skip, package changes → create
- Mark internal changes clearly with "Internal:" prefix in summary
- Include migration notes for breaking changes

### Reviewer checklist
- [ ] Correct directory (`.changeset/`) and naming convention followed
- [ ] Appropriate version type (patch/minor/major) based on impact
- [ ] Summary clear, concise, and consumer-focused
- [ ] Only affected packages listed in frontmatter
- [ ] Breaking changes include migration notes
- [ ] Internal changes clearly marked with "Internal:" prefix
- [ ] Multi-package grouping justified (identical changes only)
- [ ] Related issues referenced and contributors credited

### Common mistakes to avoid
- ❌ Using `.changesets/` instead of `.changeset/`
- ❌ Grouping unrelated changes in one changeset
- ❌ Missing affected packages in frontmatter
- ❌ Vague summaries or incorrect version bump types
- ❌ Skipping changesets for package changes (even internal ones)
- ❌ Skipping changesets for consumer-impacting changes
- ❌ Grouping packages with different changes/messages
- ❌ Omitting migration notes for breaking changes
- ❌ Not checking existing changesets on feature branches
- ❌ Incorrect filename prefixes or overly long names