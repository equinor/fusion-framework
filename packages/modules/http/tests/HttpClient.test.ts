import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { lastValueFrom } from 'rxjs';
import { toArray } from 'rxjs/operators';

import { Errors, HttpClientProvider, type IHttpClient } from '../src';
import { HttpClientConfigurator } from '../src/configurator';
import { HttpClient, HttpClientMsal } from '../src/lib';
import { HttpResponseHandler } from '../src/lib/operators';

let provider: HttpClientProvider;

describe('HttpClient', () => {
  beforeEach(() => {
    const config = new HttpClientConfigurator(HttpClient);
    config.configureClient('foo', 'http://localhost:3000');
    provider = new HttpClientProvider(config);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create instance', () => {
    const client = provider.createClient('foo');
    expect(client).toBeDefined();
    expect(client.uri).toBe('http://localhost:3000');
  });

  it('should allow providing headers in request', async () => {
    const client = provider.createClient('foo');
    client.requestHandler.setHeader('x-foo', 'bar');

    const request = await lastValueFrom(
      client.requestHandler.process({
        path: '/api',
        uri: client.uri,
        headers: { 'x-bar': 'baz' },
      }),
    );

    const headers = request.headers as Headers;
    expect(headers.get('x-foo')).toBe('bar');
    expect(headers.get('x-bar')).toBe('baz');
  });

  it('should not modify configured headers', async () => {
    const fooClient = provider.createClient('foo');
    fooClient.requestHandler.setHeader('x-foo', 'bar');

    const fooRequest = await lastValueFrom(
      fooClient.requestHandler.process({ path: '/api', uri: fooClient.uri }),
    );

    expect((fooRequest.headers as Headers)?.get('x-foo')).toBe('bar');

    const barClient = provider.createClient('foo');
    const barRequest = await lastValueFrom(
      barClient.requestHandler.process({ path: '/api', uri: barClient.uri }),
    );

    expect((barRequest.headers as Headers)?.get('x-foo')).toBeUndefined();
  });

  it('should execute configured response handlers from client options', async () => {
    const responseSpy = vi.fn();
    const config = new HttpClientConfigurator(HttpClient);

    config.configureClient('bar', {
      baseUri: 'http://localhost:3000',
      responseHandler: new HttpResponseHandler({
        'response-spy': responseSpy,
      }),
    });

    const localProvider = new HttpClientProvider(config);
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }));

    await localProvider.createClient('bar').fetch('/api');

    expect(responseSpy).toHaveBeenCalledTimes(1);
  });

  it('should emit the original path on the request stream', async () => {
    const requestSpy = vi.fn();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }));

    const client = provider.createClient('foo');
    const subscription = client.request$.subscribe(requestSpy);

    await client.fetch('/api');
    subscription.unsubscribe();

    expect(requestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        path: '/api',
        uri: 'http://localhost:3000/api',
      }),
    );
  });

  it('should throw when a configured client cannot be found', () => {
    expect(() => provider.createClient('missing-client')).toThrowError(
      new Errors.ClientNotFoundException('No registered http client for key [missing-client]'),
    );
  });

  it('should treat a bare hostname as https:// URL with a warning', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const client = provider.createClient('api.example.com');
    expect(client.uri).toBe('https://api.example.com');
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('missing the http:// or https:// protocol'),
    );
  });

  it('runs middleware registered through the configurator around every created client', async () => {
    const config = new HttpClientConfigurator(HttpClient);
    config.configureClient('foo', 'http://localhost:3000');
    config.addMiddleware(() => Response.json('from-middleware'));

    const client = new HttpClientProvider(config).createClient('foo');

    await expect(client.json('/api')).resolves.toBe('from-middleware');
  });

  it('lets middleware call next through to the real network call', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json('from-network'));

    const config = new HttpClientConfigurator(HttpClient);
    config.configureClient('foo', 'http://localhost:3000');
    config.addMiddleware((uri, init, next) => next(uri, init));

    const client = new HttpClientProvider(config).createClient('foo');

    await expect(client.json('/api')).resolves.toBe('from-network');
  });

  it('aborts the underlying fetch on abort(), even behind a pass-through middleware', async () => {
    // `next(...)` resolves through a Promise (`HttpMiddlewareHandler`'s `toPromise`), so this
    // asserts the fix doesn't rely on RxJS unsubscription reaching `_performFetch` through it.
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(init.signal?.reason));
        }),
    );

    const config = new HttpClientConfigurator(HttpClient);
    config.configureClient('foo', 'http://localhost:3000');
    config.addMiddleware((uri, init, next) => next(uri, init));

    const client = new HttpClientProvider(config).createClient('foo');
    const request = client.json('/api');
    // let the request reach `_performFetch` (and register the abort listener) before aborting
    await vi.waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));
    client.abort();

    await expect(request).rejects.toBeDefined();
    expect(fetchSpy.mock.calls[0][1]?.signal?.aborted).toBe(true);
  });

  it('sets default SSE headers without Content-Type or forbidden Connection header', async () => {
    const sseBody = new TextEncoder().encode('data: {"ok":true}\n\n');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(sseBody, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      }),
    );

    const client: IHttpClient = provider.createClient('foo');
    // collect all emitted SSE events until the stream completes
    const events = await lastValueFrom(client.sse$<{ ok: boolean }>('/events').pipe(toArray()));

    expect(events).toEqual([{ data: { ok: true } }]);
    const sentHeaders = new Headers(fetchSpy.mock.calls[0][1]?.headers);
    expect(sentHeaders.get('Accept')).toBe('text/event-stream');
    expect(sentHeaders.get('Cache-Control')).toBe('no-cache');
    expect(sentHeaders.has('Content-Type')).toBe(false);
    expect(sentHeaders.has('Connection')).toBe(false);
  });

  it('preserves caller Content-Type, Accept, and Cache-Control headers on POST SSE requests', async () => {
    const sseBody = new TextEncoder().encode('data: {"reply":"hi"}\n\n');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(sseBody, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      }),
    );

    const client: IHttpClient = provider.createClient('foo');
    const events = await lastValueFrom(
      client
        .sse$<{ reply: string }>('/stream', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json, text/event-stream',
            'Cache-Control': 'no-store',
          },
          body: JSON.stringify({ prompt: 'hello' }),
        })
        // collect all emitted SSE events until the stream completes
        .pipe(toArray()),
    );

    expect(events).toEqual([{ data: { reply: 'hi' } }]);
    const sentHeaders = new Headers(fetchSpy.mock.calls[0][1]?.headers);
    expect(sentHeaders.get('Content-Type')).toBe('application/json');
    expect(sentHeaders.get('Accept')).toBe('application/json, text/event-stream');
    expect(sentHeaders.get('Cache-Control')).toBe('no-store');
    expect(sentHeaders.has('Connection')).toBe(false);
  });
});

