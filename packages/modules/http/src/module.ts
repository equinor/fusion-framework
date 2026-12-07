/* eslint-disable @typescript-eslint/no-explicit-any */
import { HttpClientMsal } from './lib/client/index.js';
import {
  type IHttpClientConfigurator,
  HttpClientConfigurator,
  type HttpClientOptions,
} from './configurator.js';
import { type IHttpClientProvider, HttpClientProvider } from './provider.js';

import {
  markTelemetryExportRequest,
  telemetryExportRequest,
  type Module,
  type ModuleConfigType,
  type IModuleConfigurator,
} from '@equinor/fusion-framework-module';

import type { MsalModule } from '@equinor/fusion-framework-module-msal';

import { MissingAccessTokenException } from './errors/index.js';

/**
 * Defines the type for the HTTP module, which includes:
 * - The module name: 'http'
 * - The type of the HTTP client provider, which is `IHttpClientProvider`
 * - The type of the HTTP client configurator, which is `IHttpClientConfigurator`
 */
export type HttpModule = Module<'http', IHttpClientProvider, IHttpClientConfigurator>;

/**
 * Defines the type for the HTTP module with MSAL authentication.
 *
 * This type represents the module configuration for the HTTP module, which includes:
 * - The module name: 'http'
 * - The type of the HTTP client provider, which is `IHttpClientProvider<HttpClientMsal>`
 * - The type of the HTTP client configurator, which is `IHttpClientConfigurator<HttpClientMsal>`
 * - The list of required modules, which includes the `MsalModule`
 */
export type HttpMsalModule = Module<
  'http',
  IHttpClientProvider<HttpClientMsal>,
  IHttpClientConfigurator<HttpClientMsal>,
  [MsalModule]
>;

/**
 * Default HTTP module definition for Fusion Framework applications.
 *
 * The module uses `HttpClientMsal` as the default client implementation and
 * installs a request handler that acquires bearer tokens for scoped requests.
 * Scoped requests fail before reaching the network when no token is available.
 */
export const module: HttpMsalModule = {
  name: 'http',
  /**
   * Configures the HTTP module with MSAL authentication.
   *
   * This function creates a new `HttpClientConfigurator` instance using the `HttpClientMsal` class.
   * The `HttpClientConfigurator` is responsible for configuring the HTTP client with the necessary options,
   * such as the base URL, request headers, and other settings.
   *
   * @returns A new `HttpClientConfigurator` instance configured for MSAL authentication.
   */
  configure: () => new HttpClientConfigurator(HttpClientMsal),

  /**
   * Initializes the HTTP client provider with MSAL authentication.
   *
   * This function is responsible for setting up the default HTTP request handler
   * to acquire an access token from MSAL and attach it to the request headers
   * when the request includes scopes. Scoped requests reject with
   * {@link MissingAccessTokenException} if no auth module or access token is available.
   *
   * @param config - The module configuration.
   * @param hasModule - A function to check if a module is available.
   * @param requireInstance - A function to get an instance of a module.
   * @returns A promise that resolves to the HTTP client provider.
   */
  initialize: async ({
    config,
    hasModule,
    requireInstance,
  }): Promise<HttpClientProvider<HttpClientMsal>> => {
    const httpProvider = new HttpClientProvider(config);
    const authProvider = hasModule('auth') ? await requireInstance('auth') : undefined;
    httpProvider.defaultHttpRequestHandler.set('MSAL', async (request) => {
      const { scopes = [] } = request;
      // Unscoped requests retain their existing anonymous or caller-supplied authentication.
      if (scopes.length) {
        const options = { request: { scopes } };
        // A token for telemetry delivery belongs to the export, so it carries the same
        // request-local marker; auth telemetry then skips it instead of recording the export.
        const accessToken = await authProvider?.acquireAccessToken(
          telemetryExportRequest in request ? markTelemetryExportRequest(options) : options,
        );
        // Declaring scopes requires MSAL authentication, not an anonymous fallback.
        if (!accessToken) {
          throw new MissingAccessTokenException(
            `Cannot send scoped request: no access token available for [${scopes.join(', ')}]`,
            { scopes },
          );
        }
        const headers = new Headers(request.headers);
        headers.set('Authorization', `Bearer ${accessToken}`);
        return { ...request, headers };
      }
    });
    return httpProvider;
  },
};

/**
 * Creates a module configurator for the HTTP module.
 *
 * Use this when you need lower-level access to the module configuration callback,
 * for example when registering several named clients in one setup step.
 *
 * @param configure - The callback that receives the HTTP module configuration.
 * @returns A module configurator for the HTTP module.
 */
export const configureHttp = <TRef = unknown>(
  configure: (config: ModuleConfigType<HttpMsalModule>, ref?: TRef) => void,
): IModuleConfigurator<HttpMsalModule, TRef> => ({
  module,
  configure,
});

/**
 * Creates a module configurator that registers one named HTTP client.
 *
 * This is the convenience API for the common case where a setup step only needs to
 * register one client with `baseUri`, `defaultScopes`, handlers, or a custom constructor.
 *
 * @param name - The client key used later with `createClient(name)`.
 * @param args - The named client configuration.
 * @returns A module configurator that registers the named client.
 */
export const configureHttpClient = <TRef = unknown>(
  name: string,
  args: HttpClientOptions<HttpClientMsal>,
): IModuleConfigurator<HttpMsalModule, TRef> => ({
  module,
  configure: (config: ModuleConfigType<HttpMsalModule>) => {
    config.configureClient(name, args);
  },
});

/**
 * Declares a module named '@equinor/fusion-framework-module' that contains an interface named 'Modules' with a property 'http' of type 'HttpMsalModule'.
 */
declare module '@equinor/fusion-framework-module' {
  interface Modules {
    http: HttpMsalModule;
  }
}

export default module;
