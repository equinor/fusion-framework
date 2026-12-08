import { useFrameworkFeature } from '@equinor/fusion-framework-react/feature-flag';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { installEdsColorScheme } from '../install-eds-color-scheme.js';
import { darkModeFeatureKey } from './dark-mode-feature-key.js';
import { PortalAppearanceProvider } from './PortalAppearanceProvider.js';
import { PortalAppearanceToggle } from './PortalAppearanceToggle.js';

vi.mock('@equinor/fusion-framework-react/feature-flag', () => ({
  useFrameworkFeature: vi.fn(),
}));

const preferenceKey = 'fusion-dev-portal:color-scheme';
const setFlag = (enabled: boolean): void => {
  vi.mocked(useFrameworkFeature).mockReturnValue({
    feature: { key: darkModeFeatureKey, enabled },
    toggleFeature: vi.fn(),
    error: null,
  });
};

const appearance = () => (
  <PortalAppearanceProvider doc={document}>
    <PortalAppearanceToggle />
  </PortalAppearanceProvider>
);

let dispose: () => void;

beforeEach(() => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  vi.spyOn(prefersDark, 'matches', 'get').mockReturnValue(true);
  vi.spyOn(window, 'matchMedia').mockReturnValue(prefersDark);
  dispose = installEdsColorScheme();
});

afterEach(() => {
  dispose();
  vi.restoreAllMocks();
  localStorage.removeItem(preferenceKey);
  delete document.documentElement.dataset.colorScheme;
});

it('forces light with the flag off and restores the saved appearance when enabled again', async () => {
  localStorage.setItem(preferenceKey, 'dark');
  setFlag(false);
  const screen = await render(appearance());
  const toggle = (mode: string) =>
    screen.getByRole('button', { name: new RegExp(`^${mode} mode`) });
  const section = screen.getByRole('region', { name: 'Appearance' });
  const scheme = () => document.documentElement.dataset.colorScheme;

  expect(scheme()).toBe('light');
  await expect.element(section).not.toBeInTheDocument();

  setFlag(true);
  await screen.rerender(appearance());
  expect(scheme()).toBe('dark');
  await toggle('Dark').click();
  await expect.element(toggle('System')).toBeVisible();
  await toggle('System').click();
  expect(scheme()).toBe('light');
  await toggle('Light').click();
  expect(scheme()).toBe('dark');

  setFlag(false);
  await screen.rerender(appearance());
  await expect.element(section).not.toBeInTheDocument();
  expect(scheme()).toBe('light');

  setFlag(true);
  await screen.rerender(appearance());
  await expect.element(toggle('Dark')).toBeVisible();
  expect(scheme()).toBe('dark');
  expect(localStorage.getItem(preferenceKey)).toBe('dark');
});

it('hands control back to the system preference when System is selected', async () => {
  localStorage.setItem(preferenceKey, 'dark');
  setFlag(true);
  const screen = await render(appearance());
  expect(document.documentElement.dataset.colorScheme).toBe('dark');

  vi.spyOn(window.matchMedia('(prefers-color-scheme: dark)'), 'matches', 'get').mockReturnValue(
    false,
  );
  await screen.getByRole('button', { name: /^Dark mode/ }).click();
  await expect.element(screen.getByRole('button', { name: /^System mode/ })).toBeVisible();
  await expect.poll(() => document.documentElement.dataset.colorScheme).toBe('light');
  expect(localStorage.getItem(preferenceKey)).toBe('system');
});
