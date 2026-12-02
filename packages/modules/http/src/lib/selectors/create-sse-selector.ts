import { EMPTY, from, fromEvent, type Observable } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';

import type { ResponseSelector } from '../client/types.js';
import { ServerSentEventResponseError } from '../../errors/index.js';

/**
 * A type representing a function that parses a string into a specific data type.
 *
 * @typeParam TData - The type of the parsed data. Defaults to `unknown` if not specified.
 * @param data - The string input to be parsed.
 * @returns The parsed data of type `TData`.
 */
export type DataParser<TData = unknown> = (data: string) => TData;

const defaultDataParser: DataParser = (data: string) => {
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
};

/**
 * Represents a Server-Sent Event (SSE) with optional fields.
 */
export type ServerSentEvent<TData = unknown> = {
  id?: string;
  event?: string;
  data?: TData;
  retry?: string;
};

/**
 * Parses a single Server-Sent Event (SSE) frame into a {@link ServerSentEvent} object.
 *
 * Supports both CRLF (`\r\n`) and LF (`\n`) line endings, ignores comment lines starting with `:`,
 * and concatenates multiple `data:` lines with `\n` before invoking `dataParser`.
 *
 * @template TData - The type of the parsed `data` field in the event.
 * @param frame - Raw SSE frame text without the trailing blank-line delimiter.
 * @param dataParser - Parser function invoked once on the joined `data:` payload.
 * @returns The parsed `ServerSentEvent`, or `null` if the frame contains no fields.
 */
function parseEventFrame<TData = unknown>(
  frame: string,
  dataParser: DataParser<TData>,
): ServerSentEvent<TData> | null {
  // skip empty or whitespace-only frames produced by consecutive blank lines
  if (!frame.trim()) {
    return null;
  }

  const lines = frame.split(/\r\n|\n|\r/);
  const event: ServerSentEvent<TData> = {};
  const dataLines: string[] = [];

  // process each field line in the frame according to SSE framing rules
  for (const line of lines) {
    // skip empty lines within a frame
    if (!line) {
      // advance to the next field line because blank lines carry no field data
      continue;
    }

    const colonIndex = line.indexOf(':');

    // skip comment lines (leading ':') and malformed lines without a colon
    if (colonIndex <= 0) {
      // advance past comments and colon-less lines without adding fields
      continue;
    }

    const field = line.slice(0, colonIndex).trim();
    const rawValue = line.slice(colonIndex + 1);
    // per the SSE specification, strip a single optional leading space after the colon
    const value = rawValue.startsWith(' ') ? rawValue.slice(1) : rawValue;

    // accumulate data lines so multi-line payloads are joined before invoking dataParser
    if (field === 'data') {
      dataLines.push(value);
    } else {
      // assign metadata fields (id, event, retry, etc.) as trimmed strings
      (event as Record<string, unknown>)[field] = value.trim();
    }
  }

  // parse concatenated data lines once per event frame
  if (dataLines.length > 0) {
    event.data = dataParser(dataLines.join('\n'));
  }

  // only emit frames that contain at least one parsed field
  if (Object.keys(event).length === 0) {
    return null;
  }

  return event;
}

/**
 * Reads decoded SSE chunks from a stream reader, buffering incomplete frames across chunk
 * boundaries and flushing any trailing buffered frame when the stream ends.
 *
 * @template TData - The type of the parsed `data` field in each emitted event.
 * @param reader - The `ReadableStreamDefaultReader` supplying raw UTF-8 response bytes.
 * @param options - Optional parser, heartbeat, and event-type filter settings.
 * @returns An async generator yielding parsed `ServerSentEvent<TData>` objects.
 */
async function* readStream<TData>(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  options?: {
    dataParser?: DataParser<TData>;
    skipHeartbeats?: boolean;
    eventFilter?: string | string[];
  },
): AsyncGenerator<ServerSentEvent<TData>> {
  const skipHeartbeats = !!options?.skipHeartbeats;
  const dataParser = options?.dataParser || (defaultDataParser as DataParser<TData>);

  const eventFilter = options?.eventFilter
    ? Array.isArray(options.eventFilter)
      ? options.eventFilter
      : [options.eventFilter]
    : null;

  const decoder = new TextDecoder();
  let buffer = '';

  /**
   * Yields parsed events from raw SSE frames after applying retry delays, heartbeat skipping,
   * and event-type filtering.
   *
   * @param frames - Complete SSE frame strings to parse and process.
   * @returns An async generator yielding matching `ServerSentEvent<TData>` objects.
   */
  async function* processFrames(frames: string[]): AsyncGenerator<ServerSentEvent<TData>> {
    // a chunk may contain multiple complete SSE frames; process and emit each in turn
    for (const frame of frames) {
      const event = parseEventFrame<TData>(frame, dataParser);
      // skip empty or comment-only frames
      if (!event) {
        // nothing parsed from this frame, so move to the next one
        continue;
      }

      // a retry directive reconfigures the reconnection delay before continuing
      if (event.retry) {
        await new Promise((resolve) =>
          setTimeout(resolve, Number.parseInt(event.retry ?? '300', 10)),
        );
        // nothing to yield for a retry-only event
        if (!event.event && event.data === undefined && !event.id) {
          // retry-only frames carry no payload to emit downstream
          continue;
        }
      }

      // heartbeat filtering is opt-in via the skipHeartbeats option
      if (skipHeartbeats) {
        // Skip empty heartbeats carrying no event, data, or id
        if (!event.event && event.data === undefined && !event.id) {
          // this event carries no payload, so treat it as a heartbeat and skip it
          continue;
        }
        // Skip named heartbeat events (e.g., event: heartbeat or event: ping)
        if (event.event && ['heartbeat', 'ping'].includes(event.event)) {
          // an explicitly named heartbeat/ping event should also be skipped
          continue;
        }
      }

      // only emit events that pass the caller-provided event type filter, if any
      if (!eventFilter || (event.event && eventFilter.includes(event.event))) {
        yield event;
      }
    }
  }

  // keep reading chunks from the stream until the reader signals completion
  while (true) {
    const { done, value } = await reader.read();
    // the underlying stream has ended; flush pending decoder bytes and any trailing buffered frame
    if (done) {
      buffer += decoder.decode();
      // flush a final frame even if the stream ended without a trailing blank-line delimiter
      if (buffer.trim()) {
        yield* processFrames(buffer.split(/\r?\n\r?\n/));
      }
      // exit the read loop once all buffered frames have been emitted
      break;
    }

    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split(/\r?\n\r?\n/);
    // retain the trailing segment because it may be an incomplete frame split across chunks
    buffer = frames.pop() ?? '';

    yield* processFrames(frames);
  }
}

