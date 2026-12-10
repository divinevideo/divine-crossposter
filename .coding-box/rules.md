# Coding-Box Rules for divinevideo/divine-crossposter

## Repository Layout

`divine-crossposter` is a Cloudflare Worker and D1 TypeScript service for cross-posting workflows (production deployment has been superseded by `divinevideo/divine-connections`, while security and maintenance checks remain active here).

- `src/`: Worker handlers, cross-posting adapters, D1 persistence, and Vitest tests.
- `migrations/`: Cloudflare D1 SQL migrations.
- `wrangler.toml`: Worker configuration and D1 bindings.

## Toolchain and Offline Environment

- Node.js 24 with npm (`package-lock.json`) and Vitest (`vitest.config.ts`).
- Phase-1 baseline seeding runs `npm ci --ignore-scripts` and freezes the dependency workspace for Phase-2 offline execution.
- Phase-2 coder turns and declared checks run completely offline (`enableInternet: false`) as unprivileged Linux users (`checker` UID 1002) over disposable hardlink workspaces so Vitest/Vite cache writes under `node_modules/.vite` succeed cleanly.
- Never invoke `npm run deploy` (intentionally retired) or `wrangler dev` inside Coding-Box checks.

## Verification Order and Fail-Fast Expectations

Declared checks run in fastest-first order and stop at the first failure:

1. `typecheck`: `tsc --noEmit` verifies TypeScript types across the Worker and tests.
2. `unit`: `vitest run` executes the Vitest suite offline in single-run mode.

While iterating, narrow to the affected test file (`vitest run src/path.test.ts`), then run both `tsc --noEmit` and `vitest run` before finishing.

## Protected Files and Change Boundaries

- Never edit protected config or migration files (`package.json`, `package-lock.json`, `tsconfig.json`, `vitest.config.ts`, `wrangler.toml`, `migrations/**`) to weaken or silence a check; explain any necessary edit in the pull request summary.
- Adding new unit or regression test files under `src/` is encouraged and is not blocked by `protectedTestPaths`.
- Keep changes scoped to the issue and avoid editing `.github/workflows/**` or `.coding-box.json` unless explicitly requested.
- Follow Conventional Commit titles (`feat:`, `fix:`, `chore:`, `refactor:`, `test:`, `docs:`) because `.github/workflows/semantic_pr.yml` enforces semantic pull request titles in CI.
