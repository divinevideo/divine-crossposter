# Coding-Box Rules for divinevideo/divine-crossposter

## Repository Layout

`divine-crossposter` is a Cloudflare Worker and D1 TypeScript service for cross-posting workflows, being retired in favor of `divinevideo/divine-connections` (see README "Deployment transition"). Treat security fixes here as live until production cutover is verified.

- `src/`: Worker handlers, cross-posting adapters, auth/crypto utilities, D1 persistence, shared test helpers (`src/auth/test-helpers.ts`, `src/db/test-helpers.ts`, `src/test-env.d.ts`), and Vitest suites.
- `migrations/`: Cloudflare D1 SQL migrations.
- `wrangler.toml`: Worker configuration and D1 bindings.

## Offline Validation

Phase 1 installs dependencies with `npm ci --ignore-scripts`. Phase 2 runs offline as an unprivileged user:

1. `typecheck`: `tsc --noEmit` verifies TypeScript types across the Worker and tests.
2. `unit`: `HOME="$TMPDIR" XDG_CONFIG_HOME="$TMPDIR" npx vitest run --no-file-parallelism --testTimeout=30000` runs the `@cloudflare/vitest-pool-workers` suite offline without cross-file D1 races.

Do not invoke `npm run deploy` or `wrangler dev` inside Coding-Box checks.

## Protected Files and Security Boundaries

- Never edit protected test, helper, config, or migration files (`package.json`, `package-lock.json`, `tsconfig.json`, `vitest.config.ts`, `wrangler.toml`, `migrations/**`, `src/auth/test-helpers.ts`, `src/db/test-helpers.ts`, `src/test-env.d.ts`, `src/**/*.test.ts`) to weaken or silence a check; explain any necessary edit in the pull request summary. Adding new regression test files is encouraged.
- Preserve request authentication (`src/auth/nip98.ts` `verifyNip98Request`, `src/auth/keycast.ts` `authenticateRequest`), token encryption (`src/utils/crypto.ts` `encryptToken`/`decryptToken`), single-use OAuth state (`src/db/oauth-states.ts` `consumeOAuthState`), and the webhook verify-token check in `src/routes/webhooks.ts`.
- Use a Conventional Commit title per divine-context `PR_REVIEW.md` ("The title"); `.github/workflows/semantic_pr.yml` checks it in CI.
