import { HttpException } from './HttpException.js';

/**
 * Indicates that a scoped HTTP request was stopped before fetch because no MSAL access token
 * was available, including when the auth module is not registered.
 *
 * @example
 * ```ts
 * try {
 *   await client.json('/items', { scopes: ['api.read'] });
 * } catch (error) {
 *   if (MissingAccessTokenException.is(error)) {
 *     showSignInRequired();
 *   }
 *   throw error;
 * }
 * ```
 */
export class MissingAccessTokenException extends HttpException {
  /** Error name identifying missing-token failures across bundles. */
  public static override readonly Name = 'MissingAccessTokenException' as const;

  /** Scopes requested for the blocked HTTP call, when provided. */
  public readonly scopes?: readonly string[];

  /**
   * Identifies missing-token failures across application bundle boundaries.
   *
   * @param error - Unknown thrown value.
   * @returns Whether the value identifies a missing access token.
   */
  public static override is(error: unknown): error is MissingAccessTokenException {
    // Preserve local subclass recognition regardless of runtime scope mutations.
    if (error instanceof MissingAccessTokenException) {
      return true;
    }
    // Reject values that do not match the shared HTTP exception contract and class name.
    if (!HttpException.is(error) || error.name !== MissingAccessTokenException.Name) {
      return false;
    }
    const { scopes } = error as { scopes?: unknown };
    // Validate optional scopes before exposing a string array from another bundle.
    return (
      scopes === undefined ||
      (Array.isArray(scopes) && scopes.every((scope) => typeof scope === 'string'))
    );
  }

  /**
   * Creates an authentication failure for a request that must not be sent anonymously.
   *
   * @param message - Explains which scoped request could not acquire a token.
   * @param options - Standard error options, including an optional cause and requested scopes.
   */
  constructor(message: string, options?: ErrorOptions & { scopes?: readonly string[] }) {
    super(message, options);
    this.name = MissingAccessTokenException.Name;
    this.scopes = options?.scopes;
  }
}
