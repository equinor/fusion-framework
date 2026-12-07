import AdmZip from 'adm-zip';

import type { ReadResult as PackageInfo } from 'read-package-up';

import { dirname, resolve } from 'node:path';
import { mkdir, stat } from 'node:fs/promises';

import { formatByteSize, formatPath, chalk, type ConsoleLogger } from './utils/index.js';
import { fileExistsSync } from '../lib/utils/index.js';

/* Files to add to zip package */
const addFiles = ['package.json', 'LICENSE.md', 'README.md', 'CHANGELOG.md'];

/**
 * Options for packaging an application bundle into a zip archive.
 *
 * This type defines the optional parameters for the {@link pack} function, including
 * the build directory, archive output path, logger, and additional content to include.
 *
 * @property buildDir - Directory containing build output to include in the archive (default: 'dist').
 * @property archive - Path to the output archive file (optional).
 * @property log - Logger instance for outputting progress and debug information (optional).
 * @property content - Additional files to include in the archive as a record of filename to content.
 * @property reservedFiles - Archive paths that may only be supplied through `content`.
 *
 * @public
 */
type Options = {
  buildDir?: string;
  archive?: string;
  log?: ConsoleLogger | null;
  content?: Record<string, string>;
  reservedFiles?: readonly string[];
};

/**
 * Packages an application build directory and additional files into a zip archive.
 *
 * This function validates the build directory, adds build output and standard files (e.g., package.json, README.md),
 * and optionally writes the archive to disk. It supports adding extra content and provides detailed logging.
 *
 * @param pkg - The resolved package info from package.json.
 * @param options - Packaging options including build directory, archive path, logger, and extra content.
 * @returns The AdmZip instance representing the created archive.
 * @throws If the build directory does not exist, a reserved path is already present, or writing fails.
 * @public
 */
export const pack = async (pkg: PackageInfo, options?: Options): Promise<AdmZip> => {
  const { archive, log, reservedFiles = [], content = {} } = options ?? {};

  // Resolve the path to the package root and build directory
  const pkgPath = dirname(pkg.path);
  const buildDir = options?.buildDir ?? 'dist';
  const buildDirPath = resolve(pkgPath, buildDir);

  // Ensure the build directory exists and is a directory
  if (!(await stat(buildDirPath)).isDirectory()) {
    throw new Error(`Build directory ${buildDir} does not exist`);
  }

  log?.log(chalk.bold('Starting to pack bundle'));

  // Create a new zip archive
  const bundle = new AdmZip();

  // Add the build directory to the archive under its own folder
  bundle.addLocalFolder(buildDirPath, buildDir);

  function addContent(name: string, data: string): void {
    bundle.addFile(name, Buffer.from(data));
    log?.info('📄', formatPath(name, { relative: true }));
  }

  // Local files still take precedence over ordinary content, as before.
  for (const [name, data] of Object.entries(content)) {
    // Defer reserved entries so we can distinguish them from local files.
    if (!reservedFiles.includes(name)) addContent(name, data);
  }

  log?.info('📂', formatPath(buildDirPath, { relative: true }));

  // Add standard files and any files listed in package.json 'files' array
  for (const file of addFiles.concat(pkg.packageJson.files ?? [])) {
    const filePath = resolve(pkgPath, file);
    const fileDir = dirname(filePath.replace(pkgPath, ''));
    // Only bundle files that actually exist on disk
    if (fileExistsSync(filePath)) {
      bundle.addLocalFile(filePath, fileDir);
      log?.info('📄', formatPath(filePath, { relative: true }));
    } else {
      log?.warn(chalk.dim('📄', formatPath(filePath, { relative: true })));
    }
  }

  // Wait until the ZIP library has resolved the names of all local files.
  for (const name of reservedFiles) {
    // A second source could replace a generated file or leave an orphaned sidecar.
    if (bundle.getEntry(name) || bundle.getEntry(`${name}/`)) {
      throw new Error(
        `Cannot pack '${name}': this archive path is reserved for generated content.`,
      );
    }

    const data = content[name];
    // A reserved path can be intentionally absent, e.g. when the app opts out of routes.
    if (data !== undefined) addContent(name, data);
  }

  // If an archive path is provided, write the zip file to disk
  if (archive) {
    // Ensure the output directory exists
    if (!fileExistsSync(dirname(archive))) {
      await mkdir(dirname(archive), { recursive: true });
    }

    log?.start('compressing content');
    await bundle.writeZipPromise(archive);
    log?.succeed('📚', formatPath(archive, { relative: true }), formatByteSize(archive));
  }

  // Return the AdmZip instance for further use or testing
  return bundle;
};

// Export as default for compatibility with import patterns
export default pack;
