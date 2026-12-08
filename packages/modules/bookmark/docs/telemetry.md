# Bookmark Operational Telemetry

When host telemetry is registered, `BookmarkProvider` reports bounded `fusion.bookmark.<operation>.duration` outcomes for `get`, `list`, `apply`, `create`, `update`, `delete`, `favourite-add`, `favourite-remove`, and `payload-resolve`.

`create`, `update`, and `delete` are measured from the call because their requests start immediately. `get` and `payload-resolve` are measured per executed fetch; same-id calls absorbed by provider throttling share one record.

Cancellation is reported rather than classified as failure when an event listener vetoes an operation (`listener`), a mutation is abandoned before send (`abandoned`), an operation is interrupted by disposal (`disposed`), or a fetch is superseded by a newer request (`superseded`).

Bookmark names, ids, payloads, and original error messages are not exported. See [Operational telemetry](../../telemetry/docs/operational-telemetry.md) for the shared telemetry model.