/**
 * Options for configuring the SSE (Server-Sent Events) selector.
 */
export type SseSelectorOptions<TData = unknown> = {
  dataParser?: DataParser<TData>;
  /**
   * A string or an array of strings specifying the events to filter.
   * Only events matching the filter will be processed. If not provided,
   * all events will be processed.
   */
  eventFilter?: string | string[];

  /**
   * A boolean indicating whether to skip processing heartbeat events.
   * Defaults to `false` if not specified.
   */
  skipHeartbeats?: boolean;

  /**
   * An `AbortSignal` that can be used to abort the SSE operation.
   * Useful for managing the lifecycle of the SSE connection.
   */
  abortSignal?: AbortSignal | null;
};

/**
 * A type alias for selecting and transforming Server-Sent Events (SSE) from an HTTP response.
 *
 * @template TData - The type of the data contained within the Server-Sent Event. Defaults to `unknown`.
 * @template TResponse - The type of the HTTP response object. Defaults to `Response`.
 *
 * This selector is used to process and extract `ServerSentEvent<TData>` objects
 * from an HTTP `Response` object, enabling custom handling of SSE data streams.
 */
export type SseSelector<TData = unknown, TResponse extends Response = Response> = ResponseSelector<
  ServerSentEvent<TData>,
  TResponse
>;

/**
 * Creates a response selector that transforms an SSE HTTP response into an Observable stream of
 * parsed {@link ServerSentEvent} objects.
 *
 * Buffers incomplete frames across `ReadableStream` chunks (including multi-byte UTF-8 sequences),
 * supports both `\r\n` and `\n` line endings, and concatenates multiple `data:` lines within an
 * event using `\n` before invoking `dataParser`.
 *
 * @template TData - The type of the parsed `data` field in each emitted event.
 * @template TResponse - The HTTP response type, defaults to `Response`.
 * @param options - Optional configuration for event filtering, heartbeat skipping, custom parsing, and abort handling.
 * @param options.eventFilter - Filter events by type (single string or array).
 * @param options.skipHeartbeats - Skip empty/heartbeat events if true.
 * @param options.dataParser - Custom parser for the joined `data:` field.
 * @param options.abortSignal - Abort signal to cancel the stream.
 * @returns An {@link SseSelector} that converts a `text/event-stream` response into an Observable of parsed events.
 * @throws {ServerSentEventResponseError} When the response is not OK, has no readable body, or does not have a `text/event-stream` Content-Type.
 *
 * @example
 * ```typescript
 * const selector = createSseSelector<{ message: string }>({ skipHeartbeats: true });
 * const events$ = client.fetch$('/events', {
 *   headers: { Accept: 'text/event-stream' },
 *   selector,
 * });
 * ```
 */
export const createSseSelector = <TData = unknown, TResponse extends Response = Response>(
  options?: SseSelectorOptions<TData>,
): SseSelector<TData, TResponse> => {
  return (response: TResponse): Observable<ServerSentEvent<TData>> => {
    // an unsuccessful HTTP status means there is no valid SSE stream to read
    if (!response.ok) {
      throw new ServerSentEventResponseError(`HTTP error! Status: ${response.status}`, response);
    }

    // a missing body means there is nothing to stream from
    if (!response.body) {
      throw new ServerSentEventResponseError('Response body is not readable', response);
    }

    // guard against consuming a non-SSE response as if it were an event stream
    if (!response.headers.get('Content-Type')?.includes('text/event-stream')) {
      throw new ServerSentEventResponseError('Response is not a text/event-stream', response);
    }

    const reader = response.body.getReader();

    return (
      from(
        readStream<TData>(reader, {
          dataParser: options?.dataParser,
          skipHeartbeats: options?.skipHeartbeats,
          eventFilter: options?.eventFilter,
        }),
      )
        // stop the stream on abort and always release the underlying reader when done
        .pipe(
          // Stop reading if the abort signal is triggered
          takeUntil(options?.abortSignal ? fromEvent(options.abortSignal, 'abort') : EMPTY),
          finalize(async () => {
            // cancel just in case of a pre-mature exit
            await reader.cancel().catch(() => {
              /** ignore cancellation errors */
            });
            reader.releaseLock();
          }),
        )
    );
  };
};

export default createSseSelector;
