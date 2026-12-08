/** A top-level navigation bar link. */
export interface NavItem {
  text: string;
  link: string;
  matchPrefixes?: readonly string[];
}

/** A sidebar link or collapsible section. */
export interface SidebarItem {
  text: string;
  link?: string;
  children?: readonly SidebarItem[];
}

/** An external Fusion ecosystem link. */
export interface EcosystemLink {
  text: string;
  href: string;
  description: string;
  host: string;
}

/** External Fusion ecosystem sites surfaced in header, footer, and home page. */
export const ecosystemLinks: readonly EcosystemLink[] = [
  {
    text: 'Fusion Docs',
    href: 'https://docs.fusion.equinor.com/',
    description: 'Platform guides, portal concepts, and Equinor Fusion ecosystem documentation.',
    host: 'docs.fusion.equinor.com',
  },
  {
    text: 'Fusion Components',
    href: 'https://equinor.github.io/fusion-components/',
    description: 'EDS v2 Lit web components and design tokens powering Fusion apps.',
    host: 'equinor.github.io/fusion-components',
  },
  {
    text: 'Fusion Slides',
    href: 'https://slides.fusion.equinor.com/',
    description: 'Architecture talks, workshops, and technical presentations from the Fusion team.',
    host: 'slides.fusion.equinor.com',
  },
];

/** Top-level header navigation links (`Discover`, `Build`, `Engage`). */
export const headerNav: readonly NavItem[] = [
  {
    text: 'Discover',
    link: '/discover/',
    matchPrefixes: ['/discover/', '/cookbooks/'],
  },
  {
    text: 'Build',
    link: '/build/',
    matchPrefixes: ['/build/', '/packages/', '/guide/', '/modules/', '/cli/', '/plugins/'],
  },
  {
    text: 'Engage',
    link: '/engage/',
    matchPrefixes: ['/engage/', '/contributing/'],
  },
];

/** Top-level docs sections used for breadcrumb roots. */
export const navbar: readonly NavItem[] = [
  { text: 'Packages', link: '/build/' },
  { text: 'Guide', link: '/guide/app/' },
  { text: 'Cookbooks', link: '/cookbooks/' },
  { text: 'Modules', link: '/modules/' },
  { text: 'Plugins', link: '/plugins/' },
  { text: 'CLI', link: '/cli/' },
  { text: 'Contributing', link: '/contributing/' },
];

