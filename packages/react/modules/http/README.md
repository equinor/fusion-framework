# @equinor/fusion-framework-react-module-http

`@equinor/fusion-framework-react-module-http` provides the `useHttpClient` hook for accessing a
named client configured by the Fusion HTTP module. Use it inside a React module scope; app
developers can import the same hook from `@equinor/fusion-framework-react-app/http`. The underlying
`@equinor/fusion-framework-module-http` owns client configuration, handlers, and request behavior.

```mermaid
flowchart TD
    Config["Host configures named HTTP client"] --> Module["HTTP module in React module scope"]
    Module --> Hook["useHttpClient(name)"]
    Hook --> Client["IHttpClient"]
    Client --> Request["Promise or Observable request"]
    Request --> UI["Loading, data, and error states"]
```

## Install and configure

```sh
pnpm add @equinor/fusion-framework-react-module-http
```

React and React DOM 18 or 19, `@types/react` 18 or 19, the HTTP module, and the React module package
are peer dependencies. The host must configure the named client before the hook is used.

> [!TIP]
> **For newcomers:** Configure a client key once, call `useHttpClient('key')` in a function
> component, and render explicit loading, empty, and error states around requests.

## Fetch JSON with loading and error states

`useHttpClient(name)` returns a memoized client and throws if the `http` module or named client is
missing. `json<T>()` returns a promise; pass an `AbortSignal` through request init and guard state
updates after cleanup.

```tsx
import { useEffect, useState } from 'react';
import { useHttpClient } from '@equinor/fusion-framework-react-module-http';

type Person = { id: string; name: string };

export function PeopleList() {
  const client = useHttpClient('people');
  const [state, setState] = useState<{ data?: Person[]; loading: boolean; error?: Error }>({
    loading: true,
  });

  useEffect(() => {
    const controller = new AbortController();
    void client.json<Person[]>('/people', { signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted) setState({ data, loading: false });
      },
      (cause: unknown) => {
        if (!controller.signal.aborted) {
          setState({ loading: false, error: cause instanceof Error ? cause : new Error(String(cause)) });
        }
      },
    );
    return () => controller.abort();
  }, [client]);

  if (state.loading) return <p>Loading people…</p>;
  if (state.error) return <p role="alert">Could not load people: {state.error.message}</p>;
  if (!state.data?.length) return <p>No people found.</p>;
  return <ul>{state.data.map((person) => <li key={person.id}>{person.name}</li>)}</ul>;
}
```

For observable requests use `fetch$` or `json$`; these execute when subscribed. Promise forms include
`fetch` and `json`. `fetchAsync` and `jsonAsync` are deprecated.

## Exports and boundaries

The root exports `useHttpClient`, `IHttpClient`, `HttpClientMsal`, `FetchRequestInit`,
`HttpResponseError`, and `HttpJsonResponseError`. `useHttpClient` is a React accessor, not a
configuration API. Configure clients in the app or framework configurator before rendering
consumers.

`HttpResponseError` represents a non-success HTTP response; `HttpJsonResponseError` represents a
failure while parsing a JSON response. Preserve useful response/error details in application
telemetry and show a user-facing message without exposing sensitive response bodies.

The client instance is memoized by the current HTTP module and client name. Changing the name
selects another configured client; it does not dynamically configure one. Request-specific scopes,
headers, selectors, and abort signals belong in the request init or the configured HTTP client.

Use `json` for a single typed JSON request and `json$` when composing a stream with RxJS. An
observable request is cold and does not execute until subscription; an unhandled promise rejection
or observable error must be routed to an explicit UI or reporting state.

> [!NOTE]
> **For experts:** The hook memoizes the client for a stable module and name. Each request is still
> the component's responsibility; use an abort signal and handle promise rejection or observable
> errors.

## FAQ

### Why does `useHttpClient` throw?

The host may not have registered the HTTP module or configured the requested client name.

### Should I use `fetchAsync`?

No. It is deprecated; use the Promise-returning `fetch` or `json` methods.

### Is a request cancelled automatically on unmount?

No automatic abort is guaranteed by this hook. Pass an `AbortSignal` to the request and abort it in
your effect cleanup.

### Which entry point should an application use?

`@equinor/fusion-framework-react-app/http` re-exports the hook for app code; this package is useful
for module-level and reusable React integrations.

## Further reading

- [Request lifecycle and component error handling](./docs/requests.md)
- [HTTP module configuration](../../../modules/http/README.md)
- [App HTTP guide](../../app/docs/http.md)
