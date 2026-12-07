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
 * Applies a single non-empty SSE field line to the pending event accumulator.
 *
 * Comment lines (starting with `:`) and whitespace-only lines are ignored immediately so idle
 * heartbeat comments do not accumulate in memory. Colonless lines are treated as fields with an
 * empty value (`""`). Per the SSE specification, at most one leading space after the colon is
 * stripped while preserving all remaining whitespace in both `data` and metadata field values.
 *
 * @template TData - The type of the parsed `data` field in the event.
 * @param line - A single complete SSE line without its trailing line-ending characters.
 * @param event - Mutable event object accumulating non-data metadata fields for the current frame.
 * @param dataLines - Mutable array accumulating raw `data:` values for the current frame.
 * @returns `true` if the line populated a field on the pending event; `false` if ignored.
 */
function applyEventLine<TData = unknown>(
  line: string,
  event: ServerSentEvent<TData>,
  dataLines: string[],
): boolean {
  const colonIndex = line.indexOf(':');

  // ignore comment lines (leading ':')
  if (colonIndex === 0) {
    return false;
  }

  const field = (colonIndex === -1 ? line : line.slice(0, colonIndex)).trim();
  // ignore whitespace-only lines or lines with a whitespace-only field name
  if (!field) {
    return false;
  }

  // colonless lines specify a field with an empty value per the SSE specification
  const rawValue = colonIndex === -1 ? '' : line.slice(colonIndex + 1);
  // per the SSE specification, strip a single optional leading space after the colon
  const value = rawValue.startsWith(' ') ? rawValue.slice(1) : rawValue;

  // accumulate data lines so multi-line payloads are joined with '\n' before calling dataParser
  if (field === 'data') {
    dataLines.push(value);
  } else {
    // assign metadata fields (id, event, retry, etc.) preserving remaining whitespace
    (event as Record<string, unknown>)[field] = value;
  }

  return true;
}

/**
 * Finalizes the accumulated fields and `data:` lines of a completed SSE frame into a
 * {@link ServerSentEvent} object.
 *
 * @template TData - The type of the parsed `data` field in the event.
 * @param event - Accumulated metadata fields for the current frame.
 * @param dataLines - Accumulated `data:` line values to join with `\n` before parsing.
 * @param dataParser - Parser function invoked once on the joined `data:` payload.
 * @returns The finalized `ServerSentEvent`, or `null` if no fields were recorded.
 */
