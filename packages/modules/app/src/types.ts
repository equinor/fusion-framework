import type { AnyModule, CombinedModules, ModulesInstance } from '@equinor/fusion-framework-module';
import type { EventModule } from '@equinor/fusion-framework-module-event';
import type { HttpModule } from '@equinor/fusion-framework-module-http';
import type { MsalModule } from '@equinor/fusion-framework-module-msal';
import type { ServiceDiscoveryModule } from '@equinor/fusion-framework-module-service-discovery';
import type { AppConfig } from './AppConfig.js';
import type IApp from './app/index.js';

/**
 * Re-export of {@link ConfigEnvironment} from AppConfig.
 */
export type ConfigEnvironment = Record<string, unknown>;
export type { AppConfig } from './AppConfig.js';

// biome-ignore lint/suspicious/noExplicitAny: TODO(#5123) - needs proper type definition
type Fusion = any;

/**
 * Environment bindings passed to an application at render time,
 * including its manifest, configuration, base path, and custom props.
 *
 * @template TEnv - Shape of the environment configuration record.
 * @template TProps - Shape of custom properties passed to the app.
 */
export type AppEnv<TEnv extends ConfigEnvironment = ConfigEnvironment, TProps = unknown> = {
  basename?: string;
  manifest?: AppManifest;
  config?: AppConfig<TEnv>;
  props?: TProps;
};

/**
 * Reference to an application, used to fetch the app manifest from the app service.
 * The `tag` defaults to `'latest'` when omitted.
 */
export type AppReference = {
  appKey: string;
  tag?: string; // defaults to 'latest'
};

/**
 * Required module dependencies for the app module.
 *
 * The app module depends on HTTP (for API calls), service discovery
 * (for resolving the apps service URL), and events (for lifecycle notifications).
 */
export type ModuleDeps = [HttpModule, ServiceDiscoveryModule, EventModule];

/**
 * Per-user application settings, stored as an arbitrary key-value record.
 * Read via `getAppSettings` and written via `updateAppSettings` on the provider.
 */
export interface AppSettings {
  [key: string]: unknown;
}

/**
 * Discriminant union of supported application types.
 *
 * - `'standalone'` – A full standalone application.
 * - `'template'` / `'template-app'` – Template-based apps.
 * - `'landing-page'` – Portal landing pages.
 * - `'report'` / `'launcher'` – Legacy types (will be removed).
 */
export type AppType =
  | 'standalone'
  | 'report'
  | 'launcher'
  | 'template'
  | 'template-app'
  | 'landing-page';

/**
 * The currently active application, or `null` when cleared, or `undefined`
 * when no application has been set yet.
 *
 * @template TModules - Additional framework modules the app depends on.
 * @template TEnv - Shape of the environment configuration record.
 */
export type CurrentApp<
  TModules extends Array<AnyModule> = [],
  TEnv extends ConfigEnvironment = ConfigEnvironment,
> = IApp<TEnv, TModules> | null | undefined;

type Nullable<T> = T | null | undefined;

/**
 * Represents a person associated with an application (admin or owner).
 */
type AppPerson = {
  id: string;
  azureUniqueId: string;
  displayName: string;
  mail?: Nullable<string>;
  upn?: Nullable<string>;
  accountType: string;
  accountClassification?: Nullable<string>;
  isExpired?: Nullable<boolean>;
};

/** An application administrator. */
export type AppAdmin = AppPerson;

/** An application owner. */
export type AppOwner = AppPerson;

/**
 * Schema entry format for route documentation in app manifests.
 * Each entry represents a route with its path, description, and optional parameter/search schemas.
 */
export type RouteSchemaEntry = [
  path: string,
  description: string,
  options?: {
    params?: Record<string, string>;
    search?: Record<string, string>;
  },
];

/** Route metadata returned by the Apps service when a build is requested with `$expand=routes`. */
export type AppRoutesFile = {
  schemaVersion: number;
  routes: [
    path: string,
    description: string,
    options?: RouteSchemaEntry[2],
    ...extensions: (string | number | boolean | null | object)[],
  ][];
};

/**
 * Typed representation of the options object.
 *
 * Only known keys are declared in the type — additional properties are
 * handled by the Zod schema at runtime. Keeping the type narrow avoids
 * structural incompatibilities with `RecursivePartial<AppManifest>`.
 */
