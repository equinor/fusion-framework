---
"@equinor/fusion-framework-dev-portal": patch
---

The dev portal now loads the EDS CSS variables and follows the system colour preference unless the host sets `data-color-scheme="light"` or `"dark"` on `<html>`. Remove the attribute to follow the system again. Help, bookmark and person side-sheet colours use EDS CSS custom properties instead of hard-coded values, and the header bar uses the EDS surface, border and text variables, so you can preview apps in light and dark mode locally. The page and the area behind hosted apps use the EDS neutral canvas (`--eds-color-bg-neutral-canvas`) in dark mode so the header and panels remain distinct. The light backdrop keeps the neutral surface.

The built-in fallback avatar image, which had fixed light colours, is removed. A person without a photo now shows the avatar's own placeholder.

Components that read classic EDS colour variables also follow dark mode through the portal's variable mapping. Hard-coded colours do not change with the scheme.

Refs equinor/fusion-core-tasks#2755
