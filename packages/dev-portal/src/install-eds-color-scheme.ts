import edsVariablesCss from '@equinor/eds-tokens/css/variables?inline';
import { classicColourSchemeStyles } from '@equinor/fusion-react-styles';

/** Media query for the OS/browser dark colour preference. */
const darkSchemeQuery = '(prefers-color-scheme: dark)';

/** Element id of the injected EDS variables stylesheet, used to avoid duplicate injection. */
const edsVariablesStyleId = 'fusion-dev-portal-eds-variables';

const subscription = Symbol.for('fusion-dev-portal.eds-color-scheme');

/**
 * The dark page uses the canvas to separate it from panels. Keep the existing light backdrop.
 */
const pageBackgroundCss = `
  html, body { background-color: var(--eds-color-bg-neutral-surface); }
  html[data-color-scheme="dark"],
  html[data-color-scheme="dark"] body { background-color: var(--eds-color-bg-neutral-canvas); }
`;

/** EDS colour scheme values supported by `data-color-scheme`. */
type EdsColorScheme = 'light' | 'dark';

/**
 * Installs EDS CSS custom properties and keeps the page colour scheme in sync with the system.
 *
 * The dev portal is a library build, so a plain CSS import would not reach the page.
 * The EDS variables stylesheet is therefore inlined and injected once into `<head>`, together
 * with the EDS page backdrop and, in dark mode, a mapping of the classic EDS colour variables so
 * EDS 2.x components (including portalled ones) follow the scheme.
 * `data-color-scheme` on `<html>` is set from `prefers-color-scheme` and updated when the
 * preference changes, so EDS `var(--eds-color-…)` values, native controls and AG Grid
 * follow the active scheme.
 *
 * @param doc - Document to install into; defaults to the global `document`.
 * @returns The document's shared cleanup function. Calling it stops the subscription
 * until the next install.
 */
export const installEdsColorScheme = (doc: Document = document): (() => void) => {
  const host: Document & { [subscription]?: () => void } = doc;
  // Render can run more than once (HMR, remounts); inject the stylesheet only once.
  if (!doc.getElementById(edsVariablesStyleId)) {
    const style = doc.createElement('style');
    style.id = edsVariablesStyleId;
    style.textContent = [edsVariablesCss, classicColourSchemeStyles(), pageBackgroundCss].join(
      '\n',
    );
    doc.head.appendChild(style);
  }

  // The document outlives HMR modules, so remounts can reuse its active subscription.
  if (host[subscription]) return host[subscription];
  const view = doc.defaultView;
  // Without matchMedia (non-browser hosts) there is no preference to follow; default to light.
  if (!view?.matchMedia) {
    doc.documentElement.dataset.colorScheme = 'light';
    return () => {};
  }

  const query = view.matchMedia(darkSchemeQuery);
  const apply = (dark: boolean): void => {
    doc.documentElement.dataset.colorScheme = (dark ? 'dark' : 'light') satisfies EdsColorScheme;
  };
  const onChange = (event: MediaQueryListEvent): void => apply(event.matches);

  apply(query.matches);
  query.addEventListener('change', onChange);
  const cleanup = (): void => {
    // A previous installation's cleanup must not clear its replacement.
    if (host[subscription] !== cleanup) return;
    query.removeEventListener('change', onChange);
    delete host[subscription];
  };
  host[subscription] = cleanup;
  return cleanup;
};
