---
title: People components
description: Display and select people in a Fusion Framework React application.
category: Guide
tag:
  - people
  - React
  - components
---

# People components in a Fusion app

The `@equinor/fusion-react-person` package provides React components for displaying and
selecting people. The host portal supplies the person resolver, which lets components
search for person records and retrieve profile photos without embedding service details in
each app component.

```mermaid
flowchart LR
  App["Fusion app"] --> Components["@equinor/fusion-react-person"]
  Components --> Provider["Host PersonProvider"]
  Provider --> People["People service"]
  Provider --> Photos["Profile photos"]
```

## Install the package

```sh
pnpm add @equinor/fusion-react-person
```

> [!TIP]
> **For newcomers:** Start with `PersonAvatar` for display or `PersonSelect` for search and
> selection. The host must provide the resolver used by these components.

## Browse the component examples

The people cookbook contains runnable examples for the avatar, card, list-item, and
selector components:

- [People cookbook](/cookbooks/react-app-people/)
- [Fusion React Components Storybook](https://equinor.github.io/fusion-react-components/?path=/docs/data-person)
- [Fusion React Components source](https://github.com/equinor/fusion-react-components/tree/main/packages/person)

### Avatar

@[code](@cookbooks/app-react-people/src/pages/AvatarPage.tsx)

### Card

@[code](@cookbooks/app-react-people/src/pages/CardPage.tsx)

### List item

@[code](@cookbooks/app-react-people/src/pages/ListItemPage.tsx)

### Selector

@[code](@cookbooks/app-react-people/src/pages/SelectorPage.tsx)

> [!NOTE]
> **For experts:** The app component package does not own the people API client. Resolution
> is an integration boundary supplied by the host; avoid constructing a second people
> service client inside each widget.

## FAQ

### Where does person data come from?

The portal host configures the `PersonProvider` resolver. The components request person
data through that provider.

### Can I use a person component in a standalone React app?

Yes, if the app host supplies the provider and its resolver. Without that integration the
components do not know how to query people or load photos.

### Which identifier should I pass?

Use the identifier supported by the component and the backing provider, such as an Azure ID
or UPN. See the cookbook examples for how each component accepts person data.
