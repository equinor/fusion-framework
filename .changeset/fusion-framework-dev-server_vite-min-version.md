---
"@equinor/fusion-framework-dev-server": patch
---

Raise the `vite` peer dependency range from `^7.0.0 || ^8.0.0` to `^7.3.8 || ^8.3.7` (and `devDependencies.vite` to `^8.3.7`) to exclude Vite versions vulnerable to CVE-2026-140097 / GHSA-p4f5-76q4-ffq7 while preserving Vite 7 and Vite 8 support.

Consumer action: ensure your workspace resolves `vite` to `>= 7.3.8` (Vite 7) or `>= 8.3.7` (Vite 8), and keep the development server bound to `localhost` rather than exposing it on untrusted networks via `--host` or `server.host`.

Resolves https://github.com/equinor/fusion-core-tasks/issues/3745
