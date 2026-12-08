# HTTP

Make authenticated HTTP calls from your Fusion app using the framework-managed HTTP client.

```mermaid
flowchart TD
    Config["Configure named HTTP client"] --> Module["Framework HTTP module"]
    Module --> Hook["useHttpClient"]
    Hook --> Request["Promise or observable request"]
    Request --> UI["Loading, data, and error state"]
```

**Import:**

```ts
import { useHttpClient } from '@equinor/fusion-framework-react-app/http';
```

**Selectors sub-path:**

```ts
import { jsonSelector, blobSelector } from '@equinor/fusion-framework-react-app/http/selectors';
```

## Overview

The `useHttpClient` hook provides access to named HTTP clients that are pre-configured with authentication, base URLs, and interceptors. Clients must be registered in the app configurator before use — the hook creates a memoised client instance by name.

The `selectors` sub-path re-exports response selectors (`jsonSelector`, `blobSelector`, `createSseSelector`) from the HTTP module, providing typed helpers for parsing fetch responses.

## Configure an HTTP Client

Register a named client in your app's configuration callback:

```ts
import type { AppModuleInitiator } from '@equinor/fusion-framework-react-app';

export const configure: AppModuleInitiator = (configurator) => {
  configurator.configureHttpClient('my-api', {
    baseUri: 'https://api.example.com',
    defaultScopes: ['api://my-api/.default'],
  });
};
```

> [!IMPORTANT]
> Configure each named client before rendering components that call `useHttpClient`; the hook resolves an existing client and throws when its key is missing.

## useHttpClient

Returns a configured `IHttpClient` instance by name. Throws if no client is registered for the given key.

**Signature:**

```ts
function useHttpClient(name: string): IHttpClient;
```

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `name`    | `string` | Named client key from configuration  |

**Returns:** An `IHttpClient` instance with `fetch`, `json`, `blob`, and other request methods.

### Fetch JSON Data

```tsx
import { useEffect, useState } from 'react';
import { useHttpClient } from '@equinor/fusion-framework-react-app/http';

type Item = { id: string; name: string };

const ItemList = () => {
  const client = useHttpClient('my-api');
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    client.json<Item[]>('/items')
      .then(setItems);
  }, [client]);

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};
```

> [!WARNING]
> This abbreviated example omits loading, error, and stale-response handling. Add those states before using a request like this in production UI.

### POST Data

```tsx
import { useCallback } from 'react';
import { useHttpClient } from '@equinor/fusion-framework-react-app/http';

const CreateItem = () => {
  const client = useHttpClient('my-api');

  const handleSubmit = useCallback(async (name: string) => {
    await client.fetch('/items', {
      method: 'POST',
      body: JSON.stringify({ name }),
      headers: { 'Content-Type': 'application/json' },
    });
  }, [client]);

  return <button onClick={() => handleSubmit('New item')}>Create</button>;
};
```

## Response Selectors

The `selectors` sub-path provides typed helpers for parsing HTTP responses:

| Selector             | Description                                    |
| -------------------- | ---------------------------------------------- |
| `jsonSelector`       | Parses response as JSON; use a typed call (e.g. `client.json<T>(...)`) to get a typed result |
| `blobSelector`       | Returns response as a `Blob`                   |
| `createSseSelector`  | Creates a selector for Server-Sent Events streams |

These are re-exported from `@equinor/fusion-framework-module-http/selectors`.

## Prerequisites

- HTTP clients must be configured in your app's configurator before calling `useHttpClient`
- Authentication scopes are attached automatically based on the client configuration
- For detailed HTTP module configuration, see the [`@equinor/fusion-framework-module-http` documentation](../../../modules/http/README.md)
