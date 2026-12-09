import { createContext } from 'react';

/** A browser preference or an explicit light or dark override. */
export type Appearance = 'light' | 'dark' | 'system';

/** Exposes appearance settings only while the dark-mode feature flag is enabled. */
export const PortalAppearanceContext = createContext<{
  appearance: Appearance;
  selectAppearance: (appearance: Appearance) => void;
} | null>(null);
