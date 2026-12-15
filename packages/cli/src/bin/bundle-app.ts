import type { RuntimeEnv } from '@equinor/fusion-framework-cli/lib';
import type { AppBuildUploadManifest, AppManifest } from '@equinor/fusion-framework-module-app';
import type AdmZip from 'adm-zip';

import { buildApplication } from './build-application.js';
import { serializeAppRoutes } from './helpers/serialize-app-routes.js';
import { pack } from './pack.js';

import type { ConsoleLogger } from './utils/ConsoleLogger.js';

const MANIFEST_FILE = 'app-manifest.json';
const ROUTES_FILE = 'routes.json';

/**
 * Options for bundling the application into an archive.
 *
 * This type defines the shape of the options object accepted by
 * {@link bundleApp}. It allows for optional logging, manifest path, archive name,
 * and an optional snapshot version to override the package.json version.
 *
 * @public
 */
export type BundleAppOptions = {
  /**
   * Logger instance for outputting progress and debug information (optional).
   */
  log?: ConsoleLogger | null;
  /**
   * Path to the application manifest file (optional).
   */
  manifest?: string;
  /**
   * Name or path of the output archive file (optional).
   */
  archive?: string;
  /**
   * Optional snapshot version to use instead of package.json version.
   * If provided, this version will be used in the manifest build metadata
   * without modifying package.json.
   */
  snapshot?: boolean | string;
};

/**
 * Bundles the application into an archive for distribution or deployment.
 *
 * The archive includes a validated route metadata file when the resolved manifest has routes.
 * Snapshot versions apply to the bundle metadata without modifying package.json.
 *
 * @param options - Options for logger, manifest path, archive name, and optional snapshot version.
 * @returns The packaged archive and the resolved application manifest.
 * @throws If build config is missing, route metadata is invalid, or packaging fails.
 * @public
 */
export const bundleApp = async (
  options: BundleAppOptions,
): Promise<{ archive: AdmZip; manifest: AppManifest }> => {
  const { log, manifest, snapshot } = options;

  // Setup a default runtime environment for the build
  const env: RuntimeEnv = {
    command: 'build',
    mode: process.env.NODE_ENV ?? 'production',
    environment: null,
    root: process.cwd(),
  };

  // Build the application and retrieve the manifest and package info
  const { pkg, manifest: appManifest } = await buildApplication({
    env,
    log,
    manifest,
    snapshot,
  });

  // Ensure the manifest contains build configuration
  if (!appManifest.build) {
    throw new Error('Manifest build config not found');
  }

  const routes =
    Array.isArray(appManifest.routes) && appManifest.routes.length > 0
      ? serializeAppRoutes(appManifest.routes)
      : undefined;
  const { routes: _routes, routesUrl: _routesUrl, ...build } = appManifest.build;
  // Only the packer may set the upload pointer; API route fields are not upload metadata.
  const uploadManifest: AppBuildUploadManifest = build;
  uploadManifest.routes = routes === undefined ? undefined : ROUTES_FILE;

  const result = await pack(pkg, {
    log,
    archive: options?.archive,
    reservedFiles: [MANIFEST_FILE, ROUTES_FILE],
    content: {
      [MANIFEST_FILE]: JSON.stringify(uploadManifest, null, 2),
      ...(routes === undefined ? {} : { [ROUTES_FILE]: routes }),
      'metadata.json': JSON.stringify({
        appKey: appManifest.appKey,
        name: appManifest.appKey,
        version: appManifest.build.version,
      }),
    },
  });
  return {
    archive: result,
    manifest: appManifest,
  };
};
