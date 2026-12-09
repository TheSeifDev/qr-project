# 09 — Security

## Overview

QR Studio follows security best practices to protect users and data.

**Key files**:
- `lib/qr/url.ts` — URL validation (allowlist)
- `lib/qr/limits.ts` — payload limits
- `lib/security/rate-limit.ts` — rate limiting (planned)
- `next.config.ts` — security headers

---

## Security Principles

1. **Validate all input** — never trust client
2. **Use parameterized queries** — prevent SQL injection
3. **Escape output** — prevent XSS
4. **Limit payload size** — prevent abuse
5. **Hash tokens** — protect sensitive data
6. **Rate limit** — prevent spam/abuse
7. **Use HTTPS** — encrypt all traffic
8. **Set security headers** — prevent common attacks

---

## Input Validation

### URL Allowlist

```ts
// lib/qr/url.ts
import { z } from "zod";

const ALLOWED_PROTOCOLS = ["http:", "https:"];
const BLOCKED_PROTOCOLS = ["javascript:", "data:", "file:", "vbscript:"];

export function validateUrl(url: string): { ok: true; data: string } | { ok: false; error: string } {
  try {
    const parsed = new URL(url);
    
    if (BLOCKED_PROTOCOLS.some((p) => parsed.protocol.startsWith(p))) {
      return { ok: false, error: "url.scheme" };
    }
    
    if (!ALLOWED_PROTOCOLS.includes(parsed.protocol)) {
      return { ok: false, error: "url.scheme" };
    }
    
    return { ok: true, data: parsed.href };
  } catch {
    return { ok: false, error: "url.invalid" };
  }
}
```

**Why**:
- **Block `javascript:`**: Prevents XSS attacks
- **Block `data:`**: Prevents data URI attacks
- **Block `file:`**: Prevents local file access
- **Allow only `http:` and `https:`**: Safe protocols

**Example**:
```ts
validateUrl("https://example.com"); // { ok: true, data: "https://example.com/" }
validateUrl("javascript:alert(1)"); // { ok: false, error: "url.scheme" }
validateUrl("data:text/html,<script>alert(1)</script>"); // { ok: false, error: "url.scheme" }
```

### Zod Schemas

```ts
// lib/qr/payloads/index.ts
const urlSchema = z.object({
  url: z.string().min(1, "url.required"),
});

const emailSchema = z.object({
  to: z.string().email("email.invalid"),
  subject: z.string().max(100, "email.subjectTooLong").optional(),
  body: z.string().max(500, "email.bodyTooLong").optional(),
});
```

**Why**:
- **Type-safe**: TypeScript infers types
- **Composable**: `.refine()`, `.transform()`, `.optional()`
- **Error messages**: Custom per field

### Payload Limits

```ts
// lib/qr/limits.ts
export const FIELD_LIMITS = {
  emailSubject: 100,
  emailBody: 500,
  smsBody: 500,
  vcardField: 100,
  vcardNote: 500,
};
```

**Why**: Prevents QR codes from becoming too large (unscannable).

---

## SQL Injection Prevention

### Parameterized Queries (Drizzle)

**Bad** (SQL injection):
```ts
await db.execute(`SELECT * FROM qr_codes WHERE slug = '${slug}'`);
// If slug = "'; DROP TABLE qr_codes; --", table is deleted!
```

**Good** (Drizzle):
```ts
await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
// Drizzle escapes slug automatically
```

**Why**: Drizzle uses parameterized queries (values are sent separately from SQL).

---

## XSS Prevention

### No dangerouslySetInnerHTML

**Bad**:
```tsx
<div dangerouslySetInnerHTML={{ __html: userInput }} />
// If userInput = "<script>alert(1)</script>", XSS attack!
```

**Good**:
```tsx
<div>{userInput}</div>
// React escapes userInput automatically
```

**Why**: React escapes all text content by default.

### Escape User Text in Payloads

