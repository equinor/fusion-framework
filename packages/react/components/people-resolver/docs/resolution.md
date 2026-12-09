# People resolver setup and behavior

`PeopleResolverProvider` from
`@equinor/fusion-framework-react-components-people-provider` connects the current Fusion `services`
module to the `@equinor/fusion-wc-person` resolver contract.

## Service and Suspense lifecycle

> [!WARNING]
> Suspense covers pending initialization only. A missing `services` module or resolver failure throws and needs a host error boundary.

The provider reads the `services` module from React module context and calls
`services.createPeopleClient()` during lazy initialization. If the module is missing, it throws
`missing service module`. The optional `fallback` is rendered by Suspense while the client and
resolver are being created. Use a host error boundary for failures; the Suspense fallback is not an
error UI.

Keep the `options` object stable. It is an input to the memoized resolver component; changing its
identity creates a new lazy component and controller.

## Supported fallback image

`options.fallbackImage` accepts a `Blob`. The controller uses it only when the people photo request
returns an API 404, which means no photo is available. Other photo request errors are rethrown and
must not be silently replaced with the fallback image.

## Resolution and cache behavior

The controller supports person details, person info, photos, search, suggestions, and batch resolve
through its internal `PersonResolver`. Detail lookups request the v4 person record with manager and
position expansions; positions with an `appliesTo` date in the past are filtered from that result.
Search uses the v2 query API. The internal queries cache results for three minutes.

These controller methods and types are implementation details, not exports from this package. The
package entry point publicly exports `PeopleResolverProvider` and its default alias only. The custom
element API belongs to `@equinor/fusion-wc-person`.
