import { Divider, Icon, Typography } from '@equinor/eds-core-react';
import { dark_mode, type IconData, sun } from '@equinor/eds-icons';
import { type ReactElement, useContext, useId } from 'react';
import { styled } from 'styled-components';
import { type Appearance, PortalAppearanceContext } from './portal-appearance-context.js';

// Match the App Portal's half-filled circle for the system preference.
const systemModeIcon: IconData = {
  name: 'system_mode',
  prefix: 'fusion',
  height: '24',
  width: '24',
  svgPathData: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2v16a8 8 0 1 1 0-16Z',
};

const modes = {
  system: { label: 'System mode', icon: systemModeIcon, next: 'light' },
  light: { label: 'Light mode', icon: sun, next: 'dark' },
  dark: { label: 'Dark mode', icon: dark_mode, next: 'system' },
} satisfies Record<Appearance, { label: string; icon: IconData; next: Appearance }>;

const AppearanceHeading = styled(Typography)`
  padding-block-start: var(--eds-spacing-vertical-xs);
`;

const AppearanceButton = styled.button`
  display: flex;
  align-items: center;
  gap: var(--eds-spacing-horizontal-md);
  width: 100%;
  min-height: 44px;
  padding: var(--eds-spacing-vertical-xs) 0;
  border: 1px solid transparent;
  background: none;
  color: var(--eds-color-text-link);
  text-align: start;
  cursor: pointer;

  &:hover {
    background: var(--eds-color-bg-accent-fill-muted-default);
    color: var(--eds-color-text-accent-strong);
    border-radius: var(--eds-spacing-border-radius-rounded);
  }

  &:focus-visible {
    outline: 2px dashed var(--eds-color-border-focus);
    outline-offset: 3px;
  }

  & > svg {
    flex-shrink: 0;
    color: var(--eds-color-text-subtle);
  }
`;

/**
 * Cycles the colour scheme in the same order and style as the App Portal account settings.
 *
 * @returns An Appearance section, or `null` while the dark-mode preview is off.
 */
export function PortalAppearanceToggle(): ReactElement | null {
  const settings = useContext(PortalAppearanceContext);
  const id = useId();
  // While light is forced, advertising an appearance choice would be misleading.
  if (!settings) return null;
  const { label, icon, next } = modes[settings.appearance];

  return (
    <>
      <Divider />
      <section aria-labelledby={id}>
        <AppearanceHeading id={id} variant="h6">
          Appearance
        </AppearanceHeading>
        <AppearanceButton
          type="button"
          aria-label={`${label}; switch to ${modes[next].label}`}
          onClick={() => settings.selectAppearance(next)}
        >
          <Icon data={icon} scale={40} aria-hidden="true" />
          <Typography as="span" variant="body_short">
            {label}
          </Typography>
        </AppearanceButton>
      </section>
    </>
  );
}