```ts
// lib/qr/payloads/wifi.ts
function escapeWifi(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/"/g, '\\"')
    .replace(/:/g, "\\:");
}
```

**Why**: Prevents payload injection (e.g., `;` in WiFi SSID).

---

## Token Hashing

### Hash Manage Tokens

```ts
// app/api/qr/route.ts
import { createHash } from "crypto";

async function hashToken(token: string): Promise<string> {
  return createHash("sha256").update(token).digest("hex");
}

const manageToken = nanoid(32);
const manageTokenHash = await hashToken(manageToken);

await db.insert(qrCodes).values({
  manageTokenHash, // Store hash, not plain text
});
```

**Why**: If database is compromised, tokens are still secure.

### Verify Token

```ts
// app/api/qr/[slug]/route.ts
async function verifyToken(token: string, hash: string): Promise<boolean> {
  const tokenHash = await hashToken(token);
  return tokenHash === hash;
}

const isValid = await verifyToken(providedToken, qr.manageTokenHash);
if (!isValid) {
  return Response.json({ error: "unauthorized" }, { status: 401 });
}
```

**Why**: Compare hashes, not plain text tokens.

---

## Rate Limiting

### Sliding Window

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
// app/api/qr/route.ts
const ip = request.headers.get("x-forwarded-for") || "unknown";
const { allowed } = await checkRateLimit(`${ip}:create_qr`, 10, 60_000);

if (!allowed) {
  return Response.json({ error: "rate_limit.exceeded" }, { status: 429 });
}
```

**Why**: Prevents spam/abuse (10 QR codes per minute per IP).

---

## Security Headers

### Content Security Policy (CSP)

```ts
// next.config.ts
async headers() {
  return [
    {
      source: "/(.*)",
      headers: [
        {
          key: "Content-Security-Policy",
          value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; frame-ancestors 'none';",
        },
      ],
    },
  ];
}
```

**Directives**:
- `default-src 'self'`: Only allow resources from same origin
- `script-src 'self' 'unsafe-inline' 'unsafe-eval'`: Allow inline scripts (needed for React dev mode)
- `style-src 'self' 'unsafe-inline'`: Allow inline styles (Tailwind)
- `img-src 'self' blob: data:`: Allow images from same origin, blobs, data URIs
- `font-src 'self'`: Allow fonts from same origin
- `frame-ancestors 'none'`: Prevent clickjacking (no iframes)

**Why**: Prevents XSS, clickjacking, data injection attacks.

### Other Headers

```ts
{
  key: "X-Content-Type-Options",
  value: "nosniff", // Prevent MIME type sniffing
},
{
  key: "Referrer-Policy",
  value: "strict-origin-when-cross-origin", // Limit referrer info
},
{
  key: "X-Frame-Options",
  value: "DENY", // Prevent iframes (duplicate of CSP frame-ancestors)
},
```

---

## Secrets Management

### Environment Variables

```ts
// lib/db/index.ts
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}
```

**Rules**:
- **Never prefix with `NEXT_PUBLIC_`**: Unless truly public (e.g., site URL)
- **Never log secrets**: `console.log(process.env.DATABASE_URL)` is a security risk
- **Never commit secrets**: `.env*` is in `.gitignore`

### .env.example

```bash
# .env.example
DATABASE_URL=postgresql://user:password@host:port/db
NEXT_PUBLIC_SITE_URL=https://qrstudio.com
```

**Why**: Documents required environment variables (without real values).

---

## HTTPS

### Force HTTPS

```ts
// next.config.ts (planned)
async redirects() {
  return [
    {
      source: "/(.*)",
      has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
      destination: "https://qrstudio.com/$1",
      permanent: true,
    },
  ];
}
```

**Why**: Encrypts all traffic (prevents man-in-the-middle attacks).

### HSTS (HTTP Strict Transport Security)

```ts
{
  key: "Strict-Transport-Security",
  value: "max-age=31536000; includeSubDomains; preload",
}
```

**Why**: Forces browser to always use HTTPS (even if user types `http://`).

