import { describe, it, expect, vi } from 'vitest';
import { ServerSentEventResponseError } from '../src/errors/index.js';
import { createSseSelector, type ServerSentEvent } from '../src/lib/selectors';
import { of, lastValueFrom } from 'rxjs';
import { concatMap, scan } from 'rxjs/operators';

// Helper to create a mock Response
function createMockResponse(
  bodyChunks: (Uint8Array | null)[],
  headers: Record<string, string> = { 'Content-Type': 'text/event-stream' },
  status = 200,
): Response {
  const body = new ReadableStream({
    start(controller) {
      // feed each chunk to the stream, treating a null chunk as end-of-stream
      for (const chunk of bodyChunks) {
        // a null chunk signals the mock stream should close early
        if (chunk === null) {
          controller.close();
          // nothing left to enqueue once the stream is closed
          break;
        }
        controller.enqueue(chunk);
      }
      controller.close();
    },
  });
  return new Response(body, { status, headers });
}

describe('createSseSelector', () => {
  it('emits parsed events from a valid SSE response', async () => {
    const chunks = [new Uint8Array(new TextEncoder().encode('data: {"key": "value"}\n\n'))];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();
    const events = await lastValueFrom(
      of(response)
        // parse the SSE stream into individual events and collect them into an array
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );
    expect(events).toEqual([{ data: { key: 'value' } }]);
  });

  it('throws on non-200 response', () => {
    const response = createMockResponse([], {}, 500);
    const selector = createSseSelector();

    expect(() => selector(response)).toThrowError(
      new ServerSentEventResponseError('HTTP error! Status: 500', response),
    );
  });

  it('throws on missing body', () => {
    const response = new Response(null, {
      headers: { 'Content-Type': 'text/event-stream' },
    });
    const selector = createSseSelector();

    expect(() => selector(response)).toThrowError(
      new ServerSentEventResponseError('Response body is not readable', response),
    );
  });

  it('throws on invalid Content-Type', () => {
    const response = createMockResponse([], { 'Content-Type': 'application/json' });
    const selector = createSseSelector();

    expect(() => selector(response)).toThrowError(
      new ServerSentEventResponseError('Response is not a text/event-stream', response),
    );
  });

  it('filters events by event type', async () => {
    const chunks = [
      new Uint8Array(new TextEncoder().encode('event: message\ndata: {"key": "value"}\n\n')),
      new Uint8Array(new TextEncoder().encode('event: other\ndata: {"other": "data"}\n\n')),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector({ eventFilter: 'message' });
    const events = await lastValueFrom(
      of(response)
        // parse the SSE stream into individual events and collect them into an array
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ event: 'message', data: { key: 'value' } }]);
  });

  it('skips heartbeat events when skipHeartbeats is true', async () => {
    const chunks = [
      new Uint8Array(new TextEncoder().encode(':heartbeat\n\n')), // Heartbeat
      new Uint8Array(new TextEncoder().encode('event: heartbeat\n\n')), // Heartbeat
      new Uint8Array(new TextEncoder().encode('event: ping\n\n')), // Heartbeat
      new Uint8Array(new TextEncoder().encode('data: {"key": "value"}\n\n')),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector({ skipHeartbeats: true });
    const events = await lastValueFrom(
      of(response)
        // parse the SSE stream into individual events and collect them into an array
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: { key: 'value' } }]);
  });

  it('retries on retry event with specified delay', async () => {
    const chunks = [
      new Uint8Array(new TextEncoder().encode('data: {"foo": "value1"}\n\n')),
      new Uint8Array(new TextEncoder().encode('retry: 100\n\n')),
      new Uint8Array(new TextEncoder().encode('data: {"bar": "value2"}\n\n')),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse the SSE stream into individual events and collect them into an array
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: { foo: 'value1' } }, { data: { bar: 'value2' } }]);
  });

  it('stops on abort signal', async () => {
    const abortController = new AbortController();
    const chunks = [
      new Uint8Array(new TextEncoder().encode('data: {"key": "value"}\n\n')),
      new Uint8Array(new TextEncoder().encode('retry: 100\n\n')),
      new Uint8Array(new TextEncoder().encode('data: {"next": "event"}\n\n')),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector({ abortSignal: abortController.signal });
    const eventsPromise = lastValueFrom(
      of(response)
        // parse the SSE stream into individual events and collect them into an array
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    await new Promise((resolve) => setTimeout(resolve, 50));
    abortController.abort();

    const events = await eventsPromise;

    expect(events).toEqual([{ data: { key: 'value' } }]);
  });

  it('buffers incomplete SSE frames split across ReadableStream chunks', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode('data: {"a":'),
      encoder.encode(' 1}\n\ndata: {"b":'),
      encoder.encode(' 2}\r\n\r'),
      encoder.encode('\ndata: {"c": 3}\r\n\r\n'),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse the chunked SSE stream and collect emitted events
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: { a: 1 } }, { data: { b: 2 } }, { data: { c: 3 } }]);
  });

  it('flushes a trailing buffered frame cleanly when the stream ends without a final blank line', async () => {
    const encoder = new TextEncoder();
    const chunks = [encoder.encode('data: {"first": 1}\n\ndata: {"last": 2}')];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // collect both delimited and EOF-flushed SSE events
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: { first: 1 } }, { data: { last: 2 } }]);
  });

  it('preserves multi-byte UTF-8 sequences split across chunks', async () => {
    const bytes = new TextEncoder().encode('data: {"emoji":"🚀","city":"Tromsø"}\n\n');
    // find the 4-byte UTF-8 sequence for '🚀' (0xF0 0x9F 0x9A 0x80) and split right through the middle
    const emojiStart = bytes.indexOf(0xf0);
    const chunks = [bytes.slice(0, emojiStart + 2), bytes.slice(emojiStart + 2)];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse the split multi-byte UTF-8 SSE stream
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: { emoji: '🚀', city: 'Tromsø' } }]);
  });

  it('supports CRLF line endings and joins multiple data lines with newline before invoking dataParser', async () => {
    const encoder = new TextEncoder();
    const dataParser = vi.fn((raw: string) => raw);
    const chunks = [encoder.encode('event: note\r\nid: 7\r\ndata: line1\r\ndata: line2\r\n\r\n')];
    const response = createMockResponse(chunks);
    const selector = createSseSelector({ dataParser });

    const events = await lastValueFrom(
      of(response)
        // parse CRLF multi-line SSE frame with custom dataParser
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(dataParser).toHaveBeenCalledTimes(1);
    expect(dataParser).toHaveBeenCalledWith('line1\nline2');
    expect(events).toEqual([{ event: 'note', id: '7', data: 'line1\nline2' }]);
  });

  it('parses multi-line JSON payloads split across multiple data lines', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode('event: update\r\ndata: {\r\ndata:   "count": 2\r\ndata: }\r\n\r\n'),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse multi-line JSON payload with default dataParser
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ event: 'update', data: { count: 2 } }]);
  });

  it('parses bare CR line endings including split across chunks', async () => {
    const encoder = new TextEncoder();
    const chunks = [encoder.encode('data: one\r'), encoder.encode('\rdata: two\r\r')];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse bare-CR SSE events including a CR-CR boundary split across chunks
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: 'one' }, { data: 'two' }]);
  });

  it('handles CRLF split across chunks with an intervening empty chunk', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode('data: one\r'),
      new Uint8Array(0),
      encoder.encode('\n\r'),
      encoder.encode('\ndata: two\r\n\r\n'),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse split CRLF boundaries without creating spurious empty events across zero-byte chunks
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: 'one' }, { data: 'two' }]);
  });

  it('discards repeated comment-only keepalive lines without blank lines before an event', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode(': keepalive\n'),
      encoder.encode(': keepalive\n'),
      encoder.encode(': keepalive\n'),
      encoder.encode('event: message\ndata: {"ok":true}\n\n'),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // stream comment-only keepalives without blank lines followed by a real event
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ event: 'message', data: { ok: true } }]);
  });

  it('treats colonless field lines as empty values while ignoring comments and whitespace-only lines', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode('   \n: comment\n\n'),
      encoder.encode('data: first\ndata\ndata: last\n\n'),
      encoder.encode('data\n\n'),
    ];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse colonless data lines while ignoring whitespace-only and comment lines
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ data: 'first\n\nlast' }, { data: '' }]);
  });

  it('preserves remaining whitespace in metadata field values after stripping at most one leading space', async () => {
    const encoder = new TextEncoder();
    const chunks = [encoder.encode('id:  cursor  \nevent:  custom  \ndata: ok\n\n')];
    const response = createMockResponse(chunks);
    const selector = createSseSelector();

    const events = await lastValueFrom(
      of(response)
        // parse metadata fields containing extra leading and trailing spaces
        .pipe(
          concatMap(selector),
          scan((acc, event) => [...acc, event], [] as ServerSentEvent[]),
        ),
    );

    expect(events).toEqual([{ id: ' cursor  ', event: ' custom  ', data: 'ok' }]);
  });
});
