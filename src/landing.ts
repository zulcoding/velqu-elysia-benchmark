export interface BenchmarkRouteSpec {
  readonly id: string;
  readonly method: 'GET';
  readonly path: string;
  readonly expectedContentType: string;
  readonly expectedBody: string;
  readonly description: string;
}

export const BENCHMARK_ROUTES: readonly BenchmarkRouteSpec[] = [
  {
    id: 'C0',
    method: 'GET',
    path: '/health',
    expectedContentType: 'application/json',
    expectedBody: '{"status":"ok"}',
    description: 'Health check JSON payload',
  },
  {
    id: 'C1',
    method: 'GET',
    path: '/c1',
    expectedContentType: 'text/plain',
    expectedBody: 'Hello, World!',
    description: 'Plain text greeting',
  },
  {
    id: 'C2',
    method: 'GET',
    path: '/c2',
    expectedContentType: 'application/json',
    expectedBody: '{"ok":true}',
    description: 'Minimal boolean JSON response',
  },
  {
    id: 'C3',
    method: 'GET',
    path: '/c3',
    expectedContentType: 'application/json',
    expectedBody: '{"message":"Hello Rafi"}',
    description: 'Named greeting JSON payload',
  },
] as const;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const LANDING_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Velqu Elysia 2 Benchmark Server</title>
    <meta
      name="description"
      content="Minimal Bun + Elysia 2 backend server implementing the Velqu benchmark routes (/health, /c1, /c2, /c3)."
    />
    <meta property="og:title" content="Velqu Elysia 2 Benchmark Server" />
    <meta
      property="og:description"
      content="Minimal Bun + Elysia 2 backend server implementing the Velqu benchmark routes (/health, /c1, /c2, /c3)."
    />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <style>
      :root {
        color-scheme: light;
        --bg: #f8f9fb;
        --surface: #ffffff;
        --ink: #111827;
        --muted: #4b5563;
        --border: #e5e7eb;
        --accent: #0f172a;
        --accent-hover: #1e293b;
        --ok-bg: #ecfdf5;
        --ok-ink: #065f46;
        --err-bg: #fef2f2;
        --err-ink: #991b1b;
        --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: var(--sans);
        line-height: 1.5;
      }
      main {
        max-width: 820px;
        margin: 0 auto;
        padding: 48px 24px 64px;
      }
      header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 24px;
        border-bottom: 1px solid var(--border);
        margin-bottom: 28px;
      }
      .eyebrow {
        margin: 0 0 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      h1 {
        margin: 0;
        font-size: 28px;
        line-height: 1.2;
        letter-spacing: -0.02em;
      }
      .subtitle {
        margin: 8px 0 0;
        font-size: 14px;
        color: var(--muted);
      }
      .subtitle code {
        font-family: var(--mono);
        font-size: 13px;
        background: #eef2f7;
        padding: 2px 6px;
        border-radius: 4px;
        color: var(--ink);
      }
      button {
        font-family: var(--sans);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        border-radius: 8px;
        transition: background-color 120ms ease, border-color 120ms ease;
      }
      button:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
      .btn-primary {
        background: var(--accent);
        color: #ffffff;
        border: 1px solid var(--accent);
        padding: 10px 16px;
      }
      .btn-primary:hover {
        background: var(--accent-hover);
      }
      .btn-secondary {
        background: var(--surface);
        color: var(--ink);
        border: 1px solid var(--border);
        padding: 6px 12px;
        font-size: 13px;
      }
      .btn-secondary:hover {
        background: #f3f4f6;
      }
      .summary {
        margin: 0 0 20px;
        font-size: 14px;
        color: var(--muted);
      }
      .route-list {
        display: grid;
        gap: 14px;
      }
      .route-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 10px;
        padding: 18px 20px;
      }
      .route-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .route-title {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .case-id {
        font-family: var(--mono);
        font-size: 12px;
        font-weight: 700;
        color: var(--muted);
      }
      .method {
        font-family: var(--mono);
        font-size: 12px;
        font-weight: 700;
        color: var(--ink);
      }
      .route-link {
        font-family: var(--mono);
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
        text-decoration: none;
      }
      .route-link:hover {
        text-decoration: underline;
      }
      .route-desc {
        margin: 6px 0 0;
        font-size: 13px;
        color: var(--muted);
      }
      .route-spec {
        margin-top: 12px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 10px;
        font-size: 12px;
      }
      .spec-box {
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 8px 10px;
      }
      .spec-label {
        display: block;
        color: var(--muted);
        margin-bottom: 4px;
      }
      .spec-value {
        font-family: var(--mono);
        color: var(--ink);
        word-break: break-all;
      }
      .result {
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 6px;
        font-family: var(--mono);
        font-size: 12px;
        display: none;
      }
      .result.visible { display: block; }
      .result.pass {
        background: var(--ok-bg);
        color: var(--ok-ink);
      }
      .result.fail {
        background: var(--err-bg);
        color: var(--err-ink);
      }
    </style>
  </head>
  <body>
    <main>
      <header>
        <div>
          <p class="eyebrow">Bun + Elysia 2 Benchmark Fixture</p>
          <h1>Velqu Elysia 2 Server</h1>
          <p class="subtitle">
            Entry point <code>bun run src/index.ts</code> &middot; Port <code>3000</code>
          </p>
        </div>
        <button type="button" class="btn-primary" id="run-all-btn">
          Run all route checks
        </button>
      </header>

      <p class="summary" id="summary-text" aria-live="polite">
        Select a route below or run all checks to verify live HTTP responses against the Velqu specification.
      </p>

      <section class="route-list" aria-label="Benchmark routes">
        ${BENCHMARK_ROUTES.map(
          (route) => `
        <article class="route-card" data-route-id="${escapeHtml(route.id)}">
          <div class="route-top">
            <div class="route-title">
              <span class="case-id">${escapeHtml(route.id)}</span>
              <span class="method">${escapeHtml(route.method)}</span>
              <a class="route-link" href="${escapeHtml(route.path)}">${escapeHtml(route.path)}</a>
            </div>
            <button
              type="button"
              class="btn-secondary test-route-btn"
              data-path="${escapeHtml(route.path)}"
              data-expected-body="${escapeHtml(route.expectedBody)}"
              data-expected-ct="${escapeHtml(route.expectedContentType)}"
              aria-label="Test ${escapeHtml(route.id)} ${escapeHtml(route.path)}"
            >
              Test ${escapeHtml(route.id)}
            </button>
          </div>
          <p class="route-desc">${escapeHtml(route.description)}</p>
          <div class="route-spec">
            <div class="spec-box">
              <span class="spec-label">Expected Content-Type</span>
              <span class="spec-value">${escapeHtml(route.expectedContentType)}</span>
            </div>
            <div class="spec-box">
              <span class="spec-label">Expected Body</span>
              <span class="spec-value">${escapeHtml(route.expectedBody)}</span>
            </div>
          </div>
          <div class="result" role="status" aria-live="polite"></div>
        </article>`,
        ).join('')}
      </section>
    </main>

    <script>
      async function verifyRoute(button) {
        const card = button.closest('.route-card');
        const resultEl = card.querySelector('.result');
        const path = button.dataset.path;
        const expectedBody = button.dataset.expectedBody;
        const expectedCt = button.dataset.expectedCt;
        const started = performance.now();

        try {
          const response = await fetch(path, { cache: 'no-store' });
          const body = await response.text();
          const contentType = response.headers.get('content-type') || '';
          const elapsed = (performance.now() - started).toFixed(1);
          const ok =
            response.status === 200 &&
            contentType.toLowerCase().includes(expectedCt) &&
            body === expectedBody;

          resultEl.className = 'result visible ' + (ok ? 'pass' : 'fail');
          resultEl.textContent =
            (ok ? 'PASS' : 'FAIL') +
            ' · HTTP ' +
            response.status +
            ' · ' +
            contentType +
            ' · ' +
            elapsed +
            'ms · Body: ' +
            body;
          return ok;
        } catch (err) {
          resultEl.className = 'result visible fail';
          resultEl.textContent = 'FAIL · ' + (err && err.message ? err.message : String(err));
          return false;
        }
      }

      const buttons = Array.from(document.querySelectorAll('.test-route-btn'));
      const summaryEl = document.getElementById('summary-text');

      for (const btn of buttons) {
        btn.addEventListener('click', async () => {
          const ok = await verifyRoute(btn);
          summaryEl.textContent =
            btn.dataset.path + (ok ? ' passed contract check.' : ' failed contract check.');
        });
      }

      document.getElementById('run-all-btn').addEventListener('click', async () => {
        const results = await Promise.all(buttons.map((btn) => verifyRoute(btn)));
        const passed = results.filter(Boolean).length;
        summaryEl.textContent = passed + ' of ' + results.length + ' benchmark routes passed.';
      });
    </script>
  </body>
</html>`;

export function renderLandingHtml(): string {
  return LANDING_HTML;
}