/** Section-scoped sidebar trees keyed by leading URL prefix. */
export const sidebarConfig: Readonly<Record<string, readonly SidebarItem[]>> = {
  '/guide/': [
    {
      text: 'App',
      link: '/guide/app/',
      children: [
        { text: 'Overview', link: '/guide/app/' },
        { text: 'Authentication', link: '/guide/app/docs/msal/' },
        { text: 'Roles V2 Adoption', link: '/guide/app/docs/roles-v2-adoption-guide/' },
        { text: 'Routing', link: '/guide/app/docs/routing/' },
      ],
    },
    {
      text: 'Portal',
      children: [{ text: 'Widget', link: '/guide/portal/widget/' }],
    },
    { text: 'Dev Server', link: '/cli/docs/dev-server/' },
    { text: 'Linting', link: '/guide/linting/' },
    {
      text: 'Testing',
      link: '/guide/testing/',
      children: [
        { text: 'Overview', link: '/guide/testing/' },
        { text: 'Getting started', link: '/guide/testing/getting-started/' },
        { text: 'Configuration', link: '/guide/testing/configuration/' },
        { text: 'Advanced', link: '/guide/testing/advanced/' },
        { text: 'Mocking', link: '/guide/testing/mocking/' },
        { text: 'Troubleshooting', link: '/guide/testing/troubleshooting/' },
        {
          text: 'References',
          children: [
            { text: 'Choose a testing layer', link: '/guide/testing/reference/choosing-a-layer/' },
            { text: 'Framework', link: '/guide/testing/reference/framework/' },
            { text: 'Framework design', link: '/guide/testing/reference/framework-design/' },
            { text: 'Framework API', link: '/guide/testing/reference/framework-api/' },
            { text: 'App', link: '/guide/testing/reference/app/' },
            {
              text: 'Extending framework mocks',
              link: '/guide/testing/reference/testing-extending/',
            },
            { text: 'Vitest plugin', link: '/guide/testing/reference/vitest-plugin/' },
            { text: 'OpenAPI mock', link: '/guide/testing/reference/openapi-mock/' },
            { text: 'Mock server', link: '/guide/testing/reference/mock-server/' },
            {
              text: 'Mock server with Playwright',
              link: '/guide/testing/reference/mock-server-playwright/',
            },
          ],
        },
      ],
    },
    { text: 'Setup', link: '/guide/setup/' },
    { text: 'Cookbooks', link: '/cookbooks/' },
    {
      text: 'AG Grid',
      link: '/guide/ag-grid/ag-grid/',
      children: [
        { text: 'AG Grid', link: '/guide/ag-grid/ag-grid/' },
        { text: 'AG Charts', link: '/guide/ag-grid/ag-charts/' },
      ],
    },
  ],
  '/cookbooks/': [
    {
      text: 'Cookbooks',
      link: '/cookbooks/',
      children: [
        {
          text: 'React Applications',
          children: [
            { text: 'AG Grid', link: '/cookbooks/react-app-ag-grid/' },
            { text: 'App Loader', link: '/cookbooks/react-app-apploader/' },
            { text: 'Assets', link: '/cookbooks/react-app-assets/' },
            { text: 'Basic React App', link: '/cookbooks/react-app-basic/' },
            { text: 'Bookmarks', link: '/cookbooks/react-app-bookmark/' },
            { text: 'Bookmarks Advanced', link: '/cookbooks/react-app-bookmark-advanced/' },
            { text: 'Charts', link: '/cookbooks/react-app-charts/' },
            { text: 'Context', link: '/cookbooks/react-app-context/' },
            { text: 'Custom Error Handling', link: '/cookbooks/react-app-context-custom-error/' },
            { text: 'Custom Modules', link: '/cookbooks/react-app-module/' },
            { text: 'Environment Variables', link: '/cookbooks/react-app-environment-variables/' },
            { text: 'Diagnose with Aspire', link: '/cookbooks/react-app-dev-server-telemetry/' },
            { text: 'Feature Flags', link: '/cookbooks/react-app-feature-flag/' },
            { text: 'MSAL Authentication', link: '/cookbooks/react-app-msal/' },
            { text: 'Mock Server with Playwright', link: '/cookbooks/react-app-mock-playwright/' },
            { text: 'People Service', link: '/cookbooks/react-app-people/' },
            { text: 'Roles', link: '/cookbooks/react-app-roles/' },
            { text: 'Router', link: '/cookbooks/react-app-router/' },
            { text: 'Legacy Router', link: '/cookbooks/react-app-router-legacy/' },
            { text: 'Settings', link: '/cookbooks/react-app-settings/' },
            { text: 'State', link: '/cookbooks/react-app-state/' },
            { text: 'Styling', link: '/cookbooks/react-app-styling/' },
          ],
        },
        {
          text: 'Other Examples',
          children: [
            { text: 'Portal', link: '/cookbooks/app-portal/' },
            { text: 'Portal Analytics', link: '/cookbooks/portal-analytics/' },
            { text: 'PoC Portal', link: '/cookbooks/poc-portal/' },
            { text: 'Vanilla JavaScript', link: '/cookbooks/app-vanilla/' },
          ],
        },
      ],
    },
  ],
  '/cli/': [
    {
      text: 'CLI',
      link: '/cli/',
      children: [
        { text: 'Creating Apps', link: '/cli/docs/creating-apps/' },
        { text: 'Authentication', link: '/cli/docs/auth/' },
        { text: 'Application', link: '/cli/docs/application/' },
        { text: 'Vite SPA Plugin', link: '/cli/docs/vite-spa/' },
        { text: 'Portal', link: '/cli/docs/portal/' },
        {
          text: 'Dev Server',
          children: [
            { text: 'Overview', link: '/cli/docs/dev-server/' },
            { text: 'Getting started', link: '/cli/docs/dev-server/getting-started/' },
            { text: 'Configuration', link: '/cli/docs/dev-server/configuration/' },
            { text: 'Mock services', link: '/cli/docs/dev-server/mocking/' },
            { text: 'Mock server command', link: '/cli/docs/dev-server/mock-server/' },
            { text: 'Advanced', link: '/cli/docs/dev-server/advanced/' },
            { text: 'Troubleshooting', link: '/cli/docs/dev-server/troubleshooting/' },
          ],
        },
        {
          text: 'Migration',
          children: [{ text: 'v10 to v11', link: '/cli/docs/migration-v10-to-v11/' }],
        },
      ],
    },
  ],
  '/contributing/': [
    {
      text: 'Contributing',
      link: '/contributing/',
      children: [
        {
          text: 'Development',
          children: [
            { text: 'Getting Started', link: '/contributing/development/' },
            { text: 'Code Standards', link: '/contributing/code-standards/' },
            { text: 'Git Workflow', link: '/contributing/git-workflow/' },
          ],
        },
        {
          text: 'Code Quality',
          children: [
            { text: 'Conventional Commits', link: '/contributing/conventional-commits/' },
            { text: 'Changesets', link: '/contributing/changeset/' },
            { text: 'Self Review', link: '/contributing/self-review/' },
          ],
        },
        {
          text: 'Process',
          children: [
            { text: 'Code Review', link: '/contributing/reviewing/' },
            { text: 'Cookbooks', link: '/contributing/cookbooks/' },
            { text: 'Documentation', link: '/contributing/documentation/' },
            { text: 'Repository guide', link: '/contributing/repository/' },
            { text: 'Code of Conduct', link: '/contributing/code-of-conduct/' },
          ],
        },
      ],
    },
  ],
  '/modules/': [
    {
      text: 'Core Concepts',
      link: '/modules/module/',
      children: [
        { text: 'Intro', link: '/modules/' },
        { text: 'Concepts', link: '/modules/module/docs/concepts/' },
        { text: 'Lifecycle', link: '/modules/module/docs/lifecycle/' },
        { text: 'Configuration', link: '/modules/module/docs/configuration/' },
        { text: 'Cross-Module Dependencies', link: '/modules/module/docs/cross-module-deps/' },
        { text: 'Events', link: '/modules/module/docs/events/' },
        { text: 'Authoring Modules', link: '/modules/module/docs/authoring-modules/' },
        { text: 'Common Mistakes', link: '/modules/module/docs/common-mistakes/' },
      ],
    },
    { text: 'AG Grid', link: '/modules/ag-grid/' },
    { text: 'AI', link: '/modules/ai/' },
    {
      text: 'Analytics',
      link: '/modules/analytics/',
      children: [
        { text: 'Module', link: '/modules/analytics/' },
        { text: 'React', link: '/modules/analytics/react/' },
        { text: 'Adapters', link: '/modules/analytics/docs/adapters/' },
        { text: 'Collectors', link: '/modules/analytics/docs/collectors/' },
        { text: 'Tracking Events Manually', link: '/modules/analytics/docs/tracking-events/' },
        { text: 'Testing', link: '/modules/analytics/docs/testing/' },
      ],
    },
    { text: 'App', link: '/modules/app/' },
    {
      text: 'Authentication',
      children: [
        {
          text: 'Browser',
          link: '/modules/auth/msal/',
          children: [
            { text: 'Overview', link: '/modules/auth/msal/' },
            { text: 'Testing', link: '/modules/auth/msal/docs/testing/' },
            { text: 'API reference', link: '/modules/auth/msal/docs/api-reference/' },
            { text: 'Auth code flow', link: '/modules/auth/msal/docs/auth-code-flow/' },
            { text: 'Version management', link: '/modules/auth/msal/docs/version-management/' },
            { text: 'Migration v2 to v4', link: '/modules/auth/msal/docs/migration-v2-to-v4/' },
            { text: 'Troubleshooting', link: '/modules/auth/msal/docs/troubleshooting/' },
          ],
        },
        { text: 'NodeJS (Azure Identity)', link: '/modules/auth/azure-identity/' },
        { text: 'NodeJS (MSAL - legacy)', link: '/modules/auth/msal-node/' },
      ],
    },
    { text: 'Bookmark', link: '/modules/bookmark/' },
    {
      text: 'Context',
      link: '/modules/context/',
      children: [
        { text: 'Overview', link: '/modules/context/' },
        { text: 'Data model', link: '/modules/context/docs/data-model/' },
        { text: 'Lifecycle', link: '/modules/context/docs/lifecycle/' },
        { text: 'Recipes', link: '/modules/context/docs/recipes/' },
        { text: 'Testing', link: '/modules/context/#testing' },
      ],
    },
    {
      text: 'Event',
      link: '/modules/event/',
      children: [
        { text: 'Module', link: '/modules/event/' },
        { text: 'Configuration', link: '/modules/event/docs/configuration/' },
        { text: 'Observable Patterns', link: '/modules/event/docs/observable-patterns/' },
        { text: 'Lifecycle', link: '/modules/event/docs/lifecycle/' },
        { text: 'Testing', link: '/modules/event/docs/testing/' },
      ],
    },
    {
      text: 'Feature flag',
      link: '/modules/feature-flag/module/',
      children: [
        { text: 'Module', link: '/modules/feature-flag/module/' },
        { text: 'React', link: '/modules/feature-flag/react/' },
      ],
    },
    {
      text: 'HTTP',
      link: '/modules/http/',
      children: [
        { text: 'Overview', link: '/modules/http/' },
        { text: 'Client Configuration', link: '/modules/http/docs/client-configuration/' },
        { text: 'Observable Patterns', link: '/modules/http/docs/observable-patterns/' },
        { text: 'Selectors And Handlers', link: '/modules/http/docs/selectors-and-handlers/' },
        { text: 'Server-Sent Events', link: '/modules/http/docs/server-sent-events/' },
        { text: 'Testing', link: '/modules/http/docs/testing/' },
      ],
    },
    { text: 'Navigation', link: '/modules/navigation/' },
    {
      text: 'React',
      children: [
        {
          text: 'Router',
          link: '/modules/react/router/',
          children: [
            { text: 'Getting Started', link: '/modules/react/router/getting-started/' },
            { text: 'Route Modules and Context', link: '/modules/react/router/route-contract/' },
            { text: 'Route Middleware', link: '/modules/react/router/middleware/' },
            { text: 'Role-gated Routes', link: '/modules/react/router/require-roles/' },
            { text: 'Manifest Sitemaps', link: '/modules/react/router/route-sitemap/' },
            { text: 'Migration Guide', link: '/modules/react/router/migration/' },
            { text: 'Interop Entry Point', link: '/modules/react/router/interop/' },
          ],
        },
        { text: 'Event', link: '/modules/react/event/' },
      ],
    },
    { text: 'Roles', link: '/modules/roles/' },
    {
      text: 'Service Discovery',
      link: '/modules/service-discovery/',
      children: [
        { text: 'Overview', link: '/modules/service-discovery/' },
        { text: 'Testing', link: '/modules/service-discovery/docs/testing/' },
        { text: 'Configuration', link: '/modules/service-discovery/docs/configuration/' },
        { text: 'Session overrides', link: '/modules/service-discovery/docs/session-overrides/' },
        { text: 'API reference', link: '/modules/service-discovery/docs/api-reference/' },
      ],
    },
    {
      text: 'Services',
      link: '/modules/services/',
      children: [
        { text: 'Module', link: '/modules/services/' },
        { text: 'Context', link: '/modules/services/context/' },
        { text: 'Bookmarks', link: '/modules/services/bookmarks/' },
      ],
    },
    { text: 'SignalR', link: '/modules/signalr/' },
    {
      text: 'State',
      link: '/modules/state/',
      children: [
        { text: 'Overview', link: '/modules/state/' },
        { text: 'Usage & Error Handling', link: '/modules/state/docs/usage/' },
        { text: 'Storage', link: '/modules/state/docs/storage/' },
        { text: 'Events', link: '/modules/state/docs/events/' },
        { text: 'API Reference', link: '/modules/state/docs/api-reference/' },
        { text: 'Performance', link: '/modules/state/docs/performance/' },
      ],
    },
    {
      text: 'Telemetry',
      link: '/modules/telemetry/',
      children: [
        { text: 'Operational telemetry', link: '/modules/telemetry/operational-telemetry/' },
      ],
    },
    { text: 'Widget', link: '/modules/widget/' },
  ],
  '/plugins/': [
    { text: 'Plugins', link: '/plugins/' },
    { text: 'Context Navigation', link: '/plugins/context-navigation/' },
  ],
};

