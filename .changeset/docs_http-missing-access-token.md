---
"@equinor/fusion-framework-docs": patch
---

Document scoped HTTP requests failing before fetch with `MissingAccessTokenException`
(including `error.scopes`) when no MSAL access token is available, and migration guidance
for intentionally anonymous endpoints.

Document the shared `HttpException` base, cross-bundle `.is(error)` guards (including
`HttpResponseError.is` structural response matching and unknown payload types), and
migration from generic error names and direct `Error` prototypes.

Refs: https://github.com/equinor/fusion-core-tasks/issues/2035
