import type { Observable } from 'rxjs';
import type { FetchRequestInit, FetchRequest, FetchResponse } from './index.js';
import { HttpClient } from './client.js';

/**
 * Extends the `FetchRequest` type with an optional `scopes` property, which is an array of strings representing the scopes to be used for the request.
 * This type is used to represent a request that requires authentication using the MSAL (Microsoft Authentication Library) library.
 */
type MsalFetchRequest = FetchRequest & { scopes?: string[] };

/**
 * Extends the `FetchRequestInit` type with an optional `scopes` property, which is an array of strings representing the scopes to be used for the request.
 * This type is used to represent a request that requires authentication using the MSAL (Microsoft Authentication Library) library.
 *
 * @template TReturn - The type of the response object. Defaults to `unknown`.
 * @template TRequest - The type of the request object. Defaults to `FetchRequest`.
 * @template TResponse - The type of the response object. Defaults to `Response`.
 */
type MsalFetchRequestInit<
  TReturn = unknown,
  TRequest = FetchRequest,
  TResponse = FetchResponse,
> = FetchRequestInit<TReturn, TRequest, TResponse> & Pick<MsalFetchRequest, 'scopes'>;

/**
 * Extends the `HttpClient` class to provide MSAL (Microsoft Authentication Library) authentication support.
 *
 * The `HttpClientMsal` class is responsible for handling requests that require authentication using the MSAL library.
 * It extends the `HttpClient` class and adds the following functionality:
 *
 * - `defaultScopes`: An array of strings representing the default scopes to be used for all requests, unless overridden in the request object.
 * - `fetch$`: Overrides the `fetch$` method of the `HttpClient` class to add MSAL authentication support. It takes an optional `MsalFetchRequestInit` object, which can include the `scopes` property to specify the scopes to be used for the request.
 *   - If `scopes` is provided in the `MsalFetchRequestInit` object, it will be used in addition to the `defaultScopes`.
 *   - If `scopes` is not provided, only the `defaultScopes` will be used.
 *
 * @template TRequest - The type of the request object. Defaults to `MsalFetchRequest`.
 * @template TResponse - The type of the response object. Defaults to `FetchResponse`.
 */
export class HttpClientMsal<
  TRequest extends MsalFetchRequest = MsalFetchRequest,
  TResponse extends FetchResponse = FetchResponse,
> extends HttpClient<TRequest, TResponse> {
  /**
   * An array of default scopes to be used for all requests, unless overridden in the request object.
   * This property is used by the `HttpClientMsal` class to add MSAL authentication support to requests.
   */
  public defaultScopes: string[] = [];

  /**
   * Checks whether the resolved request URL shares the same origin as this client's base URI.
   *
   * Used to prevent {@link defaultScopes} from being automatically attached to requests that
   * resolve to a foreign origin (for example via scheme-relative or backslash-prefixed paths).
   *
   * @param path - The request path passed to {@link fetch$}.
   * @returns `true` when the resolved URL origin matches the configured base URI origin.
   */
  protected _isSameOrigin(path: string): boolean {
    const baseOrigin = new URL(
      this.uri,
      this.uri.startsWith('http') ? undefined : window.location.origin,
    ).origin;
    const resolvedOrigin = new URL(this._resolveUrl(path)).origin;
    return resolvedOrigin === baseOrigin;
  }

  /**
   * Fetches a resource from the specified path, with optional MSAL authentication scopes.
   *
   * This method extends the `HttpClient.fetch$` method to add support for MSAL authentication.
   * Default scopes are merged only when the resolved URL matches this client's configured origin
   * so bearer tokens are not forwarded to foreign origins.
   * - If `init.scopes` is provided on a same-origin request, it is combined with `defaultScopes`.
   * - If `init.scopes` is not provided on a same-origin request, only `defaultScopes` are used.
   * - On a foreign-origin resolution, `defaultScopes` are omitted and only explicit `init.scopes` (if any) are used.
   *
   * @overrides HttpClient.fetch$
   *
   * @template T - The expected response type.
   * @param path - The path to the resource to fetch.
   * @param init - An optional `MsalFetchRequestInit` object that can include the `scopes` property.
   * @returns An `Observable` that emits the fetched resource.
   */
  public fetch$<T = TResponse>(
    path: string,
    init?: MsalFetchRequestInit<T, TRequest, TResponse>,
  ): Observable<T> {
    // Only attach defaultScopes when the resolved request stays on the configured client origin
    const defaultScopes = this._isSameOrigin(path) ? this.defaultScopes : [];
    const args = {
      ...init,
      scopes: defaultScopes.concat(init?.scopes || []),
    } as FetchRequestInit<T, TRequest, TResponse>;

    return super._fetch$(path, args);
  }
}

export default HttpClientMsal;
