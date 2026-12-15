# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-14

### Added
- Elysia 2 (`2.0.0-rc.9`) backend server entry point (`src/index.ts`) runnable with `bun run src/index.ts` on port `3000` with graceful `SIGINT`/`SIGTERM` shutdown.
- Decoupled Elysia 2 application factory (`src/app.ts`) implementing the four Velqu benchmark routes:
  - `C0`: `GET /health` returning JSON `{"status":"ok"}`
  - `C1`: `GET /c1` returning plain text `"Hello, World!"` with `content-type: text/plain`
  - `C2`: `GET /c2` returning JSON `{"ok":true}`
  - `C3`: `GET /c3` returning JSON `{"message":"Hello Rafi"}`
- Minimal zero-dependency HTML landing page at `GET /` (`src/landing.ts`) with live interactive contract checks for all four routes.
- Validated server configuration module (`src/config.ts`) supporting `PORT` and `HOST` overrides with defaults `0.0.0.0:3000`.
- Automated test suite using `bun:test` covering config parsing (`test/config.test.ts`), route contracts (`test/routes.test.ts`), and TCP HTTP integration (`test/server.integration.test.ts`).
- Architecture Decision Record (`docs/adr/0001-bun-elysia2-velqu-benchmark-backend.md`).

### Changed
- Replaced the starter React/Vite template with a minimal Bun + Elysia 2 backend configuration (`package.json`, `tsconfig.json`, `metadata.json`, `index.html`).

### Removed
- Removed unused React/Vite frontend source files (`src/App.tsx`, `src/main.tsx`, `src/index.css`, `vite.config.ts`) and non-essential dependencies.
