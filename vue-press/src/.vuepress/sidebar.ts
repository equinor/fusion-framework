import { sidebar } from 'vuepress-theme-hope';

export default sidebar({
  '/guide/': [
    {
      text: 'App',
      prefix: '/guide/',
      children: [
        'app/',
        {
          text: 'Authentication',
          link: 'app/docs/msal.md',
        },
        {
          text: 'Roles V2 Adoption',
          link: 'app/docs/roles-v2-adoption-guide.md',
        },
        {
          text: 'Routing',
          link: 'app/docs/routing.md',
        },
        // 'app/getting-started',
        // {
        //   text: 'Cookbooks',
        //   link: 'app/cookbooks.md',
        //   prefix: 'app',
        //   children: [
        //     {
        //       text: 'AG-Grid',
        //       link: 'ag-grid.md',
        //     },
        //   ],
        // },
        // 'app/settings',
        // 'app/feature-flag',
        // 'app/people',
        // 'app/legacy',
        // 'app/tips_and_tricks',
        // 'app/widget',
      ],
    },
    {
      text: 'Portal',
      prefix: '/guide/portal',
      children: ['widget/'],
    },
    {
      text: 'Dev Server',
      link: '/cli/docs/dev-server.md',
    },
    {
      text: 'Linting',
      link: '/guide/linting.md',
    },
    {
      text: 'Testing',
      prefix: '/guide/testing/',
      children: [
        {
          text: 'Overview',
          link: '',
        },
        {
          text: 'Getting started',
          link: 'getting-started.md',
        },
        {
          text: 'Configuration',
          link: 'configuration.md',
        },
        {
          text: 'Advanced',
          link: 'advanced.md',
        },
        {
          text: 'Mocking',
          link: 'mocking/',
        },
        {
          text: 'Troubleshooting',
          link: 'troubleshooting.md',
        },
        {
          text: 'References',
          prefix: 'reference/',
          children: [
            {
              text: 'Choose a testing layer',
              link: 'choosing-a-layer.md',
            },
            {
              text: 'Framework',
              link: 'framework.md',
            },
            {
              text: 'Framework design',
              link: 'framework-design.md',
            },
            {
              text: 'Framework API',
              link: 'framework-api.md',
            },
            {
              text: 'App',
              link: 'app.md',
            },
            {
              text: 'Extending framework mocks',
              link: 'testing-extending.md',
            },
            {
              text: 'Vitest plugin',
              link: 'vitest-plugin.md',
            },
            {
              text: 'OpenAPI mock',
              link: 'openapi-mock.md',
            },
            {
              text: 'Mock server',
              link: 'mock-server.md',
            },
            {
              text: 'Mock server with Playwright',
              link: 'mock-server-playwright.md',
            },
          ],
        },
      ],
    },
    {
      text: 'Setup',
      link: '/guide/setup.md',
    },
    {
      text: 'Cookbooks',
      link: '/cookbooks/index.md',
    },
    {
      text: "AG Grid",
      link: 'ag-grid/ag-grid.md',
      children: [
        {
          text: 'AG Grid',
          link: 'ag-grid/ag-grid.md',
        },
        {
          text: 'AG Charts',
          link: 'ag-grid/ag-charts.md',
        },
      ]
    }
  ],
  '/cookbooks/': [
    {
      text: 'Cookbooks',
      link: 'index.md',
      children: [
        {
          text: 'React Applications',
          children: [
            {
              text: 'AG Grid',
              link: 'react-app-ag-grid.md',
            },
            {
              text: 'App Loader',
              link: 'react-app-apploader.md',
            },
            {
              text: 'Assets',
              link: 'react-app-assets.md',
            },
            {
              text: 'Basic React App',
              link: 'react-app-basic.md',
            },
            {
              text: 'Bookmarks',
              link: 'react-app-bookmark.md',
            },
            {
              text: 'Bookmarks Advanced',
              link: 'react-app-bookmark-advanced.md',
            },
            {
              text: 'Charts',
              link: 'react-app-charts.md',
            },
            {
              text: 'Context',
              link: 'react-app-context.md',
            },
            {
              text: 'Custom Error Handling',
              link: 'react-app-context-custom-error.md',
            },
            {
              text: 'Custom Modules',
              link: 'react-app-module.md',
            },
            {
              text: 'Environment Variables',
              link: 'react-app-environment-variables.md',
            },
            {
              text: 'Diagnose with Aspire',
              link: 'react-app-dev-server-telemetry.md',
            },
            {
              text: 'Feature Flags',
              link: 'react-app-feature-flag.md',
            },
            {
              text: 'MSAL Authentication',
              link: 'react-app-msal.md',
            },
            {
              text: 'Mock Server with Playwright',
              link: 'react-app-mock-playwright.md',
            },
            {
              text: 'People Service',
              link: 'react-app-people.md',
            },
            {
              text: 'Roles',
              link: 'react-app-roles.md',
            },
            {
              text: 'Router',
              link: 'react-app-router.md',
            },
            {
              text: 'Legacy Router',
              link: 'react-app-router-legacy.md',
            },
            {
              text: 'Settings',
              link: 'react-app-settings.md',
            },
            {
              text: 'State',
              link: 'react-app-state.md',
            },
            {
              text: 'Styling',
              link: 'react-app-styling.md',
            },
          ],
        },
        {
          text: 'Other Examples',
          children: [
            {
              text: 'Portal',
              link: 'app-portal.md',
            },
            {
              text: 'Portal Analytics',
              link: 'portal-analytics.md',
            },
            {
              text: 'PoC Portal',
              link: 'poc-portal.md',
            },
            {
              text: 'Vanilla JavaScript',
              link: 'app-vanilla.md',
            },
          ],
        },
      ],
    },
  ],
  '/cli/': [
    {
      text: 'CLI',
      link: 'README.md',
      children: [
        {
          text: 'Creating Apps',
          link: 'docs/creating-apps.md',
        },
        {
          text: 'Authentication',
          link: 'docs/auth.md',
        },
        {
          text: 'Application',
          link: 'docs/application.md',
        },
        {
          text: 'Vite SPA Plugin',
          link: 'docs/vite-spa.md',
        },
        {
          text: 'Portal',
          link: 'docs/portal.md',
        },
        {
          text: 'Dev Server',
          prefix: 'docs/',
          children: [
            {
              text: 'Overview',
              link: 'dev-server.md',
            },
            {
              text: 'Getting started',
              link: 'dev-server/getting-started.md',
            },
            {
              text: 'Configuration',
              link: 'dev-server/configuration.md',
            },
            {
              text: 'Mock services',
              link: 'dev-server/mocking.md',
            },
            {
              text: 'Mock server command',
              link: 'dev-server/mock-server.md',
            },
            {
              text: 'Advanced',
              link: 'dev-server/advanced.md',
            },
            {
              text: 'Troubleshooting',
              link: 'dev-server/troubleshooting.md',
            },
          ],
        },
        {
          text: 'Migration',
          children: [
            {
              text: 'v10 to v11',
              link: 'docs/migration-v10-to-v11.md',
            }
          ]
        }
      ],
    },
  ],
  '/contributing/': [
    {
      text: 'Contributing',
      link: 'README.md',
      children: [
        {
          text: 'Development',
          children: [
            {
              text: 'Getting Started',
              link: 'development.md',
            },
            {
              text: 'Code Standards',
              link: 'code-standards.md',
            },
            {
              text: 'Git Workflow',
              link: 'git-workflow.md',
            },
          ],
        },
        {
          text: 'Code Quality',
          children: [
            {
              text: 'Conventional Commits',
              link: 'conventional-commits.md',
            },
            {
              text: 'Changesets',
              link: 'changeset.md',
            },
            {
              text: 'Self Review',
              link: 'self-review.md',
            },
          ],
        },
        {
          text: 'Process',
          children: [
            {
              text: 'Code Review',
              link: 'reviewing.md',
            },
            {
              text: 'Cookbooks',
              link: 'cookbooks.md',
            },
            {
              text: 'Documentation',
              link: 'documentation.md',
            },
            {
              text: 'Repository guide',
              link: 'repository.md',
            },
            {
              text: 'Code of Conduct',
              link: 'code-of-conduct.md',
            },
          ],
        },
      ],
    },
  ],
  '/modules/': [
    {
      text: 'Core Concepts',
      link: 'module/',
      children: [
        {
          text: 'Intro',
          link: '',
        },
        {
          text: 'Concepts',
          link: 'module/docs/concepts.md',
        },
        {
          text: 'Lifecycle',
          link: 'module/docs/lifecycle.md',
        },
        {
          text: 'Configuration',
          link: 'module/docs/configuration.md',
        },
        {
          text: 'Cross-Module Dependencies',
          link: 'module/docs/cross-module-deps.md',
        },
        {
          text: 'Events',
          link: 'module/docs/events.md',
        },
        {
          text: 'Authoring Modules',
          link: 'module/docs/authoring-modules.md',
        },
        {
          text: 'Common Mistakes',
          link: 'module/docs/common-mistakes.md',
        },
      ],
    },
    'ag-grid/',
    {
      text: 'Analytics',
      prefix: 'analytics/',
      link: 'analytics/',
      children: [
        {
          text: 'module',
          link: 'README.md',
        },
        {
          text: 'React',
          link: 'react.md',
        },
        {
          text: 'Adapters',
          link: 'docs/adapters.md',
        },
        {
          text: 'Collectors',
          link: 'docs/collectors.md',
        },
        {
          text: 'Tracking Events Manually',
          link: 'docs/tracking-events.md',
        },
        {
          text: 'Testing',
          link: 'docs/testing.md',
        },
      ],
    },
    'app/',
    {
      text: 'Authentication',
      prefix: 'auth/',
      children: [
        {
          text: 'Browser',
          prefix: 'msal/',
          link: 'msal/',
          children: [
            {
              text: 'Overview',
              link: '',
            },
            {
              text: 'Testing',
              link: 'docs/testing.md',
            },
            {
              text: 'API reference',
              link: 'docs/api-reference.md',
            },
            {
              text: 'Auth code flow',
              link: 'docs/auth-code-flow.md',
            },
            {
              text: 'Version management',
              link: 'docs/version-management.md',
            },
            {
              text: 'Migration v2 to v4',
              link: 'docs/migration-v2-to-v4.md',
            },
            {
              text: 'Troubleshooting',
              link: 'docs/troubleshooting.md',
            },
          ],
        },
        {
          text: 'NodeJS (Azure Identity)',
          link: 'azure-identity/',
        },
        {
          text: 'NodeJS (MSAL - legacy)',
          link: 'msal-node/',
        },
      ],
    },
    {
      text: 'Bookmark',
      link: 'bookmark/',
    },
    {
      text: 'Context',
      link: 'context/',
      children: [
        {
          text: 'Overview',
          link: 'context/',
        },
        {
          text: 'Data model',
          link: 'context/docs/data-model.md',
        },
        {
          text: 'Lifecycle',
          link: 'context/docs/lifecycle.md',
        },
        {
          text: 'Recipes',
          link: 'context/docs/recipes.md',
        },
        {
          text: 'Testing',
          link: 'context/#testing',
        },
      ],
    },
    {
      text: 'Event',
      prefix: 'event/',
      link: 'event/',
      children: [
        {
          text: 'module',
          link: 'README.md',
        },
        {
          text: 'Configuration',
          link: 'docs/configuration.md',
        },
        {
          text: 'Observable Patterns',
          link: 'docs/observable-patterns.md',
        },
        {
          text: 'Lifecycle',
          link: 'docs/lifecycle.md',
        },
        {
          text: 'Testing',
          link: 'docs/testing.md',
        },
      ],
    },
    {
      text: 'Feature flag',
      prefix: 'feature-flag/',
      link: 'feature-flag/module.md',
      children: [
        {
          text: 'module',
          link: 'module.md',
        },
        {
          text: 'react',
          link: 'react.md',
        },
      ],
    },
    {
      text: 'HTTP',
      link: 'http/',
      children: [
        {
          text: 'Overview',
          link: 'http/',
        },
        {
          text: 'Client Configuration',
          link: 'http/docs/client-configuration.md',
        },
        {
          text: 'Observable Patterns',
          link: 'http/docs/observable-patterns.md',
        },
        {
          text: 'Selectors And Handlers',
          link: 'http/docs/selectors-and-handlers.md',
        },
        {
          text: 'Server-Sent Events',
          link: 'http/docs/server-sent-events.md',
        },
        {
          text: 'Testing',
          link: 'http/docs/testing.md',
        },
      ],
    },
    'navigation/',
    {
      text: 'React',
      prefix: 'react/',
      children: [
        {
          text: 'Router',
          prefix: 'router/',
          link: 'router/',
          children: [
            {
              text: 'Getting Started',
              link: 'getting-started.md',
            },
            {
              text: 'Migration Guide',
              link: 'migration.md',
            },
            {
              text: 'Interop Entry Point',
              link: 'interop.md',
            },
            {
              text: 'Route Middleware',
              link: 'middleware.md',
            },
            {
              text: 'Role-Gated Middleware',
              link: 'require-roles.md',
            },
            {
              text: 'Manifest Sitemap',
              link: 'route-sitemap.md',
            },
          ],
        },
        {
          text: 'Event',
          link: 'event/',
        },
      ],
    },
    {
      text: 'Roles',
      link: 'roles/',
    },
    {
      text: 'Service Discovery',
      prefix: 'service-discovery/',
      link: 'service-discovery/',
      children: [
        {
          text: 'Overview',
          link: '',
        },
        {
          text: 'Testing',
          link: 'docs/testing.md',
        },
        {
          text: 'Configuration',
          link: 'docs/configuration.md',
        },
        {
          text: 'Session overrides',
          link: 'docs/session-overrides.md',
        },
        {
          text: 'API reference',
          link: 'docs/api-reference.md',
        },
      ],
    },
    {
      text: 'Services',
      prefix: 'services/',
      link: 'services/',
      children: [
        {
          text: 'module',
          link: 'README.md',
        },
        {
          text: 'context',
          link: 'context.md',
        },
        {
          text: 'bookmarks',
          link: 'bookmarks.md',
        },
      ],
    },
    {
      text: 'State',
      link: 'state/',
      children: [
        {
          text: 'Overview',
          link: 'state/',
        },
        {
          text: 'Usage & Error Handling',
          link: 'state/docs/usage.md',
        },
        {
          text: 'Storage',
          link: 'state/docs/storage.md',
        },
        {
          text: 'Events',
          link: 'state/docs/events.md',
        },
        {
          text: 'API Reference',
          link: 'state/docs/api-reference.md',
        },
        {
          text: 'Performance',
          link: 'state/docs/performance.md',
        },
      ],
    },
    {
      text: 'Telemetry',
      link: 'telemetry/',
      children: [
        {
          text: 'Operational telemetry',
          link: 'telemetry/operational-telemetry.md',
        },
      ],
    },
    'widget/',
  ],
  '/plugins/': [
    '',
    {
      text: 'Context Navigation',
      link: 'context-navigation/',
    },
  ],
});
