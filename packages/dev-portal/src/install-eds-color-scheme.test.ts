import { afterEach, describe, expect, it, vi } from 'vitest';
import { classicColourVariables } from '@equinor/fusion-react-styles';

import { installEdsColorScheme } from './install-eds-color-scheme.js';

const edsVariablesStyleId = 'fusion-dev-portal-eds-variables';

type ChangeListener = (event: MediaQueryListEvent) => void;

/** Creates a controllable `matchMedia` stub for the dark-scheme query. */
const stubMatchMedia = (matches: boolean) => {
  const listeners = new Set<ChangeListener>();
  const query = {
    matches,
    addEventListener: (_: string, listener: ChangeListener) => listeners.add(listener),
    removeEventListener: (_: string, listener: ChangeListener) => listeners.delete(listener),
  };
  // The stub implements only the members installEdsColorScheme uses.
  vi.spyOn(window, 'matchMedia').mockReturnValue(query as unknown as MediaQueryList);
  return {
    listeners,
    emit: (dark: boolean) => {
      // Notify every registered listener, like a real preference change.
      for (const listener of listeners) listener({ matches: dark } as MediaQueryListEvent);
    },
  };
};

describe('installEdsColorScheme', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.getElementById(edsVariablesStyleId)?.remove();
    delete document.documentElement.dataset.colorScheme;
  });

  it('injects the EDS variables stylesheet once', () => {
    stubMatchMedia(false);
    installEdsColorScheme()();
    installEdsColorScheme()();

    const styles = document.querySelectorAll(`#${edsVariablesStyleId}`);
    expect(styles).toHaveLength(1);
    expect(styles[0].textContent).toContain('--eds-color-bg-neutral-surface');
  });

  it('follows the system preference and its changes', () => {
    const media = stubMatchMedia(true);
    const cleanup = installEdsColorScheme();
    expect(document.documentElement.dataset.colorScheme).toBe('dark');

    media.emit(false);
    expect(document.documentElement.dataset.colorScheme).toBe('light');

    cleanup();
    expect(media.listeners.size).toBe(0);
  });

  it('shares one listener across remounts and can reinstall after cleanup', () => {
    const media = stubMatchMedia(false);
    const first = installEdsColorScheme();
    const second = installEdsColorScheme();
    expect(media.listeners.size).toBe(1);
    media.emit(true);
    expect(document.documentElement.dataset.colorScheme).toBe('dark');

    second();
    expect(media.listeners.size).toBe(0);
    const replacement = installEdsColorScheme();
    first();
    expect(media.listeners.size).toBe(1);
    replacement();
    expect(media.listeners.size).toBe(0);
  });

  it('resolves EDS colours for the active scheme', () => {
    const media = stubMatchMedia(false);
    const cleanup = installEdsColorScheme();
    const read = () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--eds-color-bg-neutral-surface')
        .trim();
    const light = read();

    media.emit(true);
    expect(read()).not.toBe(light);
    cleanup();
  });

  it('maps the classic EDS variables only in dark mode', () => {
    const media = stubMatchMedia(false);
    const cleanup = installEdsColorScheme();
    const [property] = Object.keys(classicColourVariables);
    const read = () => getComputedStyle(document.documentElement).getPropertyValue(property).trim();

    // Light mode keeps the classic look: EDS 2.x components fall back to their light defaults.
    expect(read()).toBe('');

    media.emit(true);
    expect(read()).not.toBe('');
    cleanup();
  });

  it.each([
    ['light', '--eds-color-bg-neutral-surface'],
    ['dark', '--eds-color-bg-neutral-canvas'],
    ['explicit light', '--eds-color-bg-neutral-surface'],
  ])('paints the %s page with %s', (scheme, token) => {
    stubMatchMedia(scheme !== 'light');
    installEdsColorScheme()();
    // A host override must use the light backdrop even when the OS prefers dark.
    if (scheme === 'explicit light') document.documentElement.dataset.colorScheme = 'light';

    // Compare with the browser's unpainted default so missing tokens can't pass as equal.
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const unpainted = getComputedStyle(probe).backgroundColor;
    probe.style.backgroundColor = `var(${token})`;
    const expected = getComputedStyle(probe).backgroundColor;
    probe.remove();

    expect(expected).not.toBe(unpainted);
    expect(getComputedStyle(document.body).backgroundColor).toBe(expected);
    expect(getComputedStyle(document.documentElement).backgroundColor).toBe(expected);
  });
});