export type FrameworkOptions = {
  /**
   * Declares how the portal should encode this app's active context into the URL.
   *
   * Read by the `@equinor/fusion-framework-plugin-context-navigation` plugin
   * to select the correct adapter at runtime.
   *
   * - `'path'`  — context id as a path segment: `/apps/{appKey}/{contextId}/...`
   * - `'query'` — context id as a query parameter: `/apps/{appKey}/...?$contextId={id}`
   * - `null`    — explicitly opt out of automatic context-to-URL encoding
   * - `undefined` (omitted) — falls back to `'path'` (the default adapter)
   *
   * Apps with custom URL shapes should omit this field and register
   * `setContextPathExtractor` / `setContextPathGenerator` hooks instead —
   * the custom adapter picks those up automatically.
   *
   * Set this in the app manifest's `build.options.contextRouting` field,
   * either in `app.manifest.config.ts` or via the app service manifest.
   *
   * @default undefined (falls back to path adapter)
   */
  contextRouting?: 'path' | 'query' | null;
};

/**
 * Build metadata returned by the app service for a specific application version.
 * Contains the script entry point, asset path, tags, and optional CI metadata.
 */
export type AppBuildManifest = {
  version: string;
  entryPoint: string;
  tags?: Nullable<string[]>;
  tag?: Nullable<string>;
  assetPath?: Nullable<string>;
  configUrl?: Nullable<string>;
  /** Build-specific Apps API path to the uploaded route metadata. */
  routesUrl?: Nullable<string>;
  /** Route metadata inlined by a single-build request with `$expand=routes`. */
  routes?: Nullable<AppRoutesFile>;
  timestamp?: Nullable<string>;
  commitSha?: Nullable<string>;
  githubRepo?: Nullable<string>;
  projectPage?: Nullable<string>;
  annotations?: Nullable<Record<string, string>>;
  options?: Nullable<FrameworkOptions>;
  allowedExtensions?: Nullable<string[]>;
  uploadedBy?: Nullable<AppOwner>;
};

/** Build manifest written to `app-manifest.json` when uploading a bundle. */
export type AppBuildUploadManifest = Omit<AppBuildManifest, 'routesUrl' | 'routes'> & {
  /** Relative archive path of the route metadata file, when included. */
  routes?: Nullable<string>;
};

/**
 * Full manifest describing a registered Fusion application, including
 * display metadata, category, admins/owners, build info, and optional route schemas.
 */
export interface AppManifest {
  /** @deprecated will be removed, use appKey */
  key?: string;
  appKey: string;
  /** @deprecated will be removed, use displayName */
  name?: string;
  displayName: string;
  description: string;
  type: AppType;
  isPinned?: Nullable<boolean>;
  templateSource?: Nullable<string>;
  category?: Nullable<{
    id: string;
    name: string;
    displayName: string;
    color: string;
    defaultIcon: string;
    sortOrder: number;
  }>;
  visualization?: Nullable<{
    color?: Nullable<string>;
    icon?: Nullable<string>;
    sortOrder: number;
  }>;
  keywords?: Nullable<string[]>;
  admins?: Nullable<AppAdmin[]>;
  owners?: Nullable<AppOwner[]>;
  build?: Nullable<AppBuildManifest>;
  /** Route schema entries for documentation and API schema generation */
  routes?: Nullable<RouteSchemaEntry[]>;
}

/**
 * A loaded application bundle containing its manifest, config, and imported script module.
 *
 * @template TEnvironment - Shape of the environment config record.
 * @template TModule - Type of the dynamically imported ES module.
 */
export type AppBundle<
  TEnvironment extends ConfigEnvironment = ConfigEnvironment,
  TModule = unknown,
> = {
  manifest: AppManifest;
  config: AppConfig<TEnvironment>;
  module: TModule;
};

/**
 * Combined module type merging the app's own modules with base framework modules
 * (Event, HTTP, MSAL).
 *
 * @template TModules - Additional modules contributed by the application.
 */
export type AppModules<TModules extends Array<AnyModule> | unknown = unknown> = CombinedModules<
  TModules,
  [EventModule, HttpModule, MsalModule]
>;

/**
 * Arguments passed to an application's `renderApp` or default export function
 * when mounting the application into a DOM element.
 *
 * @template TFusion - Type of the Fusion framework instance.
 * @template TEnv - Type of the environment bindings.
 */
export type ComponentRenderArgs<TFusion extends Fusion = Fusion, TEnv = AppEnv> = {
  fusion: TFusion;
  env: TEnv;
  /** Receives uncaught errors raised while the application renders or initializes its modules. */
  onError?: (error: unknown) => void;
};

/**
 * Shape of the ES module exported by an application's script bundle.
 *
 * Must expose either a `default` export or a `renderApp` function (or both)
 * that mounts the application into a host DOM element.
 */
export type AppScriptModule = {
  default: (el: HTMLElement, args: ComponentRenderArgs) => VoidFunction;
  renderApp: (el: HTMLElement, args: ComponentRenderArgs) => VoidFunction;
};

/**
 * Instantiated module collection for a running application.
 *
 * @template TModules - Additional modules contributed by the application.
 */
export type AppModulesInstance<TModules extends Array<AnyModule> | unknown = unknown> =
  ModulesInstance<AppModules<TModules>>;
