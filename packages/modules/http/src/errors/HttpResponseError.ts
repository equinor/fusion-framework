import { HttpException } from './HttpException.js';

/**
 * Represents an error that occurs when handling an HTTP response.
 * @template TResponse The type of the HTTP response.
 */
export class HttpResponseError<TResponse = Response> extends HttpException {
  /** Error name identifying generic HTTP response failures across bundles. */
  public static override readonly Name: string = 'HttpResponseError';

  /**
   * Identifies HTTP response failures, including JSON, SSE, and custom response subclasses.
   *
   * Only the presence of `response` is checked; its runtime shape is not validated.
   *
   * @param error - Unknown thrown value, possibly from another bundle.
   * @returns Whether the value is a response error with an unknown response payload.
   */
  public static override is(error: unknown): error is HttpResponseError<unknown> {
    return error instanceof HttpResponseError || (HttpException.is(error) && 'response' in error);
  }

  /**
   * @param message - The error message.
   * @param response - The HTTP response associated with the error.
   * @param options - Additional error options.
   */
  constructor(
    message: string,
    public readonly response: TResponse,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = HttpResponseError.Name;
  }
}

export default HttpResponseError;
