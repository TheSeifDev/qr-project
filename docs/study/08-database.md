# 08 — Database (Neon Postgres + Drizzle ORM)

## Overview

QR Studio uses **Neon Postgres** (serverless) with **Drizzle ORM** (type-safe).

**Key files**:
- `lib/db/index.ts` — database client
- `lib/db/schema.ts` — table definitions
- `app/api/qr/route.ts` — insert queries
- `app/r/[slug]/route.ts` — select + insert queries

---

## Neon Postgres

### What is Neon?

Neon is **serverless Postgres**:
- **Branching**: Create branches like Git (for testing)
- **Serverless**: Scales to zero (no cost when idle)
- **HTTP protocol**: Works in edge functions (no TCP)
- **Connection pooling**: Built-in (no connection limits)

### Why Neon?

| Feature | Neon | Traditional Postgres |
|---------|------|---------------------|
| Serverless | ✅ Yes | ❌ No |
| Branching | ✅ Yes | ❌ No |
| HTTP protocol | ✅ Yes | ❌ TCP only |
| Connection pooling | ✅ Built-in | ❌ Manual |
| Scales to zero | ✅ Yes | ❌ No |
| Cost | Pay per use | Fixed monthly |

**Trade-off**: HTTP protocol is ~50ms slower than TCP (~5ms), but serverless benefits outweigh this for low-traffic apps.

### Connection

```ts
// lib/db/index.ts
import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema });
```

**Key features**:
- **`server-only`**: Prevents client-side imports (build error if imported in client component)
- **Environment variable**: `DATABASE_URL` from Neon dashboard
- **HTTP driver**: `@neondatabase/serverless` (not `pg`)
- **Schema**: Passed to Drizzle for type-safe queries

---

## Drizzle ORM

### What is Drizzle?

Drizzle is a **type-safe ORM**:
- **SQL-like syntax**: Not abstracted (you write SQL-like queries)
- **Type-safe**: Schema → TypeScript types
- **Lightweight**: ~7KB gzipped (vs Prisma ~200KB)
- **Migrations**: Via drizzle-kit

### Why Drizzle?

| Feature | Drizzle | Prisma |
|---------|---------|--------|
| Bundle size | ~7KB | ~200KB |
| Type safety | ✅ Yes | ✅ Yes |
| SQL-like | ✅ Yes | ❌ Abstracted |
| Migrations | ✅ Yes | ✅ Yes |
| Learning curve | Medium | Low |
| Performance | Faster | Slower |

**Trade-off**: Drizzle requires more SQL knowledge, but gives more control and better performance.

---

## Schema

### qrCodes Table

```ts
export const qrCodes = pgTable("qr_codes", {
  id: text("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  type: text("type").notNull(),
  targetUrl: text("target_url").notNull(),
  config: jsonb("config").notNull(),
  manageTokenHash: text("manage_token_hash").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

**Fields**:
- `id`: nanoid (12 chars) — primary key
- `slug`: nanoid (10 chars) — unique, used in URL (`/r/[slug]`)
- `type`: "url" | "text" | "email" | "phone" | "sms" | "wifi" | "vcard"
- `targetUrl`: validated URL (for redirect)
- `config`: JSONB — QR customization (colors, dot style, etc.)
- `manageTokenHash`: hashed token for editing (never stored in plain text)
- `isActive`: soft delete (can re-enable later)
- `createdAt`, `updatedAt`: timestamps

**Why JSONB for config**:
- Flexible schema (different QR types have different configs)
- Queryable (can filter by config values)
- No need for separate tables

### scans Table

```ts
export const scans = pgTable("scans", {
  id: text("id").primaryKey(),
  qrId: text("qr_id")
    .notNull()
    .references(() => qrCodes.id, { onDelete: "cascade" }),
  scannedAt: timestamp("scanned_at").defaultNow().notNull(),
  country: text("country"),
  device: text("device").notNull(),
});
```

**Fields**:
- `id`: nanoid (12 chars) — primary key
- `qrId`: foreign key → qrCodes.id (cascade delete)
- `scannedAt`: timestamp
- `country`: 2-letter code (optional, from IP geolocation)
- `device`: user agent (browser/device info)

**Why cascade delete**:
- If QR code is deleted, scans are automatically deleted
- Prevents orphaned records

### rateLimits Table

```ts
export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStart: timestamp("window_start").defaultNow().notNull(),
  count: integer("count").default(0).notNull(),
});
```

**Fields**:
- `key`: composite key (e.g., `ip:create_qr`)
- `windowStart`: start of rate limit window
- `count`: number of requests in window

**Why this design**:
- Simple sliding window rate limiting
- No need for external service (Redis)
- Works with serverless (no persistent connections)

### Relations

```ts
export const qrCodesRelations = relations(qrCodes, ({ many }) => ({
  scans: many(scans),
}));

