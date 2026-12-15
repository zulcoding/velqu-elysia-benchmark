import { describe, expect, test } from 'bun:test';
import { createApp } from '../src/app';

describe('Velqu benchmark routes (in-process)', () => {
  const app = createApp();

  test('C0: GET /health returns JSON {"status":"ok"}', async () => {
    const response = await app.handle(new Request('http://localhost/health'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    const raw = await response.text();
    expect(raw).toBe('{"status":"ok"}');
    expect(JSON.parse(raw)).toEqual({ status: 'ok' });
  });

  test('C1: GET /c1 returns plain text "Hello, World!" with text/plain', async () => {
    const response = await app.handle(new Request('http://localhost/c1'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')?.toLowerCase()).toStartWith('text/plain');
    expect(await response.text()).toBe('Hello, World!');
  });

  test('C2: GET /c2 returns JSON {"ok":true}', async () => {
    const response = await app.handle(new Request('http://localhost/c2'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    const raw = await response.text();
    expect(raw).toBe('{"ok":true}');
    expect(JSON.parse(raw)).toEqual({ ok: true });
  });

  test('C3: GET /c3 returns JSON {"message":"Hello Rafi"}', async () => {
    const response = await app.handle(new Request('http://localhost/c3'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')?.toLowerCase()).toContain('application/json');
    const raw = await response.text();
    expect(raw).toBe('{"message":"Hello Rafi"}');
    expect(JSON.parse(raw)).toEqual({ message: 'Hello Rafi' });
  });

  test('GET / returns minimal HTML landing page listing all benchmark routes', async () => {
    const response = await app.handle(new Request('http://localhost/'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')?.toLowerCase()).toContain('text/html');
    const html = await response.text();
    expect(html).toContain('Velqu Elysia 2 Server');
    expect(html).toContain('/health');
    expect(html).toContain('/c1');
    expect(html).toContain('/c2');
    expect(html).toContain('/c3');
  });

  test('returns 404 for unknown routes', async () => {
    const response = await app.handle(new Request('http://localhost/unknown-route'));
    expect(response.status).toBe(404);
  });

  test('does not match POST on GET-only benchmark route /health', async () => {
    const response = await app.handle(
      new Request('http://localhost/health', { method: 'POST' }),
    );
    expect([404, 405]).toContain(response.status);
  });
});
