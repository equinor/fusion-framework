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
 * A host's explicit `data-color-scheme` on `<html>` takes precedence. Without one,
 * the portal mirrors `prefers-color-scheme` for EDS variables, native controls and AG Grid.
 * Removing the host attribute returns the document to system mode.
 *
 * @param doc - Document to install into; defaults to the global `document`.
 * @returns The document's shared cleanup function. It stops listening and removes
 * only a portal-owned selection, leaving explicit host selections intact.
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
  const root = doc.documentElement;
  const view = doc.defaultView;
  // A detached document has no system preference or observer realm. Keep any host selection.
  if (!view) {
    root.dataset.colorScheme ??= 'light';
    return () => {};
  }
  const query = view.matchMedia?.(darkSchemeQuery);
  let followsSystem = root.dataset.colorScheme === undefined;
  const sync = (dark: boolean, hostWroteAttribute: boolean): void => {
    // Even writing the current value is an explicit choice; removing it opts back into system mode.
    if (hostWroteAttribute) followsSystem = root.dataset.colorScheme === undefined;
    // Media events must never replace a selection owned by the host.
    if (!followsSystem) return;
    root.dataset.colorScheme = (dark ? 'dark' : 'light') satisfies EdsColorScheme;
    // Ignore our own write so that only a host write can transfer ownership.
    observer.takeRecords();
  };
  const observer = new view.MutationObserver(() => sync(query?.matches ?? false, true));
  observer.observe(root, { attributes: true, attributeFilter: ['data-color-scheme'] });
  // A media event can arrive before the observer delivers a host write.
  const onChange = (event: MediaQueryListEvent): void =>
    sync(event.matches, observer.takeRecords().length > 0);
  sync(query?.matches ?? false, false);
  query?.addEventListener('change', onChange);
  const cleanup = (): void => {
    // A previous installation's cleanup must not clear its replacement.
    if (host[subscription] !== cleanup) return;
    query?.removeEventListener('change', onChange);
    const clearSystemScheme = followsSystem && observer.takeRecords().length === 0;
    observer.disconnect();
    // A remount must not mistake the previous subscription's selection for a host override.
    if (clearSystemScheme) delete root.dataset.colorScheme;
    delete host[subscription];
  };
  host[subscription] = cleanup;
  return cleanup;
};