export const scansRelations = relations(scans, ({ one }) => ({
  qrCode: one(qrCodes, { fields: [scans.qrId], references: [qrCodes.id] }),
}));
```

**Why relations**:
- Type-safe joins
- Eager loading (fetch QR code with scans)
- Drizzle-specific feature (not in all ORMs)

---

## Queries

### Insert QR Code

```ts
// app/api/qr/route.ts
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";
import { nanoid } from "nanoid";

const id = nanoid(12);
const slug = nanoid(10);
const manageToken = nanoid(32);
const manageTokenHash = await hashToken(manageToken);

await db.insert(qrCodes).values({
  id,
  slug,
  type: "url",
  targetUrl: "https://example.com",
  config: { fgColor: "#000000", bgColor: "#ffffff" },
  manageTokenHash,
  isActive: true,
});
```

**Key features**:
- **Type-safe**: TypeScript checks field types
- **nanoid**: Unique IDs (no collisions)
- **Hashed token**: Never store plain text tokens

### Select QR Code by Slug

```ts
// app/r/[slug]/route.ts
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

const [qr] = await db
  .select()
  .from(qrCodes)
  .where(eq(qrCodes.slug, slug))
  .limit(1);

if (!qr) {
  return new Response("Not found", { status: 404 });
}
```

**Key features**:
- **Type-safe**: `qr` is typed as `typeof qrCodes.$inferSelect`
- **`eq()`**: Drizzle's equality operator
- **`limit(1)`**: Only fetch one row

### Insert Scan

```ts
// app/r/[slug]/route.ts
import { db } from "@/lib/db";
import { scans } from "@/lib/db/schema";
import { nanoid } from "nanoid";

await db.insert(scans).values({
  id: nanoid(12),
  qrId: qr.id,
  country: "US", // from IP geolocation
  device: request.headers.get("user-agent") || "unknown",
});
```

**Key features**:
- **Async**: Non-blocking (doesn't slow down redirect)
- **Optional country**: Can be null if geolocation fails
- **Device**: User agent string

### Update QR Code

```ts
// app/api/qr/[slug]/route.ts (planned)
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

await db
  .update(qrCodes)
  .set({ targetUrl: "https://new-url.com", updatedAt: new Date() })
  .where(eq(qrCodes.slug, slug));
```

**Key features**:
- **Partial update**: Only update changed fields
- **`updatedAt`**: Automatically updated (or manually)

### Delete QR Code

```ts
// app/api/qr/[slug]/route.ts (planned)
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

await db.delete(qrCodes).where(eq(qrCodes.slug, slug));
// Scans are automatically deleted (cascade)
```

**Key features**:
- **Cascade delete**: Scans are automatically deleted
- **Soft delete**: Set `isActive: false` instead (recommended)

---

## Migrations

### Setup

```bash
# Install drizzle-kit
pnpm add -D drizzle-kit

