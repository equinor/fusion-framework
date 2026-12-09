/**
 * Normalizes a base path so it always starts and ends with `/`.
 * @param rawBase - Raw base path from environment or configuration.
 * @returns Normalized base path such as `/` or `/fusion-framework/`.
 */
export const normalizeSiteBase = (rawBase: string): '/' | `/${string}/` => {
  const trimmed = rawBase.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const withTrailing = withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  return withTrailing as `/${string}/`;
};

/**
 * Public base path of the documentation site.
 * `DOCS_BASE` (or legacy `VUEPRESS_BASE`) overrides the default `/fusion-framework/` for previews and local serving.
 */
export const siteBase: '/' | `/${string}/` = normalizeSiteBase(
  process.env.DOCS_BASE ?? process.env.VUEPRESS_BASE ?? '/fusion-framework/',
);

/**
 * Prefixes an internal site path with the configured base path without doubling slashes.
 * @param targetPath - Site-relative path (with or without leading slash).
 * @param base - Deployment base path; defaults to {@link siteBase}.
 * @returns Base-prefixed URL path.
 */
export const withBase = (targetPath: string, base: string = siteBase): string => {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(targetPath)) {
    return targetPath;
  }
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanTarget = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
  if (normalizedBase && cleanTarget.startsWith(`${normalizedBase}/`)) {
    return cleanTarget;
  }
  return `${normalizedBase}${cleanTarget}`;
};
