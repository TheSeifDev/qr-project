# QR Studio — AI Rules (single source of truth)

A QR code generator (alternative to qr-code-generator.com / me-qr.com).
Stack: Next.js (App Router, **no `src/`**, code lives in `app/`, `components/`, `lib/`), Tailwind, shadcn/ui, lucide-react, GSAP, Neon Postgres.
Design: neo-brutalist purple look from the reference image. Fonts: Montserrat + IBM Plex Sans Arabic only. See `docs/DESIGN_SYSTEM.md`.

## 0. Golden workflow (never skip)
1. **Understand** — before ANY edit, run the `understand-repo` skill: read `package.json`, `app/`, `components.json`, `.env.example`, `docs/`. Never assume versions or file names.
2. **Plan in writing** — before coding, output: goal, files to create/change, new dependencies (with justification), risks, tests to add. Wait for approval on anything bigger than ~3 files.
3. **Implement** small, one concern at a time.
4. **Verify** — `pnpm lint && pnpm typecheck && pnpm test` must pass. Report what you ran. Never claim "done" without running them.
5. **Update docs** (`docs/TASKS.md`, and any doc the change affects).

## 1. Security
- Validate every input at the boundary with **zod** (API routes, server actions, form data). Reject, don't sanitize silently.
- Never trust the client. Re-validate on the server even if the form validated.
- Secrets only from `process.env`, read in server code, never prefixed `NEXT_PUBLIC_` unless truly public. Never log or commit secrets. `.env*` stays in `.gitignore`.
- DB access: parameterized queries / ORM only. No string-built SQL.
- QR payloads: allow only `http:`/`https:` for URLs; block `javascript:`, `data:`, `file:`. Cap payload length (see `lib/qr/limits.ts`).
- Redirect endpoint (`/r/[slug]`) must only redirect to the stored, validated URL. No open redirect via query params.
- Rate-limit public write endpoints. Set security headers in `next.config`.
- No `dangerouslySetInnerHTML` with user data. Escape user text in vCard/WiFi payloads.
- Full checklist: `docs/SECURITY.md` + skill `secure-code`.

## 2. Logic
- Keep pure logic in `lib/` (no React, no DB) so it is unit-testable: payload builders, validators, color-contrast checks.
- Handle edge cases explicitly: empty input, max length, unicode/Arabic text, invalid colors, low contrast (unscannable QR), logo too big (error-correction level must rise to `H`).
- Return typed results (`{ ok: true, data } | { ok: false, error }`) from server logic; no silent `catch {}`.
- Server components by default. `"use client"` only for interactivity (generator form, GSAP, downloads).

## 3. Tests
- Vitest + Testing Library for unit/component, Playwright for the main flow (type URL → preview → download).
- Every `lib/` function and every API route gets tests: happy path + invalid input + boundary.
- Bug fix = failing test first, then the fix.
- See `docs/TESTING.md` + skill `write-tests`.

## 4. Clean code
- TypeScript `strict`. No `any` (use `unknown` + narrowing). No dead code, no commented-out code, no stray `console.log`.
- Small functions, one responsibility, descriptive names. Files < ~200 lines; split when bigger.
- Components in `components/<area>/Name.tsx`; shared helpers in `lib/`. Use the `@/` alias.
- Use shadcn components from `components/ui` — don't hand-roll a button/dialog/input that shadcn already provides.
- Styling via Tailwind + design tokens (CSS variables). No inline hex colors in components.

## 5. Think before you write (anti-bloat)
Before writing code, state in one or two lines **what** you will write and **why it's needed**. Then:
- **Don't import what you don't use.** Don't add a dependency if the platform, Next.js, shadcn, or an existing dep already does it. Justify every new package (size, maintenance, alternative considered).
- **Reuse before create:** search the repo for an existing util/component first.
- Don't add features, abstractions, config, or files "for later". Smallest change that fully solves the task.
- If the request is ambiguous or conflicts with these rules, ask — don't guess.
- Check docs of the installed version (Next.js/shadcn/Tailwind change fast) instead of relying on memory.

## Commands
`pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm test:e2e`
(adjust to the package manager actually used in the repo — check lockfile first).

## Definition of done
Lint + typecheck + tests green · no unused imports/deps · inputs validated · docs updated · matches design system.
