# Testing
- Unit/component: Vitest + @testing-library/react (`pnpm test`)
- E2E: Playwright (`pnpm test:e2e`)
- Coverage target: 90% on `lib/`, critical routes 100% of branches.
- CI order: lint → typecheck → test → build.
- Fixtures: sample payloads incl. Arabic text, long URLs, special characters.
