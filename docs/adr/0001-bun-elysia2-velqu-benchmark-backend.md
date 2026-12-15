# ADR 0001: Bun + Elysia 2 Backend for Velqu Benchmark Fixture

- **Status**: Accepted
- **Date**: 2026-12-14

## Context

We need a minimal Bun + Elysia 2 backend application equivalent to the Velqu benchmark fixture, runnable directly via `bun run src/index.ts` on port `3000`. The starter repository included a React + Vite frontend template and several unnecessary dependencies, whereas the graded artifact is strictly the Elysia 2 server implementing four exact routes:

- **C0**: `GET /health` -> JSON `{"status":"ok"}`
- **C1**: `GET /c1` -> plain text `"Hello, World!"` (`content-type: text/plain`)
- **C2**: `GET /c2` -> JSON `{"ok":true}`
- **C3**: `GET /c3` -> JSON `{"message":"Hello Rafi"}`

## Decision

1. **Runtime & Framework**: Use Bun (`1.4.x`) with Elysia 2 (`elysia@2.0.0-rc.9`) as the sole runtime dependency. Remove all React, Vite, Express, Tailwind, and UI library packages from `package.json`, keeping only `elysia` in `dependencies` and `@types/bun` + `typescript` in `devDependencies`.
2. **Decoupled App Factory (`src/app.ts`) & Entry Point (`src/index.ts`)**:
   - Separate Elysia instance construction (`createApp()`) from socket binding (`app.listen()`).
   - Guard `app.listen()` behind `import.meta.main` in `src/index.ts` and register `SIGINT` / `SIGTERM` handlers for graceful shutdown via `app.stop()`.
   - Isolate environment variable parsing and strict port validation (`1..65535`, default `3000`) into `src/config.ts`.
3. **Zero-Overhead Benchmark Routes**: Define `/health`, `/c1`, `/c2`, and `/c3` directly on the root Elysia instance without global middleware, loggers, or wrappers so Elysia 2's static/AOT routing path runs at full benchmark throughput.
4. **Minimal Landing Page (`GET /`)**: Serve a pre-rendered, zero-dependency HTML landing page (`src/landing.ts`) at `GET /` so container browser previews render a clean interactive route verifier instead of a 404, without affecting any of the four benchmark routes.
5. **Native Test Framework**: Adopt Bun's built-in `bun:test` runner (`bun test`) with zero extra test dependencies, covering configuration validation (`test/config.test.ts`), in-process route contracts (`test/routes.test.ts`), and real TCP integration tests (`test/server.integration.test.ts`).

## Consequences

- **Positive**:
  - Minimal dependency graph (`elysia` only at runtime) and instant startup with `bun run src/index.ts`.
  - Fast, deterministic unit and TCP integration tests without installing external test runners.
  - Full strict TypeScript validation (`tsc --noEmit`) and Bun production bundling (`bun build`).
- **Trade-offs**:
  - Elysia 2 is currently on a release candidate (`2.0.0-rc.9`); version pinning ensures reproducible behavior until `2.0.0` GA is published.