/**
 * Selects the sidebar tree matching a site-relative route (without base prefix).
 * @param route - Current site-relative route (e.g. `/modules/http/`).
 * @param fallbackItems - Optional fallback sidebar items for auto-discovered routes (e.g. `/packages/`).
 * @returns Matching sidebar items, or `fallbackItems` / an empty array when no section matches.
 */
export const getSidebarForRoute = (
  route: string,
  fallbackItems: readonly SidebarItem[] = [],
): readonly SidebarItem[] => {
  const normalized = route.startsWith('/') ? route : `/${route}`;
  for (const [prefix, items] of Object.entries(sidebarConfig)) {
    if (normalized.startsWith(prefix)) {
      return items;
    }
  }
  return fallbackItems;
};

/** A flat navigation link used for breadcrumbs and previous/next page links. */
export interface PageLink {
  text: string;
  link: string;
}

/**
 * Flattens a sidebar tree into an ordered list of unique page links (ignoring hash-only links).
 * @param items - Sidebar items to traverse.
 * @returns Deduplicated ordered list of page links.
 */
const flattenSidebarLinks = (items: readonly SidebarItem[]): PageLink[] => {
  const seen = new Set<string>();
  const flat: PageLink[] = [];
  const visit = (nodes: readonly SidebarItem[]): void => {
    for (const node of nodes) {
      if (node.link && !node.link.includes('#') && !seen.has(node.link)) {
        seen.add(node.link);
        flat.push({ text: node.text, link: node.link });
      }
      if (node.children) {
        visit(node.children);
      }
    }
  };
  visit(items);
  return flat;
};

