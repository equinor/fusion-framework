import type { MockOverride } from './types.js';

/**
 * In-memory operation overrides scoped to one mock-auth browser session.
 *
 * @remarks
 * Parallel Playwright workers share one mock-server process. Keeping overrides per session lets
 * each browser context steer its own responses without changing what other contexts receive.
 * Global overrides registered without a session still apply to every caller underneath these.
 */
export class SessionOverrideStore {
  #sessions = new Map<string, Map<string, MockOverride>>();

  /**
   * Registers or replaces an override for one session.
   *
   * @param sessionId - Opaque mock-auth session identifier.
   * @param serviceKey - Service the operation belongs to.
   * @param operationId - Operation whose response is replaced.
   * @param override - Response to serve for this session only.
   */
  public set(
    sessionId: string,
    serviceKey: string,
    operationId: string,
    override: MockOverride,
  ): void {
    let overrides = this.#sessions.get(sessionId);
    // A session gets its own map on first use so reset can drop it in one step.
    if (!overrides) {
      overrides = new Map();
      this.#sessions.set(sessionId, overrides);
    }
    overrides.set(SessionOverrideStore.#key(serviceKey, operationId), override);
  }

  /**
   * Reads a session's override for one operation.
   *
   * @param sessionId - Opaque mock-auth session identifier.
   * @param serviceKey - Service the operation belongs to.
   * @param operationId - Matched operation.
   * @returns The override, or `undefined` when the session has none for the operation.
   */
  public get(sessionId: string, serviceKey: string, operationId: string): MockOverride | undefined {
    return this.#sessions.get(sessionId)?.get(SessionOverrideStore.#key(serviceKey, operationId));
  }

  /**
   * Drops every override one session registered.
   *
   * @param sessionId - Opaque mock-auth session identifier.
   */
  public delete(sessionId: string): void {
    this.#sessions.delete(sessionId);
  }

  /** Drops every session's overrides when the whole server resets. */
  public clear(): void {
    this.#sessions.clear();
  }

  /**
   * Builds the lookup key for one service operation.
   *
   * @param serviceKey - Service the operation belongs to.
   * @param operationId - Operation identifier.
   * @returns A key unique across services.
   */
  static #key(serviceKey: string, operationId: string): string {
    // Service keys never contain a slash because they are a single URL path segment.
    return `${serviceKey}/${operationId}`;
  }
}
