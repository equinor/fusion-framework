---
"@equinor/fusion-framework-cli": patch
---

Raise the minimum `vite` dependency from `^8.0.0` to `^8.3.7` to mitigate CVE-2026-140097 / GHSA-p4f5-76q4-ffq7 (network-exposed Vite development server remote code execution affecting Vite `>= 8.0.0, < 8.1.7`, `>= 8.2.0, < 8.2.5`, and `>= 8.3.0, < 8.3.7`).

Consumer action: upgrade `@equinor/fusion-framework-cli` and refresh your lockfile so `vite` resolves to `>= 8.3.7`. Keep development and preview servers bound to `localhost` and avoid exposing them on untrusted networks with `--host` or `server.host`.

Resolves https://github.com/equinor/fusion-core-tasks/issues/3745
