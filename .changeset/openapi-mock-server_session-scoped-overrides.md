---
"@equinor/fusion-openapi-mock-server": minor
---

Add session-scoped overrides and resets so parallel Playwright workers can share one mock server.

`POST /@fusion-mock/:service/:operationId?scope=session` and `POST /@fusion-mock/reset?scope=session` now act only on the caller's mock-auth session. Before this change, every override and reset was server-wide, and a reset also cleared every other worker's selected mock user.

- A session is identified by the mock-auth cookie, or by the `sid` claim of a mock token for direct `<key>.localhost` services.
- A session override takes precedence over a global override for the same operation.
- A session reset drops only that session's overrides and selected user.
- Node callers can pass `{ sessionId }` to `server.override()` and `server.reset()`.
- Without `scope`, behaviour is unchanged. Any other `scope` value returns `400`.

The Playwright guide gains a "Run Playwright workers in parallel" section.

```ts
await mockAuth.setUser(context.request, { userId: 'tester' });
await context.request.post(`${MOCK}/@fusion-mock/my-api/getGreeting?scope=session`, {
  data: { mock: { message: 'Only this context' } },
});
```

Relates to equinor/fusion-core-tasks#3302.
