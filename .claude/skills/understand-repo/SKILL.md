---
name: understand-repo
description: Use at the start of every session or before the first change. Reads and summarizes the repo so no code is written on assumptions.
---
# Understand the repo first
1. Read: `package.json` (versions, scripts, package manager via lockfile), `tsconfig.json`, `components.json` (shadcn aliases), `next.config.*`, `.env.example`, `AGENTS.md`, `docs/*`.
2. Map: list `app/`, `components/`, `lib/`; note routes, layouts, existing UI components, existing utils.
3. Check what is already installed: Tailwind version, shadcn components in `components/ui`, gsap, lucide-react, DB client/ORM, test tooling.
4. Verify DB: `DATABASE_URL` exists in env (never print its value). Check schema/migrations if present.
5. Run `lint`, `typecheck`, `test` to get the baseline state.
6. Output a short summary: stack versions, structure, what exists, what's missing, risks, proposed next step. **Write no code in this step.**
