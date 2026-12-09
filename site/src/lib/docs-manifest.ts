/**
 * Declarative manifest mapping public documentation routes to repository Markdown files.
 *
 * Adding a new package, cookbook, or contributor doc to the site only requires adding an
 * entry here (and optionally in `sidebar.ts`) — no wrapper Markdown file is needed.
 */
export interface RepoDocEntry {
  /** Public route slug without leading or trailing slash (e.g. `modules/http/docs/testing`). */
  id: string;
  /** Repository-root-relative path to the canonical Markdown source file. */
  source: string;
  /** Optional title override; falls back to source frontmatter or first H1 heading. */
  title?: string;
  /** Optional description override for metadata and search indexing. */
  description?: string;
  /** Optional Markdown prepended before the repository file (e.g. badges or intro note). */
  prepend?: string;
  /** Optional Markdown appended after the repository file. */
  append?: string;
}

export const repoDocsManifest: readonly RepoDocEntry[] = [
  {
    id: 'cli',
    source: 'packages/cli/README.md',
    title: 'Framework CLI',
    description:
      'Overview and documentation for the Fusion Framework CLI, including development, build, authentication, portal templates, CI/CD, and troubleshooting.',
    prepend: [
      '<ModuleBadge module="cli" />',
      '',
      '```mermaid',
      'flowchart LR',
      '  Create["ffc app create<br/>Scaffold template"]',
      '  Dev["ffc dev<br/>Vite + Proxy + Dev Portal"]',
      '  Build["ffc app build / pack<br/>Bundle + Manifest"]',
      '  Publish["ffc app publish<br/>Fusion App & Portal Service"]',
      '  Auth(["ffc auth login<br/>Entra ID / FUSION_TOKEN"])',
      '',
      '  Create --> Dev --> Build --> Publish',
      '  Auth -.-> Dev',
      '  Auth -.-> Publish',
      '```',
    ].join('\n'),
  },
  {
    id: 'cli/docs/application',
    source: 'packages/cli/docs/application.md',
    title: 'Framework CLI - Application Development',
    description:
      'Guide to developing applications using the Fusion Framework CLI, including API usage and authentication.',
  },
  {
    id: 'cli/docs/auth',
    source: 'packages/cli/docs/auth.md',
    title: 'Framework CLI - Authentication',
    description: 'Documentation for authentication commands and usage in the Fusion Framework CLI.',
  },
  {
    id: 'cli/docs/creating-apps',
    source: 'packages/cli/docs/creating-apps.md',
    title: 'Framework CLI - Creating Apps',
    description:
      'Guide to creating new applications using the Fusion Framework CLI, including templates, setup, and best practices.',
  },
  {
    id: 'cli/docs/dev-server',
    source: 'packages/dev-server/README.md',
    title: 'Framework CLI - Dev Server',
    description:
      'Run Fusion applications locally or create a Fusion-aware Vite development server.',
  },
  {
    id: 'cli/docs/dev-server/advanced',
    source: 'packages/dev-server/docs/advanced.md',
    title: 'Dev Server - Advanced Usage',
    description: 'Customize service processing, Vite configuration, and optional plugin options.',
  },
  {
    id: 'cli/docs/dev-server/configuration',
    source: 'packages/dev-server/docs/configuration.md',
    title: 'Dev Server - Configuration',
    description: 'Configure the SPA environment, service discovery proxy, API routes, and logging.',
  },
  {
    id: 'cli/docs/dev-server/getting-started',
    source: 'packages/dev-server/docs/getting-started.md',
    title: 'Dev Server - Getting Started',
    description: 'Create and start a Fusion-aware Vite development server.',
  },
  {
    id: 'cli/docs/dev-server/mock-server',
    source: 'packages/cli-plugins/mock-server/README.md',
    title: 'Mock Server Command',
    description: 'Configure and run the standalone ffc mock-server command.',
  },
  {
    id: 'cli/docs/dev-server/mocking',
    source: 'packages/dev-server/docs/mocking.md',
    title: 'Dev Server - Mock Services',
    description: 'Develop against local OpenAPI services in normal or isolated mock mode.',
  },
  {
    id: 'cli/docs/dev-server/troubleshooting',
    source: 'packages/dev-server/docs/troubleshooting.md',
    title: 'Dev Server - Troubleshooting',
    description:
      'Diagnose development server discovery, proxy, authentication, and mock-service failures.',
  },
  {
    id: 'cli/docs/migration-v10-to-v11',
    source: 'packages/cli/docs/migration-v10-to-v11.md',
    title: 'Framework CLI - Migration v10 to v11',
    description:
      'Migration guide for upgrading Fusion Framework CLI projects from version 10 to version 11, including breaking changes and best practices.',
  },
  {
    id: 'cli/docs/portal',
    source: 'packages/cli/docs/portal.md',
    title: 'Framework CLI - Portal Development',
    description:
      'Guide to developing and managing portals using the Fusion Framework CLI, including available commands and best practices.',
  },
  {
    id: 'cli/docs/vite-spa',
    source: 'packages/vite-plugins/spa/README.md',
    title: 'Vite SPA Plugin',
    description:
      'Configure the Fusion Framework Vite SPA shell, including mock authentication users and token scopes.',
  },
  {
    id: 'contributing/changeset',
    source: 'contributing/changeset.md',
  },
  {
    id: 'contributing/code-of-conduct',
    source: 'CODE_OF_CONDUCT.md',
    title: 'Code of Conduct',
  },
  {
    id: 'contributing/code-standards',
    source: 'contributing/code-standards.md',
  },
  {
    id: 'contributing/conventional-commits',
    source: 'contributing/conventional-commits.md',
  },
  {
    id: 'contributing/cookbooks',
    source: 'contributing/cookbooks.md',
  },
  {
    id: 'contributing/development',
    source: 'contributing/development.md',
  },
  {
    id: 'contributing/documentation',
    source: 'contributing/documentation.md',
  },
  {
    id: 'contributing/git-workflow',
    source: 'contributing/git-workflow.md',
  },
  {
    id: 'contributing/repository',
    source: 'CONTRIBUTING.md',
    title: 'Repository contribution guide',
  },
  {
    id: 'contributing/reviewing',
    source: 'contributing/reviewing.md',
  },
  {
    id: 'contributing/self-review',
    source: 'contributing/self-review.md',
  },
  {
    id: 'cookbooks/app-portal',
    source: 'cookbooks/portal/README.md',
    title: 'Portal',
    prepend:
      'This cookbook demonstrates the portal framework for building widget-based applications.',
  },
  {
    id: 'cookbooks/app-vanilla',
    source: 'cookbooks/app-vanilla/README.md',
    title: 'Vanilla JavaScript',
    prepend:
      'This cookbook demonstrates how to use the Fusion Framework without React, using vanilla JavaScript and TypeScript.',
  },
  {
    id: 'cookbooks/poc-portal',
    source: 'cookbooks/poc-portal/README.md',
    title: 'POC Portal',
  },
  {
    id: 'cookbooks/portal-analytics',
    source: 'cookbooks/portal-analytics/README.md',
    title: 'Portal Analytics',
    prepend: 'This cookbook demonstrates the analytics module usage in a portal.',
  },
  {
    id: 'cookbooks/react-app-ag-grid',
    source: 'cookbooks/app-react-ag-grid/README.md',
    title: 'AG Grid Integration',
    prepend:
      'For detailed information about AG Grid integration, see the [AG Grid Module Documentation](/fusion-framework/modules/ag-grid/).\nIf you need integrated charting, see the [Charts Documentation](../guide/ag-grid/ag-charts.md).',
  },
  {
    id: 'cookbooks/react-app-apploader',
    source: 'cookbooks/app-react-apploader/README.md',
    title: 'App Loader',
    prepend:
      'This cookbook demonstrates how to load other applications inside your app using the app loader functionality.',
  },
  {
    id: 'cookbooks/react-app-assets',
    source: 'cookbooks/app-react-assets/README.md',
    title: 'Static Assets',
    prepend:
      'This cookbook demonstrates how to manage and load static assets in your Fusion Framework application.',
  },
  {
    id: 'cookbooks/react-app-basic',
    source: 'cookbooks/app-react/README.md',
    title: 'Basic React App',
    prepend:
      'For detailed information about the React app framework, see the [App Module Documentation](/modules/app/).',
  },
  {
    id: 'cookbooks/react-app-bookmark-advanced',
    source: 'cookbooks/app-react-bookmark-advanced/README.md',
    title: 'Advanced Bookmarks',
    prepend:
      'This cookbook demonstrates advanced bookmark features with multi-page support and routing integration.',
  },
  {
    id: 'cookbooks/react-app-bookmark',
    source: 'cookbooks/app-react-bookmark/README.md',
    title: 'Bookmarks',
    prepend:
      'This cookbook demonstrates bookmark functionality with context-based persistence in your application.',
  },
  {
    id: 'cookbooks/react-app-charts',
    source: 'cookbooks/app-react-charts/README.md',
    title: 'Charts',
  },
  {
    id: 'cookbooks/react-app-context-custom-error',
    source: 'cookbooks/app-react-context-custom-error/README.md',
    title: 'Custom Error Handling',
    prepend:
      'This cookbook demonstrates custom error handling with error boundaries and custom error contexts.',
  },
  {
    id: 'cookbooks/react-app-context',
    source: 'cookbooks/app-react-context/README.md',
    title: 'Context',
    prepend:
      'This cookbook demonstrates how to use shared context in your application for managing global state.',
  },
  {
    id: 'cookbooks/react-app-dev-server-telemetry',
    source: 'cookbooks/app-react-dev-server-telemetry/README.md',
    title: 'Diagnose with Aspire',
    description:
      'Diagnose failed and slow Fusion app operations with local operational logs and browser traces.',
  },
  {
    id: 'cookbooks/react-app-environment-variables',
    source: 'cookbooks/app-react-environment-variables/README.md',
    title: 'Environment Variables',
    prepend:
      'This cookbook demonstrates how to manage configuration using environment variables in your application.',
  },
  {
    id: 'cookbooks/react-app-feature-flag',
    source: 'cookbooks/app-react-feature-flag/README.md',
    title: 'Feature Flags',
    prepend:
      'For detailed information about feature flags, see the [Feature Flag Module Documentation](/modules/feature-flag/).',
  },
  {
    id: 'cookbooks/react-app-mock-playwright',
    source: 'cookbooks/app-react-mock-playwright/README.md',
    title: 'Mock Server with Playwright',
  },
  {
    id: 'cookbooks/react-app-module',
    source: 'cookbooks/app-react-module/README.md',
    title: 'Custom Modules',
    prepend:
      'This cookbook demonstrates how to create and integrate custom modules into your Fusion Framework application.',
  },
  {
    id: 'cookbooks/react-app-msal',
    source: 'cookbooks/app-react-msal/README.md',
    title: 'MSAL Authentication',
    prepend:
      'For detailed information about the MSAL authentication module, see the [MSAL Module Documentation](/modules/auth/msal/).',
  },
  {
    id: 'cookbooks/react-app-people',
    source: 'cookbooks/app-react-people/README.md',
    title: 'People Service',
    prepend:
      'This cookbook demonstrates how to use components from the `@equinor/fusion-react-person` package to build an application that interacts with the Fusion People service.',
  },
  {
    id: 'cookbooks/react-app-roles',
    source: 'cookbooks/app-react-roles/README.md',
    title: 'Roles',
    description:
      'Build a React application that checks required Roles V2 access, displays role assignments, and activates claimable roles.',
    prepend:
      'For the underlying module API, see the [Roles Module documentation](../modules/roles/).',
  },
  {
    id: 'cookbooks/react-app-router',
    source: 'cookbooks/app-react-router/README.md',
    title: 'Router',
    prepend:
      'This cookbook demonstrates client-side routing and navigation in your Fusion Framework application.',
  },
  {
    id: 'cookbooks/react-app-settings',
    source: 'cookbooks/app-react-settings/README.md',
    title: 'Settings',
    prepend:
      'This cookbook demonstrates application settings management in your Fusion Framework application.',
  },
  {
    id: 'cookbooks/react-app-state',
    source: 'cookbooks/app-react-state/README.md',
    title: 'State',
    prepend:
      'This cookbook demonstrates `@equinor/fusion-framework-module-state` and the `useAppState` hook, from\na zero-config `useState`-like default to real-time replication with a remote CouchDB.',
  },
  {
    id: 'cookbooks/react-app-styling',
    source: 'cookbooks/app-react-styling/README.md',
    title: 'Styling',
  },
  {
    id: 'guide/ag-grid/ag-charts',
    source: 'packages/react/ag-charts/README.md',
    title: 'AG-Charts',
    prepend:
      'This guide covers AG Charts integration for Fusion Framework. For Chart.js usage, see the [Charts cookbook](../../cookbooks/react-app-charts.md).',
  },
  {
    id: 'guide/ag-grid/ag-grid',
    source: 'packages/react/ag-grid/README.md',
    title: 'AG-Grid',
    prepend:
      'Use `@equinor/fusion-framework-react-ag-grid` for application-level AG Grid integration.\nIf you need charting inside AG Grid, AG Charts is now provided by a separate package: `@equinor/fusion-framework-react-ag-charts`.\nFor standalone charts, see the [Charts guide](ag-charts.md).',
  },
  {
    id: 'guide/app/docs/apploader',
    source: 'packages/react/app/docs/apploader.md',
    title: 'Apploader',
  },
  {
    id: 'guide/app/docs/msal',
    source: 'packages/react/app/docs/msal.md',
    title: 'Authentication',
  },
  {
    id: 'guide/app/docs/roles-v2-adoption-guide',
    source: 'packages/framework/docs/roles-v2-adoption-guide.md',
    title: 'Roles V2 Adoption',
  },
  {
    id: 'guide/app/docs/routing',
    source: 'packages/react/app/docs/routing.md',
    title: 'Routing',
  },
  {
    id: 'guide/app/settings',
    source: 'packages/react/app/src/settings/README.md',
    title: 'Settings',
  },
  {
    id: 'guide/testing',
    source: 'packages/vitest-plugin/react-app/docs/overview.md',
    title: 'Testing Fusion apps',
    description:
      'Choose a testing layer and run Fusion React app tests with Vitest in a real browser.',
  },
  {
    id: 'guide/testing/advanced',
    source: 'packages/vitest-plugin/react-app/docs/advanced.md',
    title: 'Advanced app testing',
    description:
      'Compose Fusion app fixtures, override app state, and choose lower-level rendering helpers.',
  },
  {
    id: 'guide/testing/configuration',
    source: 'packages/vitest-plugin/react-app/docs/configuration.md',
    title: 'Configure app tests',
    description: 'Override Vitest defaults and resolve non-standard Fusion app files.',
  },
  {
    id: 'guide/testing/getting-started',
    source: 'packages/vitest-plugin/react-app/docs/getting-started.md',
    title: 'Getting started with app tests',
    description:
      'Configure Vitest Browser Mode and run the first deterministic Fusion React app test.',
  },
  {
    id: 'guide/testing/migrating-an-existing-app',
    source: 'packages/vitest-plugin/react-app/docs/migrating-an-existing-app.md',
    title: 'Migrate an existing app to Fusion Vitest',
    description:
      'Move an existing Testing Library and DOM emulation suite onto the Fusion Vitest plugin.',
  },
  {
    id: 'guide/testing/mocking',
    source: 'packages/vitest-plugin/react-app/docs/module-mocks.md',
    title: 'Mocking Fusion dependencies',
    description:
      'Seed deterministic Fusion state while keeping production providers and application configuration in the test path.',
  },
  {
    id: 'guide/testing/reference/app',
    source: 'packages/app/docs/testing.md',
    title: 'App testing reference',
    description:
      'Run the real app module configuration and lifecycle with deterministic external boundaries.',
  },
  {
    id: 'guide/testing/reference/choosing-a-layer',
    source: 'packages/framework/docs/testing-choosing-a-layer.md',
    title: 'Choose a testing layer',
    description:
      'Select the correct Fusion app, framework, module, HTTP, or Vitest testing entry point.',
  },
  {
    id: 'guide/testing/reference/framework-api',
    source: 'packages/framework/docs/testing-api.md',
    title: 'Framework testing API',
    description: 'Reference the APIs exported by the Fusion Framework mock entry point.',
  },
  {
    id: 'guide/testing/reference/framework-design',
    source: 'packages/framework/docs/testing-design.md',
    title: 'Framework testing design',
    description: 'Understand which Fusion Framework boundaries are substituted in tests and why.',
  },
  {
    id: 'guide/testing/reference/framework',
    source: 'packages/framework/docs/testing.md',
    title: 'Framework testing reference',
    description: 'Configure deterministic framework modules with mockFramework.',
  },
  {
    id: 'guide/testing/reference/mock-server-playwright',
    source: 'packages/utils/openapi-mock-server/docs/testing-with-playwright.md',
    title: 'Mock server with Playwright',
    description: '>-',
  },
  {
    id: 'guide/testing/reference/mock-server',
    source: 'packages/utils/openapi-mock-server/docs/getting-started.md',
    title: 'Mock server',
    description:
      'Serve OpenAPI specs as a standalone HTTP mock server for local development and tests.',
  },
  {
    id: 'guide/testing/reference/openapi-mock',
    source: 'packages/utils/openapi-mock/README.md',
    title: 'OpenAPI Mock',
    description: 'Generate deterministic HTTP responses from OpenAPI documents in Fusion tests.',
  },
  {
    id: 'guide/testing/reference/testing-extending',
    source: 'packages/framework/docs/testing-extending.md',
    title: 'Extending framework mocks',
    description: 'Add a deterministic test double for a custom Fusion Framework module.',
  },
  {
    id: 'guide/testing/reference/vitest-plugin',
    source: 'packages/vitest-plugin/react-app/README.md',
    title: 'React App Vitest Plugin',
    description: 'Configure and use the Fusion React app Vitest integration.',
  },
  {
    id: 'guide/testing/troubleshooting',
    source: 'packages/vitest-plugin/react-app/docs/troubleshooting.md',
    title: 'Troubleshoot app tests',
    description: 'Resolve Fusion app test setup, browser, app-file, and network failures.',
  },
  {
    id: 'guide/testing/why-browser-mode',
    source: 'packages/vitest-plugin/react-app/docs/why-browser-mode.md',
    title: 'Why Browser Mode is the default',
    description:
      'Understand the Vitest Browser Mode default and when to choose a different renderer.',
  },
  {
    id: 'modules/ag-grid',
    source: 'packages/modules/ag-grid/README.md',
    title: 'AG Grid',
    prepend: '<ModuleBadge module="modules/ag-grid" />',
  },
  {
    id: 'modules/analytics',
    source: 'packages/modules/analytics/README.md',
    title: 'Module analytics',
    prepend: '<ModuleBadge module="modules/analytics" />',
  },
  {
    id: 'modules/analytics/docs/adapters',
    source: 'packages/modules/analytics/docs/adapters.md',
    title: 'Analytics Adapters',
    description:
      'ConsoleAnalyticsAdapter, FusionAnalyticsAdapter, and creating a custom IAnalyticsAdapter.',
  },
  {
    id: 'modules/analytics/docs/collectors',
    source: 'packages/modules/analytics/docs/collectors.md',
    title: 'Analytics Collectors',
    description:
      'Built-in collectors (context/app selection, app loaded) and creating a custom IAnalyticsCollector.',
  },
  {
    id: 'modules/analytics/docs/testing',
    source: 'packages/modules/analytics/docs/testing.md',
    title: 'Analytics Testing',
    description:
      'MockAnalyticsAdapter, recording and awaiting tracked events, and using a bespoke ModulesConfigurator in tests.',
  },
  {
    id: 'modules/analytics/docs/tracking-events',
    source: 'packages/modules/analytics/docs/tracking-events.md',
    title: 'Analytics Tracking Events Manually',
    description: 'provider.trackAnalytic / trackAnalytic$ for ad-hoc event tracking.',
  },
  {
    id: 'modules/analytics/react',
    source: 'packages/react/app/src/analytics/README.md',
    title: 'Analytics - React',
    prepend: '<ModuleBadge module="react/app" package="@equinor/fusion-framework-react-app" />',
  },
  {
    id: 'modules/auth/azure-identity',
    source: 'packages/modules/azure-identity/README.md',
    title: 'Azure Identity Authentication Module',
    description:
      'Azure AD authentication for Node.js applications using Azure Identity credentials. Supports ambient credentials (DefaultAzureCredential), interactive browser login with OS-level token caching, and static token modes. Drop-in replacement for the MSAL Node module.',
    prepend: '<ModuleBadge module="modules/azure-identity" />',
  },
  {
    id: 'modules/auth/msal-node',
    source: 'packages/modules/msal-node/README.md',
    title: 'MSAL Node Authentication Module',
    description:
      "Secure Azure AD authentication for Node.js applications using Microsoft's MSAL (Microsoft Authentication Library). Perfect for CLI tools, background services, and automated processes that need to authenticate with Microsoft services.",
    prepend: '<ModuleBadge module="modules/msal-node" />',
  },
  {
    id: 'modules/auth/msal-node/docs/libsecret',
    source: 'packages/modules/msal-node/docs/libsecret.md',
    title: 'libsecret Setup Guide',
    description:
      'Platform-specific setup guide for secure credential storage using libsecret and keytar. Covers installation requirements for Windows, macOS, and Linux systems to enable secure authentication and persistent token caching.',
  },
  {
    id: 'modules/auth/msal',
    source: 'packages/modules/msal/README.md',
    title: 'MSAL Authentication Module',
    description:
      "Secure Azure AD authentication for browser applications using Microsoft's MSAL (Microsoft Authentication Library). Perfect for web applications, SPAs, and React apps that need to authenticate with Microsoft services.",
    prepend: '<ModuleBadge module="modules/msal" />',
  },
  {
    id: 'modules/auth/msal/docs/api-reference',
    source: 'packages/modules/msal/docs/api-reference.md',
    title: 'MSAL API Reference',
  },
  {
    id: 'modules/auth/msal/docs/auth-code-flow',
    source: 'packages/modules/msal/docs/auth-code-flow.md',
    title: 'MSAL Auth Code Flow',
  },
  {
    id: 'modules/auth/msal/docs/migration-v2-to-v4',
    source: 'packages/modules/msal/docs/migration-v2-to-v4.md',
    title: 'Migrate MSAL Browser v2 to v4',
  },
  {
    id: 'modules/auth/msal/docs/testing',
    source: 'packages/modules/msal/docs/testing.md',
    title: 'MSAL Testing',
    description:
      'Configure deterministic signed-in and signed-out users with the in-process MSAL client.',
  },
  {
    id: 'modules/auth/msal/docs/troubleshooting',
    source: 'packages/modules/msal/docs/troubleshooting.md',
    title: 'MSAL Troubleshooting',
  },
  {
    id: 'modules/auth/msal/docs/version-management',
    source: 'packages/modules/msal/docs/version-management.md',
    title: 'MSAL Version Management',
  },
  {
    id: 'modules/context/docs/data-model',
    source: 'packages/modules/context/docs/data-model.md',
    title: 'Context Data Model',
    description:
      'The shape of a ContextItem, how context types relate to each other, and query/related parameters.',
  },
  {
    id: 'modules/context/docs/lifecycle',
    source: 'packages/modules/context/docs/lifecycle.md',
    title: 'Context Lifecycle',
    description:
      "setCurrentContext's validate/resolve decision flow, and parent/child context propagation.",
  },
  {
    id: 'modules/context/docs/recipes',
    source: 'packages/modules/context/docs/recipes.md',
    title: 'Context Recipes',
    description:
      'OData query parameters, path rewriting on context change, and custom search errors.',
  },
  {
    id: 'modules/event',
    source: 'packages/modules/event/README.md',
    title: 'Event Module',
    prepend:
      '<ModuleBadge module="modules/event" package="@equinor/fusion-framework-module-event" />',
  },
  {
    id: 'modules/event/docs/configuration',
    source: 'packages/modules/event/docs/configuration.md',
    title: 'Event Configuration',
    description:
      'EventModuleConfigurator setOnDispatch/setOnBubble hooks, registering custom event types, and custom event classes.',
  },
  {
    id: 'modules/event/docs/lifecycle',
    source: 'packages/modules/event/docs/lifecycle.md',
    title: 'Event Lifecycle',
    description: 'Dispatch sequence, cancelable events, and bubbling.',
  },
  {
    id: 'modules/event/docs/observable-patterns',
    source: 'packages/modules/event/docs/observable-patterns.md',
    title: 'Event Observable Patterns',
    description: 'Subscribing to event$, filterEvent, and the ./operators subpath.',
  },
  {
    id: 'modules/event/docs/testing',
    source: 'packages/modules/event/docs/testing.md',
    title: 'Event Testing',
    description: 'waitForEvent, watchEvents, and using a bespoke ModulesConfigurator in tests.',
  },
  {
    id: 'modules/feature-flag/module',
    source: 'packages/modules/feature-flag/README.md',
    title: 'Feature flag module',
    prepend: '<ModuleBadge module="modules/feature-flag" />',
  },
  {
    id: 'modules/http',
    source: 'packages/modules/http/README.md',
    title: 'Module http',
    prepend: '<ModuleBadge module="modules/http" />',
  },
  {
    id: 'modules/http/docs/client-configuration',
    source: 'packages/modules/http/docs/client-configuration.md',
    title: 'HTTP Client Configuration',
    description:
      'Configure named HTTP clients, ad-hoc clients, custom client classes, and MSAL-aware scope behavior.',
  },
  {
    id: 'modules/http/docs/observable-patterns',
    source: 'packages/modules/http/docs/observable-patterns.md',
    title: 'HTTP Observable Patterns',
    description:
      'Use fetch$, json$, request$, response$, and RxJS composition patterns with the HTTP module.',
  },
  {
    id: 'modules/http/docs/selectors-and-handlers',
    source: 'packages/modules/http/docs/selectors-and-handlers.md',
    title: 'HTTP Selectors And Handlers',
    description:
      'Learn when to use selectors, request handlers, response handlers, and built-in HTTP operators.',
  },
  {
    id: 'modules/http/docs/server-sent-events',
    source: 'packages/modules/http/docs/server-sent-events.md',
    title: 'HTTP Server-Sent Events',
    description:
      'Use sse$, createSseSelector, and sseMap for streaming text/event-stream responses.',
  },
  {
    id: 'modules/http/docs/testing',
    source: 'packages/modules/http/docs/testing.md',
    title: 'HTTP Testing',
    description:
      'Register a short-circuiting middleware through addMiddleware to fake HTTP responses in tests.',
  },
  {
    id: 'modules/module/docs/authoring-modules',
    source: 'packages/modules/module/docs/authoring-modules.md',
    title: 'Authoring Modules',
    description:
      'Step-by-step guide for writing a new Fusion Framework module — config builder, provider, module definition, and enable function.',
  },
  {
    id: 'modules/module/docs/common-mistakes',
    source: 'packages/modules/module/docs/common-mistakes.md',
    title: 'Common Mistakes',
    description:
      'Pitfalls when authoring or consuming Fusion Framework modules — accessing modules early, missing await, no timeout, circular deps, and more.',
  },
  {
    id: 'modules/module/docs/concepts',
    source: 'packages/modules/module/docs/concepts.md',
    title: 'Concepts',
    description:
      'Mental model — what a module, provider, and configurator are in Fusion Framework.',
  },
  {
    id: 'modules/module/docs/configuration',
    source: 'packages/modules/module/docs/configuration.md',
    title: 'Configuration',
    description:
      'How BaseConfigBuilder, _set, and ConfigBuilderCallback work — writing and consuming module configuration.',
  },
  {
    id: 'modules/module/docs/cross-module-deps',
    source: 'packages/modules/module/docs/cross-module-deps.md',
    title: 'Cross-Module Dependencies',
    description:
      'Using requireInstance, postInitialize, optional dependencies, and avoiding circular dependency deadlocks.',
  },
  {
    id: 'modules/module/docs/events',
    source: 'packages/modules/module/docs/events.md',
    title: 'Events and Observability',
    description:
      'The configurator event$ observable, ModuleEvent shape, filtering, telemetry patterns, and ModuleConsoleLogger.',
  },
  {
    id: 'modules/module/docs/lifecycle',
    source: 'packages/modules/module/docs/lifecycle.md',
    title: 'Lifecycle',
    description:
      'The module lifecycle phases: configure, post-configure, initialize, post-initialize, plugins, and dispose.',
  },
  {
    id: 'modules/module/docs/plugins',
    source: 'packages/modules/module/docs/plugins.md',
    title: 'Plugins',
    description: 'Register application-level module side effects with configurator plugins.',
  },
  {
    id: 'modules/navigation',
    source: 'packages/modules/navigation/README.md',
    title: 'Navigation',
    prepend: '<ModuleBadge module="modules/navigation" />',
  },
  {
    id: 'modules/react/event',
    source: 'packages/react/modules/event/README.md',
    title: 'Event',
    prepend:
      '<ModuleBadge module="react/modules/event" package="@equinor/fusion-framework-react-module-event" />',
  },
  {
    id: 'modules/react/router',
    source: 'packages/react/router/README.md',
    title: 'React Router',
    prepend:
      '<ModuleBadge module="react/router" package="@equinor/fusion-framework-react-router" />',
  },
  {
    id: 'modules/react/router/getting-started',
    source: 'packages/react/router/docs/getting-started.md',
    title: 'Getting Started',
  },
  {
    id: 'modules/react/router/interop',
    source: 'packages/react/router/docs/interop.md',
    title: 'Interop Entry Point',
    prepend:
      '<ModuleBadge module="react/router" package="@equinor/fusion-framework-react-router" />',
  },
  {
    id: 'modules/react/router/migration',
    source: 'packages/react/router/docs/migration.md',
    title: 'Migration Guide',
    prepend:
      '<ModuleBadge module="react/router" package="@equinor/fusion-framework-react-router" />',
  },
  {
    id: 'modules/react/router/route-contract',
    source: 'packages/react/router/docs/route-contract.md',
    title: 'Route Modules and Context',
  },
  {
    id: 'modules/react/router/middleware',
    source: 'packages/react/router/docs/middleware.md',
    title: 'Route Middleware',
  },
  {
    id: 'modules/react/router/require-roles',
    source: 'packages/react/router/docs/require-roles.md',
    title: 'Role-gated Routes',
  },
  {
    id: 'modules/react/router/route-sitemap',
    source: 'packages/react/router/docs/route-sitemap.md',
    title: 'Manifest Sitemaps',
  },
  {
    id: 'modules/roles',
    source: 'packages/modules/roles/README.md',
    title: 'Roles Module',
    description:
      'Configure and use the Fusion Framework Roles V2 module for access-role checks, role assignment reads, and claimable-role activation.',
    prepend:
      '<ModuleBadge module="modules/roles" package="@equinor/fusion-framework-module-roles" />',
  },
  {
    id: 'modules/service-discovery/docs/api-reference',
    source: 'packages/modules/service-discovery/docs/api-reference.md',
    title: 'Service Discovery API Reference',
  },
  {
    id: 'modules/service-discovery/docs/configuration',
    source: 'packages/modules/service-discovery/docs/configuration.md',
    title: 'Service Discovery Configuration',
  },
  {
    id: 'modules/service-discovery/docs/session-overrides',
    source: 'packages/modules/service-discovery/docs/session-overrides.md',
    title: 'Service Discovery Session Overrides',
  },
  {
    id: 'modules/service-discovery/docs/testing',
    source: 'packages/modules/service-discovery/docs/testing.md',
    title: 'Service Discovery Testing',
    description:
      'Resolve services from a deterministic in-memory registry while retaining the production provider.',
  },
  {
    id: 'modules/state',
    source: 'packages/modules/state/README.md',
    title: 'Module state',
    prepend:
      '<ModuleBadge module="modules/state" package="@equinor/fusion-framework-module-state" />',
  },
  {
    id: 'modules/state/docs/api-reference',
    source: 'packages/modules/state/docs/api-reference.md',
    title: 'API Reference',
  },
  {
    id: 'modules/state/docs/events',
    source: 'packages/modules/state/docs/events.md',
    title: 'Events',
  },
  {
    id: 'modules/state/docs/performance',
    source: 'packages/modules/state/docs/performance.md',
    title: 'Performance',
  },
  {
    id: 'modules/state/docs/storage',
    source: 'packages/modules/state/docs/storage.md',
    title: 'Storage',
  },
  {
    id: 'modules/state/docs/usage',
    source: 'packages/modules/state/docs/usage.md',
    title: 'Usage & Error Handling',
  },
  {
    id: 'modules/telemetry',
    source: 'packages/modules/telemetry/README.md',
    title: 'Module telemetry',
    prepend: '<ModuleBadge module="modules/telemetry" />',
  },
  {
    id: 'modules/telemetry/operational-telemetry',
    source: 'packages/modules/telemetry/docs/operational-telemetry.md',
    title: 'Operational telemetry',
    description:
      'Shipped operational telemetry coverage, routing, safe fields, lifecycle and measurement budgets.',
  },
  {
    id: 'plugins/context-navigation',
    source: 'packages/plugins/context-navigation/README.md',
    title: 'Context Navigation Plugin',
    prepend:
      '<ModuleBadge module="plugins/context-navigation" package="@equinor/fusion-framework-plugin-context-navigation" />',
  },
];