function finalizeEvent<TData = unknown>(
  event: ServerSentEvent<TData>,
  dataLines: string[],
  dataParser: DataParser<TData>,
): ServerSentEvent<TData> | null {
  // parse concatenated data lines once per completed event frame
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
 * Reads decoded SSE chunks from a stream reader, parsing lines incrementally across chunk
 * boundaries in linear time without rescanning earlier payload or buffering comment heartbeats,
 * and flushing any trailing buffered event when the stream ends.
 *
 * Supports LF (`\n`), CRLF (`\r\n`, including split across chunks), and bare CR (`\r`) line endings.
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
  let pendingLine = '';
  let skipLeadingLf = false;
  let currentEvent: ServerSentEvent<TData> = {};
  let dataLines: string[] = [];
  let hasFields = false;

  /**
   * Applies retry delays, heartbeat skipping, and event-type filtering to a finalized event
   * before yielding it downstream.
   *
   * @param event - Finalized `ServerSentEvent` ready for filtering and emission.
   * @returns An async generator yielding the event if it passes configured filters.
   */
  async function* emitEvent(event: ServerSentEvent<TData>): AsyncGenerator<ServerSentEvent<TData>> {
    // a retry directive reconfigures the reconnection delay before continuing
    if (event.retry) {
      await new Promise((resolve) =>
        setTimeout(resolve, Number.parseInt(event.retry ?? '300', 10)),
      );
      // nothing to yield for a retry-only event
      if (!event.event && event.data === undefined && !event.id) {
        return;
      }
    }

    // heartbeat filtering is opt-in via the skipHeartbeats option
    if (skipHeartbeats) {
      // Skip empty heartbeats carrying no event, data, or id
      if (!event.event && event.data === undefined && !event.id) {
        return;
      }
      // Skip named heartbeat events (e.g., event: heartbeat or event: ping)
      if (event.event && ['heartbeat', 'ping'].includes(event.event)) {
        return;
      }
    }

    // only emit events that pass the caller-provided event type filter, if any
    if (!eventFilter || (event.event && eventFilter.includes(event.event))) {
      yield event;
    }
  }

  /**
   * Finalizes and clears the current event accumulator, yielding the resulting event when present.
   *
   * @returns An async generator yielding the flushed `ServerSentEvent` if non-empty.
   */
  async function* dispatchCurrentEvent(): AsyncGenerator<ServerSentEvent<TData>> {
    // skip empty dispatches caused by consecutive blank lines or comment-only frames
    if (!hasFields) {
      return;
    }
    const event = finalizeEvent(currentEvent, dataLines, dataParser);
    currentEvent = {};
    dataLines = [];
    hasFields = false;
    // yield only when finalization produced at least one field
    if (event) {
      yield* emitEvent(event);
    }
  }

  /**
   * Scans a decoded text chunk linearly for `\n`, `\r\n`, and bare `\r` line endings, updating
   * the pending event accumulator and dispatching events on blank lines without rescanning
   * prior chunks.
   *
   * @param chunk - Newly decoded UTF-8 text from the current stream chunk.
   * @returns An async generator yielding any complete events finished within `chunk`.
   */
  async function* processChunk(chunk: string): AsyncGenerator<ServerSentEvent<TData>> {
    // preserve skipLeadingLf across empty chunks produced by split multi-byte UTF-8 sequences
    if (chunk.length === 0) {
      return;
    }

    let offset = 0;
    // when the previous chunk ended with CR, consume a paired LF at the start of this chunk
    if (skipLeadingLf) {
      skipLeadingLf = false;
      // treat CR + LF across chunk boundary as a single CRLF line ending
      if (chunk.charCodeAt(0) === 10 /* \n */) {
        offset = 1;
      }
    }

    let lineStart = offset;
    // scan each character once to extract complete lines terminated by LF, CRLF, or bare CR
    for (let i = offset; i < chunk.length; i++) {
      const code = chunk.charCodeAt(i);
      // keep advancing until a CR or LF line terminator is encountered
      if (code !== 10 /* \n */ && code !== 13 /* \r */) {
        // remain inside the current line until an end-of-line character is reached
        continue;
      }

      const segment = chunk.slice(lineStart, i);
      const line = pendingLine ? pendingLine + segment : segment;
      pendingLine = '';

      // consume paired LF after CR within this chunk, or defer LF consumption if CR is at chunk end
      if (code === 13 /* \r */) {
        // inspect the next character when available to distinguish CRLF from bare CR
        if (i + 1 < chunk.length) {
          // advance past the LF of an in-chunk CRLF pair so it does not trigger a blank line
          if (chunk.charCodeAt(i + 1) === 10 /* \n */) {
            i++;
          }
        } else {
          skipLeadingLf = true;
        }
      }

      lineStart = i + 1;

      // an empty line terminates the current SSE frame and dispatches any accumulated event
      if (line.length === 0) {
        yield* dispatchCurrentEvent();
      } else if (applyEventLine(line, currentEvent, dataLines)) {
        hasFields = true;
      }
    }

    // retain only the incomplete trailing line segment for the next chunk
    if (lineStart < chunk.length) {
      pendingLine += chunk.slice(lineStart);
    }
  }

  // keep reading chunks from the stream until the reader signals completion
  while (true) {
    const { done, value } = await reader.read();
    // the underlying stream has ended; flush pending decoder bytes, incomplete line, and trailing event
    if (done) {
      yield* processChunk(decoder.decode());
      // apply any final line that lacked a trailing newline before EOF
      if (pendingLine.length > 0) {
        // record fields from the final partial line if present
        if (applyEventLine(pendingLine, currentEvent, dataLines)) {
          hasFields = true;
        }
        pendingLine = '';
      }
      yield* dispatchCurrentEvent();
      // exit the read loop once all buffered lines and events have been flushed
      break;
    }

    yield* processChunk(decoder.decode(value, { stream: true }));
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
