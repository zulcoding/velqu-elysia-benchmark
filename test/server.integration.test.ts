import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { createApp, type App } from '../src/app';

describe('Velqu Elysia 2 HTTP server integration', () => {
  let app: App;
  let baseUrl = '';

  beforeAll(() => {
    app = createApp();
    app.listen({ port: 0, hostname: '127.0.0.1' });
    const port = app.server?.port;
    if (!port) {
      throw new Error('Failed to bind ephemeral port for integration test server.');
    }
    baseUrl = `http://127.0.0.1:${port}`;
  });

  afterAll(async () => {
    await app.stop(true);
  });

  test('serves C0 GET /health over TCP', async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    expect(await res.text()).toBe('{"status":"ok"}');
  });

  test('serves C1 GET /c1 over TCP with text/plain', async () => {
    const res = await fetch(`${baseUrl}/c1`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')?.toLowerCase()).toStartWith('text/plain');
    expect(await res.text()).toBe('Hello, World!');
  });

  test('serves C2 GET /c2 over TCP', async () => {
    const res = await fetch(`${baseUrl}/c2`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    expect(await res.text()).toBe('{"ok":true}');
  });

  test('serves C3 GET /c3 over TCP', async () => {
    const res = await fetch(`${baseUrl}/c3`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    expect(await res.text()).toBe('{"message":"Hello Rafi"}');
  });
});
