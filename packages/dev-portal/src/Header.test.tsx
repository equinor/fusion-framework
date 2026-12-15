import type { PropsWithChildren } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { Header } from './Header.js';
import { installEdsColorScheme } from './install-eds-color-scheme.js';

vi.mock('@equinor/fusion-framework-react/hooks', () => ({
  useCurrentUser: () => undefined,
}));

vi.mock('@equinor/fusion-framework-react/app', () => ({
  useCurrentApp: () => ({ currentApp: undefined }),
  useCurrentAppModule: () => ({ module: undefined }),
}));

vi.mock('@equinor/fusion-framework-react-components-bookmark', () => ({
  BookmarkProvider: ({ children }: PropsWithChildren) => children,
}));

vi.mock('./ContextSelector/index.js', () => ({
  ContextSelector: () => null,
}));

vi.mock('./HeaderActions.js', () => ({
  HeaderActions: () => null,
}));

vi.mock('./BookmarkSideSheet.js', () => ({
  BookmarkSideSheet: () => null,
}));

vi.mock('./PersonSideSheet/index.js', () => ({
  PersonSideSheet: () => null,
}));

vi.mock('./HelpSideSheet/index.js', () => ({
  HelpSideSheet: () => null,
}));

const edsVariablesStyleId = 'fusion-dev-portal-eds-variables';

/** Resolves a CSS custom property to the browser's computed RGB colour string. */
const resolveColorToken = (token: string): string => {
  const probe = document.createElement('div');
  probe.style.borderBottom = `2px solid var(${token})`;
  document.body.appendChild(probe);
  const color = getComputedStyle(probe).borderBottomColor;
  probe.remove();
  return color;
};

describe('Header bottom border colour', () => {
  let cleanup: () => void;

  beforeEach(() => {
    document.documentElement.dataset.colorScheme = 'light';
    cleanup = installEdsColorScheme();
  });

  afterEach(() => {
    cleanup();
    document.getElementById(edsVariablesStyleId)?.remove();
    delete document.documentElement.dataset.colorScheme;
  });

  it('uses --eds-color-bg-neutral-canvas in light mode and --eds-color-border-neutral-subtle in dark mode', async () => {
    const screen = await render(<Header />);
    const header = screen.getByRole('banner').element();

    const lightCanvas = resolveColorToken('--eds-color-bg-neutral-canvas');
    const lightSubtleBorder = resolveColorToken('--eds-color-border-neutral-subtle');
    expect(lightCanvas).not.toBe(lightSubtleBorder);
    expect(getComputedStyle(header).borderBottomColor).toBe(lightCanvas);

    document.documentElement.dataset.colorScheme = 'dark';

    const darkSubtleBorder = resolveColorToken('--eds-color-border-neutral-subtle');
    const darkCanvas = resolveColorToken('--eds-color-bg-neutral-canvas');
    expect(darkSubtleBorder).not.toBe(darkCanvas);
    expect(getComputedStyle(header).borderBottomColor).toBe(darkSubtleBorder);
  });
});