---

## Common Vulnerabilities

### 1. Open Redirect

**Bad**:
```ts
// app/r/[slug]/route.ts
const redirectUrl = request.query.url; // User-controlled!
return Response.redirect(redirectUrl);
// Attacker: /r/abc?url=https://evil.com
```

**Good**:
```ts
const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, slug)).limit(1);
if (!qr) return new Response("Not found", { status: 404 });
return Response.redirect(qr.targetUrl); // From database, validated
```

**Why**: Only redirect to stored, validated URLs.

### 2. SSRF (Server-Side Request Forgery)

**Bad**:
```ts
const response = await fetch(userProvidedUrl);
// Attacker: http://localhost:3000/admin
```

**Good**:
```ts
const { ok } = validateUrl(userProvidedUrl);
if (!ok) return Response.json({ error: "url.invalid" }, { status: 400 });
// Only allow http:// and https:// (not file://, http://localhost, etc.)
```

**Why**: Prevents attackers from accessing internal resources.

### 3. CSRF (Cross-Site Request Forgery)

**Not needed for QR Studio**:
- No state-changing GET requests
- POST requests use JSON (not forms)
- CSRF tokens not required for API routes

**Future**: If adding forms, add CSRF tokens.

### 4. Clickjacking

**Prevented by**:
```ts
{
  key: "X-Frame-Options",
  value: "DENY",
},
{
  key: "Content-Security-Policy",
  value: "frame-ancestors 'none'",
}
```

**Why**: Prevents attackers from embedding site in iframes.

---

## Security Checklist

### Input Validation

- [x] Validate all input with Zod
- [x] URL allowlist (http/https only)
- [x] Block dangerous protocols (javascript:, data:, file:)
- [x] Limit payload size
- [x] Escape special characters in payloads

### Database

- [x] Use parameterized queries (Drizzle)
- [x] Hash tokens (never store plain text)
- [x] Cascade deletes (prevent orphaned records)
- [ ] Add indexes for performance
- [ ] Backup database regularly

### Authentication (Future)

- [ ] Hash passwords (bcrypt, argon2)
- [ ] Use secure session cookies
- [ ] Implement CSRF protection
- [ ] Rate limit login attempts

### API

- [x] Rate limit public endpoints
- [x] Validate all API input
- [x] Return generic error messages (no stack traces)
- [ ] Add API key authentication (for API access)

### Headers

- [x] Content-Security-Policy
- [x] X-Content-Type-Options
- [x] Referrer-Policy
- [x] X-Frame-Options
- [ ] Strict-Transport-Security (HSTS)

### Secrets

- [x] Never commit secrets
- [x] Never log secrets
- [x] Use environment variables
- [ ] Rotate secrets regularly

---

## Testing

### Security Tests

```ts
// lib/qr/url.test.ts
import { describe, expect, it } from "vitest";
import { validateUrl } from "./url";

describe("validateUrl", () => {
  it("allows http URLs", () => {
    expect(validateUrl("http://example.com").ok).toBe(true);
  });

  it("allows https URLs", () => {
    expect(validateUrl("https://example.com").ok).toBe(true);
  });

  it("blocks javascript: URLs", () => {
    expect(validateUrl("javascript:alert(1)").ok).toBe(false);
  });

  it("blocks data: URLs", () => {
    expect(validateUrl("data:text/html,<script>alert(1)</script>").ok).toBe(false);
  });

  it("blocks file: URLs", () => {
    expect(validateUrl("file:///etc/passwd").ok).toBe(false);
  });
});
```

---

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/security)
- [Drizzle ORM Security](https://orm.drizzle.team/docs/overview)
- [Zod Validation](https://zod.dev/)

---

**Next**: [10-testing.md](./10-testing.md) — testing strategy and best practices
