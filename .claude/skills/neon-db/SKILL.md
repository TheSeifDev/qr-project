---
name: neon-db
description: Use when creating tables, queries, migrations, or the DB client for Neon Postgres.
---
# Neon rules
- Driver: `@neondatabase/serverless` (HTTP) + Drizzle ORM (recommended) — confirm what the repo already uses before adding anything.
- Single client in `lib/db/index.ts`, server-only (`import "server-only"`). Reads `DATABASE_URL`; fail fast if missing.
- Schema in `lib/db/schema.ts`; migrations via drizzle-kit, committed. Never edit the DB by hand without a migration.
- Tables (MVP+): `qr_codes(id, slug unique, type, target_url, config jsonb, created_at)`, `scans(id, qr_id fk, scanned_at, country, device)` with index on `qr_codes.slug` and `scans.qr_id`.
- Use Neon branches for dev/test. Never run destructive SQL without explicit approval.
