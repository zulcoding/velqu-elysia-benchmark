import { Elysia } from 'elysia';
import { renderLandingHtml } from './landing';

/**
 * Creates the Elysia 2 application instance without binding a port.
 * Decoupled from server startup so unit tests can invoke `app.handle(request)` directly.
 */
export function createApp() {
  return new Elysia()
    .get('/', () =>
      new Response(renderLandingHtml(), {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      }),
    )
    // C0: Health check returning JSON {"status":"ok"}
    .get('/health', () => ({ status: 'ok' }))
    // C1: Plain text greeting with explicit content-type: text/plain
    .get('/c1', () =>
      new Response('Hello, World!', {
        headers: { 'content-type': 'text/plain' },
      }),
    )
    // C2: Minimal boolean JSON response {"ok":true}
    .get('/c2', () => ({ ok: true }))
    // C3: Named greeting JSON response {"message":"Hello Rafi"}
    .get('/c3', () => ({ message: 'Hello Rafi' }));
}

export type App = ReturnType<typeof createApp>;