describe('HttpClientMsal', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should not mutate the provided request init object', () => {
    const client = new HttpClientMsal('http://localhost:3000');
    client.defaultScopes = ['scope.default'];

    const init = { scopes: ['scope.request'] };

    client.fetch$('/api', init);

    expect(init).toStrictEqual({ scopes: ['scope.request'] });
  });

  it('merges defaultScopes when calling sse$() without per-request scopes', async () => {
    const sseBody = new TextEncoder().encode('data: {"ok":true}\n\n');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(sseBody, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      }),
    );

    const client = new HttpClientMsal('http://localhost:3000');
    client.defaultScopes = ['api://example/.default'];

    const requestSpy = vi.fn();
    const subscription = client.request$.subscribe(requestSpy);

    // collect emitted SSE events to drive the cold observable through request$
    const events = await lastValueFrom(client.sse$('/events').pipe(toArray()));
    subscription.unsubscribe();

    expect(events).toEqual([{ data: { ok: true } }]);
    expect(requestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        scopes: ['api://example/.default'],
      }),
    );
  });

  it('merges defaultScopes with per-request scopes when calling sse$()', async () => {
    const sseBody = new TextEncoder().encode('data: {"ok":true}\n\n');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(sseBody, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      }),
    );

    const client = new HttpClientMsal('http://localhost:3000');
    client.defaultScopes = ['api://example/.default'];

    const requestSpy = vi.fn();
    const subscription = client.request$.subscribe(requestSpy);

    // collect emitted SSE events to drive the cold observable through request$
    await lastValueFrom(
      client.sse$('/events', { scopes: ['api://extra/.default'] }).pipe(toArray()),
    );
    subscription.unsubscribe();

    expect(requestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        scopes: ['api://example/.default', 'api://extra/.default'],
      }),
    );
  });

  it('omits defaultScopes when a path resolves to a foreign origin via sse$()', async () => {
    const sseBody = new TextEncoder().encode('data: {"ok":true}\n\n');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(sseBody, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      }),
    );

    const client = new HttpClientMsal('https://api.example.com/');
    client.defaultScopes = ['api://example/.default'];

    const requestSpy = vi.fn();
    const subscription = client.request$.subscribe(requestSpy);

    // drive the cold observable through request$ with a backslash path resolving to a foreign host
    await lastValueFrom(client.sse$('\\\\attacker.example/events').pipe(toArray()));
    subscription.unsubscribe();

    expect(requestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        uri: 'https://attacker.example/events',
        scopes: [],
      }),
    );
  });
});
