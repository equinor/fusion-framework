---
title: Contributing
description: Find the development, code quality, review, and documentation contribution guides.
category: Contributing
tag:
  - contributing
  - development
---

# Contributing to Fusion Framework

Welcome! We're excited that you're interested in contributing to the Fusion Framework. This section contains all the guides and information you need to get started with development, code standards, and contribution workflows.

## Quick Start

1. **Read the Code Standards** - Understand our development practices
2. **Set up your development environment** - Follow the development guide
3. **Learn our Git workflow** - Understand branching and contribution process
4. **Follow conventional commits** - Keep our changelog clean and meaningful

> [!TIP]
> **For newcomers:** Read the development guide first, then follow the code standards and
> self-review checklist before opening a pull request.

## Contributing Guides

### Development
- [Development Environment Setup](development.md) - Getting started with local development
- [Code Standards](code-standards.md) - Coding conventions and best practices
- [Git Workflow](git-workflow.md) - Branching strategy and contribution process

### Code Quality
- [Conventional Commits](conventional-commits.md) - How we format commit messages
- [Changesets](changeset.md) - Version management and release notes
- [Self Review Checklist](self-review.md) - What to check before submitting PRs

### Documentation
- [Documentation System](documentation.md) - How our docs work and how to contribute

### Process
- [Code Review Guidelines](reviewing.md) - How we review and provide feedback
- [Cookbooks](cookbooks.md) - Common development patterns and recipes

## Getting Help

- **Questions**: Check existing issues or create a new discussion
- **Bugs**: Open an issue with detailed reproduction steps
- **Features**: Start a discussion to propose new ideas
- **Code**: See our [development guide](development.md) for setup

## Code of Conduct

Please review and follow our [Code of Conduct](https://github.com/equinor/fusion-framework/blob/main/CODE_OF_CONDUCT.md) in all interactions.

---

Thank you for contributing to Fusion Framework! 🚀

```mermaid
flowchart LR
  Setup["Set up the workspace"] --> Change["Make a focused change"]
  Change --> Check["Run relevant validation"]
  Check --> Review["Self-review and open a PR"]
```

> [!NOTE]
> **For experts:** Use the changeset guide for versioned package changes and follow the
> repository's contribution workflow for generated artifacts and release-facing updates.

## FAQ

### Where do I start?

Follow [Development Environment Setup](development.md), then read
[Code Standards](code-standards.md).

### Do documentation changes need a changeset?

Consumer-facing package and published documentation changes may require one. Check the
[Changesets guide](changeset.md) for the applicable decision and format.

### Where do I report a bug?

Open an issue with a minimal reproduction, expected behavior, and actual behavior.
