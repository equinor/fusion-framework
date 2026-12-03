/* eslint-disable @typescript-eslint/ban-ts-comment */
import { describe, it, expect, vi } from 'vitest';
import { lastValueFrom, of } from 'rxjs';
import { toArray } from 'rxjs/operators';
import {
  capitalizeRequestMethodOperator,
  type ProcessOperator,
  requestValidationOperator,
  sseMap,
} from '../src/lib/operators';
import type { FetchRequest } from '../src/lib';

const executeOperator = <R, O extends ProcessOperator<FetchRequest, R>>(
  operator: O,
  request: Parameters<O>[0],
): Promise<ReturnType<O>> => {
  return new Promise((resolve, rejects) => {
    try {
      resolve(operator(request) as ReturnType<O>);
    } catch (error) {
      rejects(error);
    }
  });
};

describe('capitalizeRequestMethodOperator', () => {
  it('should capitalize request method', async () => {
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementationOnce((msg) => {
      expect(msg).toMatch(/RFC 7231/);
    });

    const operator = capitalizeRequestMethodOperator();

    const result = executeOperator(operator, { method: 'get' });

    await expect(result).resolves.toMatchObject({ method: 'GET' });
    expect(consoleWarn).toHaveBeenCalled();
  });

  it('should handle undefined request method', async () => {
    const operator = capitalizeRequestMethodOperator();

    const result = executeOperator(operator, { method: undefined });

    await expect(result).resolves.toMatchObject({ method: undefined });
  });
});

describe('requestValidationOperator', () => {
  /**
   * A mock FetchRequest object used for testing purposes.
   */
  const mockRequest: FetchRequest = Object.freeze({
    method: 'GET',
    uri: 'https://foo.bar',
    path: 'api',
  });

  it('should pass validation for valid request parameters', async () => {
    const operator = requestValidationOperator();

    const result = executeOperator(operator, mockRequest);

    await expect(result).resolves.toBeUndefined();
  });

  it('should parse valid request parameters', async () => {
    const operator = requestValidationOperator({ parse: true });

    const result = executeOperator(operator, mockRequest);

    await expect(result).resolves.toStrictEqual(mockRequest);
  });

  it('should allow additional properties when strict validation is disabled', async () => {
    const operator = requestValidationOperator({ parse: true });

    const result = executeOperator(operator, {
      ...mockRequest,
      // @ts-expect-error
      additionalProperty: 'some-value',
    });

    await expect(result).resolves.toMatchObject(mockRequest);
    await expect(result).resolves.toHaveProperty('additionalProperty', 'some-value');
  });

  it('should remove additional properties when strict validation is enabled', async () => {
    const operator = requestValidationOperator({ parse: true, strict: true });

    const result = executeOperator(operator, {
      ...mockRequest,
      // @ts-expect-error
      additionalProperty: 'some-value',
      method: 'GET',
    });

    await expect(result).resolves.toStrictEqual(mockRequest);
    await expect(result).resolves.not.toHaveProperty('additionalProperty');
  });

  it('should throw an error for invalid request parameters', async () => {
    const operator = requestValidationOperator({ parse: true });

    const result = executeOperator(operator, {
      ...mockRequest,
      method: 'GETS', // invalid method
    });

    await expect(result).rejects.toThrowError('RFC 2615');
  });

  it('should accept standard Fetch tuple headers, null body, and ArrayBufferView without logging errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const operator = requestValidationOperator();

    await expect(
      executeOperator(operator, {
        ...mockRequest,
        method: 'POST',
        headers: [
          ['Accept', 'application/json, text/event-stream'],
          ['X-Session-Id', 'session-1'],
        ],
        body: null,
        referrerPolicy: '',
        signal: null,
      }),
    ).resolves.toBeUndefined();

    await expect(
      executeOperator(operator, {
        ...mockRequest,
        method: 'POST',
        headers: [['Content-Type', 'application/octet-stream']],
        body: new Uint8Array([1, 2, 3]),
      }),
    ).resolves.toBeUndefined();

    await expect(
      executeOperator(operator, {
        ...mockRequest,
        method: 'POST',
        body: new DataView(new ArrayBuffer(4)),
      }),
    ).resolves.toBeUndefined();

    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('should reject malformed tuple headers and plain-object bodies', async () => {
    const operator = requestValidationOperator({ parse: true });

    await expect(
      executeOperator(operator, {
        ...mockRequest,
        // @ts-expect-error intentionally invalid single-element tuple
        headers: [['Accept']],
      }),
    ).rejects.toThrow();

    await expect(
      executeOperator(operator, {
        ...mockRequest,
        // @ts-expect-error intentionally invalid plain object body
        body: { invalid: true },
      }),
    ).rejects.toThrow();
  });
});

describe('sseMap', () => {
  it('should map SSE responses through the operators index export', async () => {
    const response = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('data: {"key": "value"}\n\n'));
          controller.close();
        },
      }),
      {
        headers: { 'Content-Type': 'text/event-stream' },
        status: 200,
      },
    );

    const events = await lastValueFrom(
      of(response)
        // parse the SSE stream and collect every emitted event into a single array
        .pipe(sseMap<{ key: string }>(), toArray()),
    );

    expect(events).toEqual([{ data: { key: 'value' } }]);
  });
});