/**
 * Returns the previous and next page links for a route within its sidebar section.
 * @param route - Current site-relative route.
 * @param fallbackItems - Optional fallback sidebar items for auto-discovered routes.
 * @returns Adjacent `prev` and `next` links, or `undefined` at section boundaries.
 */
export const getPrevNextLinks = (
  route: string,
  fallbackItems: readonly SidebarItem[] = [],
): { prev?: PageLink; next?: PageLink } => {
  const flat = flattenSidebarLinks(getSidebarForRoute(route, fallbackItems));
  const index = flat.findIndex((item) => item.link === route);
  if (index === -1) {
    return {};
  }
  return {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index < flat.length - 1 ? flat[index + 1] : undefined,
  };
};

/**
 * Builds breadcrumb trail segments from the top-level navbar section and sidebar hierarchy.
 * @param route - Current site-relative route.
 * @param fallbackItems - Optional fallback sidebar items for auto-discovered routes.
 * @returns Ordered breadcrumb entries ending at the parent section (or current page).
 */
export const getBreadcrumbs = (
  route: string,
  fallbackItems: readonly SidebarItem[] = [],
): readonly PageLink[] => {
  const normalized = route.startsWith('/') ? route : `/${route}`;
  const section = normalized.startsWith('/packages/')
    ? { text: 'Build', link: '/build/' }
    : navbar.find((item) => {
        const prefix = `/${item.link.split('/').filter(Boolean)[0]}/`;
        return normalized.startsWith(prefix);
      });
  const trail: PageLink[] = [];
  if (section) {
    trail.push({ text: section.text, link: section.link });
  }

  const findPath = (items: readonly SidebarItem[], acc: PageLink[]): PageLink[] | undefined => {
    for (const item of items) {
      const entry =
        item.link && !item.link.includes('#') ? { text: item.text, link: item.link } : undefined;
      const nextAcc = entry ? [...acc, entry] : acc;
      if (item.link === normalized) {
        return nextAcc;
      }
      if (item.children) {
        const found = findPath(item.children, nextAcc);
        if (found) {
          return found;
        }
      }
    }
    return undefined;
  };

  const nested = findPath(getSidebarForRoute(normalized, fallbackItems), []);
  if (nested) {
    for (const crumb of nested) {
      if (!trail.some((existing) => existing.link === crumb.link)) {
        trail.push(crumb);
      }
    }
  }
  return trail;
};
