---
name: write-tests
description: Use when adding or changing logic, API routes, or components, or when fixing a bug.
---
# Testing playbook
- Unit (Vitest): `lib/**` — payload builders, validators, contrast/limits. Table-driven tests with edge cases (empty, max length, Arabic/emoji, special chars).
- Component (Testing Library): form validation messages, disabled/loading states, download button.
- Route handlers: call the handler directly with a `Request`; assert status + JSON for valid, invalid, oversized, and rate-limited input.
- E2E (Playwright): generate URL QR → preview visible → PNG download triggered.
- DB tests use a Neon **branch** or test schema, never production data.
- Name tests by behavior: `rejects javascript: URLs`. One assertion focus per test. No snapshot spam.
- Bug fix: write the failing test first.
