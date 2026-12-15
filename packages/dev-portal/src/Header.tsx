import { useCallback, useId, useState } from 'react';
import { ContextSelector } from './ContextSelector/index.js';
import { FusionLogo } from './FusionLogo.js';

import { styled } from 'styled-components';
import { add, menu, tag } from '@equinor/eds-icons';
import { Icon, TopBar } from '@equinor/eds-core-react';
Icon.add({ menu, add, tag });

import { useCurrentUser } from '@equinor/fusion-framework-react/hooks';
import { useCurrentApp, useCurrentAppModule } from '@equinor/fusion-framework-react/app';

import type { BookmarkModule } from '@equinor/fusion-framework-react-module-bookmark';

import { BookmarkProvider } from '@equinor/fusion-framework-react-components-bookmark';

import PersonAvatarElement from '@equinor/fusion-wc-person/avatar';
PersonAvatarElement; // Register the custom element - prevent tree-shaking

import { PersonSideSheet } from './PersonSideSheet/index.js';

import { BookmarkSideSheet } from './BookmarkSideSheet.js';

import { HelpSideSheet } from './HelpSideSheet/index.js';

import { HeaderActions } from './HeaderActions.js';

const Styled = {
  // Classic TopBar hard-codes light colours; map it to scheme-aware EDS tokens.
  // Light mode uses the neutral canvas token to match classic TopBar's subtle divider,
  // while dark mode keeps the subtle border token so the edge stays visible against the dark canvas.
  TopBar: styled(TopBar)`
        background: var(--eds-color-bg-neutral-surface);
        border-bottom-color: var(--eds-color-bg-neutral-canvas);
        color: var(--eds-color-text-neutral-strong);

        html[data-color-scheme='dark'] & {
            border-bottom-color: var(--eds-color-border-neutral-subtle);
        }
    `,
  Title: styled.div`
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 1rem;
        font-weight: 500;
    `,
};

/**
 * Portal top bar header containing the Fusion logo, context selector, and action buttons.
 *
 * Composes the bookmark provider with the current app and user so bookmark
 * and person side sheets can operate in context, and hosts the help side
 * sheet that opens when an app calls `useHelpCenter()`. Provides the sticky top bar
 * layout used across all portal pages.
 */
export const Header = () => {
  const currentUser = useCurrentUser();
  const topBarId = useId();
  const [isPersonSheetOpen, setIsPersonSheetOpen] = useState(false);

  const [isBookmarkOpen, setIsBookmarkOpen] = useState(false);
  const onBookmarkClose = useCallback(() => {
    setIsBookmarkOpen(false);
  }, []);

  const { currentApp } = useCurrentApp();

  const { module: bookmarkProvider } = useCurrentAppModule<BookmarkModule>('bookmark');

  return (
    <BookmarkProvider
      provider={bookmarkProvider ?? undefined}
      currentApp={
        currentApp
          ? { appKey: currentApp.appKey, name: currentApp.manifest?.displayName }
          : undefined
      }
      currentUser={
        currentUser ? { id: currentUser.localAccountId, name: currentUser.name } : undefined
      }
    >
      <Styled.TopBar id={topBarId} sticky={false} style={{ padding: '0 1em', height: 48 }}>
        <TopBar.Header>
          <Styled.Title>
            <FusionLogo />
            <span>Fusion Framework CLI</span>
          </Styled.Title>
        </TopBar.Header>
        <HeaderActions
          userAzureId={currentUser?.localAccountId}
          toggleBookmark={setIsBookmarkOpen}
          togglePerson={setIsPersonSheetOpen}
        />
        <TopBar.CustomContent>
          <ContextSelector />
        </TopBar.CustomContent>
        {/* since buttons are 40px but have 48px click bounds */}
      </Styled.TopBar>
      <BookmarkSideSheet isOpen={isBookmarkOpen} onClose={onBookmarkClose} />
      <PersonSideSheet
        azureId={currentUser?.localAccountId}
        isOpen={isPersonSheetOpen}
        onClose={() => setIsPersonSheetOpen(!isPersonSheetOpen)}
      />
      <HelpSideSheet />
    </BookmarkProvider>
  );
};
