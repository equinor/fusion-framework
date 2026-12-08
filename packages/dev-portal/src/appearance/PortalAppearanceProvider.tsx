import { type ReactElement, type ReactNode, useLayoutEffect, useState } from 'react';
import { useFrameworkFeature } from '@equinor/fusion-framework-react/feature-flag';
import { darkModeFeatureKey } from './dark-mode-feature-key.js';
import { type Appearance, PortalAppearanceContext } from './portal-appearance-context.js';

const preferenceKey = 'fusion-dev-portal:color-scheme';

const isAppearance = (value: string | null): value is Appearance =>
  value === 'light' || value === 'dark' || value === 'system';

const readAppearance = (doc: Document): Appearance => {
  try {
    const value = doc.defaultView?.localStorage.getItem(preferenceKey) ?? null;
    return isAppearance(value) ? value : 'system';
  } catch (error) {
    console.warn('Could not read the Dev Portal appearance preference', error);
    return 'system';
  }
};

/**
 * Applies the saved appearance only while dark mode is enabled. Turning the flag off forces
 * light without discarding the preference, so it can be restored when dark mode returns.
 *
 * @param props - The portal document and children that can access the appearance setting.
 * @returns The portal subtree with the current appearance controls available when enabled.
 */
export function PortalAppearanceProvider({
  doc,
  children,
}: {
  doc: Document;
  children: ReactNode;
}): ReactElement {
  const { feature, error } = useFrameworkFeature(darkModeFeatureKey);
  const hasError = error !== null && error !== undefined;
  const enabled = feature?.enabled === true && !hasError;
  const [appearance, setAppearance] = useState(() => readAppearance(doc));

  useLayoutEffect(() => {
    // An unavailable flag keeps the preview off rather than applying a stored dark scheme.
    if (hasError) console.warn('Could not read the Dev Portal dark-mode flag', error);
    const root = doc.documentElement;
    const scheme = enabled ? appearance : 'light';
    // Removing the explicit choice hands system preference tracking back to the EDS installer.
    if (scheme === 'system') delete root.dataset.colorScheme;
    else root.dataset.colorScheme = scheme;
  }, [appearance, doc, enabled, error, hasError]);

  const selectAppearance = (value: Appearance): void => {
    setAppearance(value);
    try {
      doc.defaultView?.localStorage.setItem(preferenceKey, value);
    } catch (error) {
      // A blocked storage write should not undo the appearance selected for this page.
      console.warn('Could not save the Dev Portal appearance preference', error);
    }
  };

  return (
    <PortalAppearanceContext value={enabled ? { appearance, selectAppearance } : null}>
      {children}
    </PortalAppearanceContext>
  );
}