# Create drizzle.config.ts
```

### drizzle.config.ts

```ts
import type { Config } from "drizzle-kit";

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
```

### Generate Migration

```bash
pnpm drizzle-kit generate
```

**Output**: `drizzle/0000_initial.sql`

### Apply Migration

```bash
pnpm drizzle-kit migrate
```

**Effect**: Creates tables in Neon Postgres.

### Migration Example

```sql
-- drizzle/0000_initial.sql
CREATE TABLE IF NOT EXISTS "qr_codes" (
  "id" text PRIMARY KEY NOT NULL,
  "slug" text UNIQUE NOT NULL,
  "type" text NOT NULL,
  "target_url" text NOT NULL,
  "config" jsonb NOT NULL,
  "manage_token_hash" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "scans" (
  "id" text PRIMARY KEY NOT NULL,
  "qr_id" text NOT NULL REFERENCES "qr_codes"("id") ON DELETE CASCADE,
  "scanned_at" timestamp DEFAULT now() NOT NULL,
  "country" text,
  "device" text NOT NULL
);

CREATE TABLE IF NOT EXISTS "rate_limits" (
  "key" text PRIMARY KEY NOT NULL,
  "window_start" timestamp DEFAULT now() NOT NULL,
  "count" integer DEFAULT 0 NOT NULL
);
```

---

## Security

### 1. Never Trust Client Input

**Bad**:
```ts
await db.insert(qrCodes).values({
  targetUrl: request.body.targetUrl, // Dangerous!
});
```

**Good**:
```ts
const parsed = createSchema.safeParse(await request.json());
if (!parsed.success) {
  return Response.json({ error: "validation.failed" }, { status: 400 });
}

await db.insert(qrCodes).values({
  targetUrl: parsed.data.targetUrl, // Validated!
});
```

### 2. Parameterized Queries

**Bad** (SQL injection):
```ts
await db.execute(`SELECT * FROM qr_codes WHERE slug = '${slug}'`);
```

**Good** (Drizzle):
```ts
await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
```

**Why**: Drizzle automatically escapes values (prevents SQL injection).

### 3. Hash Tokens

**Bad**:
```ts
await db.insert(qrCodes).values({
  manageToken: "abc123", // Plain text!
});
```

**Good**:
```ts
const manageTokenHash = await hashToken(manageToken);
await db.insert(qrCodes).values({
  manageTokenHash, // Hashed!
});
```

**Why**: If database is compromised, tokens are still secure.

### 4. Rate Limiting

```ts
// lib/security/rate-limit.ts
export async function checkRateLimit(key: string, limit: number, windowMs: number) {
  const now = new Date();
  const windowStart = new Date(now.getTime() - windowMs);

  const [record] = await db
    .select()
    .from(rateLimits)
    .where(eq(rateLimits.key, key))
    .limit(1);

  if (!record || record.windowStart < windowStart) {
    // New window
    await db.insert(rateLimits).values({ key, windowStart: now, count: 1 });
    return { allowed: true, remaining: limit - 1 };
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  // Increment count
  await db
    .update(rateLimits)
    .set({ count: record.count + 1 })
    .where(eq(rateLimits.key, key));

  return { allowed: true, remaining: limit - record.count - 1 };
}
```

**Usage**:
```ts
const { allowed } = await checkRateLimit(`${ip}:create_qr`, 10, 60_000);
if (!allowed) {
  return Response.json({ error: "rate_limit.exceeded" }, { status: 429 });
}
```

---

## Performance

### 1. Connection Pooling

Neon handles connection pooling automatically. No need for external pool (PgBouncer).

### 2. Indexes

**Add indexes for frequently queried columns**:

```sql
CREATE INDEX idx_qr_codes_slug ON qr_codes(slug);
CREATE INDEX idx_scans_qr_id ON scans(qr_id);
CREATE INDEX idx_scans_scanned_at ON scans(scanned_at);
```

**Why**: Speeds up lookups by slug, qr_id, and scanned_at.

### 3. Query Optimization

**Bad** (N+1 problem):
```ts
const qrs = await db.select().from(qrCodes);
for (const qr of qrs) {
  const scans = await db.select().from(scans).where(eq(scans.qrId, qr.id));
}
```

**Good** (join):
```ts
const qrs = await db
  .select({
    qr: qrCodes,
    scanCount: count(scans.id),
  })
  .from(qrCodes)
  .leftJoin(scans, eq(scans.qrId, qrCodes.id))
  .groupBy(qrCodes.id);
```

### 4. Caching

**Future**: Add caching for frequently accessed QR codes:

```ts
import { unstable_cache } from "next/cache";

const getQrBySlug = unstable_cache(
  async (slug: string) => {
    const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, slug)).limit(1);
    return qr;
  },
  ["qr-by-slug"],
  { revalidate: 60 }
);
```

---

## Testing

### Unit Tests

```ts
// lib/db/schema.test.ts
import { describe, expect, it } from "vitest";
import { qrCodes, scans } from "./schema";

describe("schema", () => {
  it("has correct table names", () => {
    expect(qrCodes._.name).toBe("qr_codes");
    expect(scans._.name).toBe("scans");
  });

  it("has correct columns", () => {
    expect(qrCodes.id).toBeDefined();
    expect(qrCodes.slug).toBeDefined();
    expect(qrCodes.targetUrl).toBeDefined();
  });
});
```

### Integration Tests (Planned)

```ts
// tests/integration/db.test.ts
import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";

describe("database", () => {
  beforeAll(async () => {
    // Setup test database
  });

  afterAll(async () => {
    // Cleanup
  });

  it("inserts and selects QR code", async () => {
    await db.insert(qrCodes).values({
      id: "test-id",
      slug: "test-slug",
      type: "url",
      targetUrl: "https://example.com",
      config: {},
      manageTokenHash: "hash",
    });

    const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, "test-slug")).limit(1);
    expect(qr).toBeDefined();
    expect(qr.targetUrl).toBe("https://example.com");
  });
});
```

---

## Future Enhancements

### 1. Auth (User Accounts)

```ts
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").unique().notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const qrCodes = pgTable("qr_codes", {
  // ... existing fields
  userId: text("user_id").references(() => users.id),
});
```

### 2. Analytics Dashboard

```ts
const analytics = await db
  .select({
    date: scans.scannedAt,
    count: count(scans.id),
  })
  .from(scans)
  .where(eq(scans.qrId, qrId))
  .groupBy(scans.scannedAt)
  .orderBy(scans.scannedAt);
```

### 3. Full-Text Search

```ts
import { tsVector, tsQuery } from "drizzle-orm/pg-core";

export const qrCodes = pgTable("qr_codes", {
  // ... existing fields
  searchVector: tsVector("search_vector"),
});
```

---

**Next**: [09-security.md](./09-security.md) — security checklist and best practices
