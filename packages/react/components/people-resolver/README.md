# @equinor/fusion-framework-react-components-people-provider

`@equinor/fusion-framework-react-components-people-provider` provides the
`PeopleResolverProvider` React component. It connects the Fusion `services` module to the
`fwc-person-*` web components so they can resolve Fusion people data. Use it around person widgets
inside a React tree that already has the required Fusion module context.

```mermaid
flowchart TD
    Host["Fusion React module context"] --> Services["services module"]
    Services --> Client["People API client"]
    Client --> Resolver["People resolver and short-lived query cache"]
    Resolver --> Provider["fwc-person-provider"]
    Provider --> Elements["Person avatar, card, list, and select"]
```

## Install

```sh
pnpm add @equinor/fusion-framework-react-components-people-provider
```

The package declares React 18 or 19 and `@types/react` 18 or 19 as peer dependencies. The host must
also register the Fusion services module and provide its context.

## Provide people resolution

```tsx
import { PeopleResolverProvider } from
  '@equinor/fusion-framework-react-components-people-provider';

export function PeopleCard({ azureId }: { azureId: string }) {
  return (
    <PeopleResolverProvider fallback={<p>Loading person details…</p>}>
      <fwc-person-card azureId={azureId} />
    </PeopleResolverProvider>
  );
}
```

The provider suspends while it creates the people API client and resolver. Supply `fallback` for
that loading interval. It does not render a request error state: place an error boundary in the
owning application if resolver setup or a child request can fail. The provider throws when the
`services` module is missing.

> [!TIP]
> **For newcomers:** Wrap the person elements once with `PeopleResolverProvider`, then pass the
> person identifier such as `azureId` to the relevant custom element.

## Exports and options

| Public export | Purpose |
| --- | --- |
| `PeopleResolverProvider` | Resolves the Fusion services module, creates a people client and wraps children in `fwc-person-provider`. |
| `default` | Alias of `PeopleResolverProvider`. |

`options` and `fallback` are optional provider props. The supported `options` field is
`fallbackImage?: Blob`; it is used only when a person-photo request returns a 404. Other photo
request failures remain errors. The resolver caches person details, search results, photos,
suggestions, and resolutions for three minutes.

| Prop | Input | Behavior |
| --- | --- | --- |
| `children` | React nodes | Descendant custom elements that use the resolver. |
| `fallback` | `ReactNode` | Suspense content while the people resolver is created. |
| `options` | `PersonControllerOptions` internally | Currently supports the optional `fallbackImage` Blob. |

The package internally registers the person avatar, card, list-item, and select custom elements.
Those web components are provided by `@equinor/fusion-wc-person`; their attributes and rendering
contracts belong to that package, not to this provider's exported React API.

## Supported person elements

Use the registered custom elements as children of `PeopleResolverProvider`:

| Custom element | Typical use |
| --- | --- |
| `<fwc-person-avatar azureId="…">` | Person photo/avatar. |
| `<fwc-person-card azureId="…">` | Person details card. |
| `<fwc-person-list-item azureId="…">` | Compact person row. |

The `azureId` attribute is shown for identifier-based elements; consult the upstream web-component
docs for the full input, event, and styling contract.

Resolver creation is lazy. Avoid creating a new `options` object on every parent render; a stable
object preserves the resolver/controller identity and its short-lived caches.

The provider handles resolver availability, not application-level person loading. Individual
elements own their request presentation. Use the `fallback` for the one-time resolver setup window
and an outer error boundary for failures; do not keep a spinner visible indefinitely as a substitute
for an error state.

> [!NOTE]
> **For experts:** Keep the `options` object stable across renders. A new object recreates the lazy
> resolver component and its controller.

## FAQ

### Why does the provider require a Fusion module context?

It reads the `services` module with `useModule('services')` to create the people API client.

### What does `fallback` cover?

It is the React Suspense fallback while the resolver is being constructed. It is not a request error
fallback.

### Can I configure the fallback photo with a URL?

The supported option is `fallbackImage?: Blob`, not a URL string. The Blob is used for 404 photo
responses.

### Does this package export `PersonResolver` or the person elements?

No. Its public entry point exports only `PeopleResolverProvider` and the default alias. The custom
elements are registered internally by `@equinor/fusion-wc-person`.

## Further reading

- [Resolver lifecycle, cache, and fallback image](./docs/resolution.md)
- [Fusion services module](../../../modules/services/README.md)
