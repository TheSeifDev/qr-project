# 13 — Troubleshooting

## Overview

Common issues and solutions for QR Studio.

---

## Build Errors

### 1. TypeScript Errors

**Error**: `Type 'string' is not assignable to type 'Locale'`

**Cause**: Type mismatch (string vs union type)

**Solution**:
```ts
// Bad
const lang = params.lang; // string

// Good
const lang = params.lang as Locale; // Type assertion
```

---

### 2. Module Not Found

**Error**: `Module not found: Can't resolve '@/lib/db'`

**Cause**: Missing alias or incorrect path

**Solution**:
```ts
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

### 3. Environment Variable Not Set

**Error**: `DATABASE_URL is not set`

**Cause**: Missing environment variable

**Solution**:
```bash
# .env.local
DATABASE_URL=postgresql://user:password@host:port/db
```

---

### 4. Zod Validation Error

**Error**: `Expected 2-3 arguments, but got 1` (zod 4)

**Cause**: Zod 4 changed `z.record()` API

**Solution**:
```ts
// Bad (zod 3)
z.record(z.unknown())

// Good (zod 4)
z.record(z.string(), z.unknown())
```

---

## Runtime Errors

### 1. QR Code Not Rendering

**Symptom**: Blank QR preview area

**Cause**: `useQrCodeStyling` hook not cleaning up previous QR

**Solution**:
```ts
// useQrCodeStyling.ts
useEffect(() => {
  if (!qrRef.current) return;
  
  // Clear previous QR
  qrRef.current.innerHTML = "";
  
  const qr = new QRCodeStyling({ ... });
  qr.append(qrRef.current);
  
  return () => {
    qrRef.current?.querySelector("svg")?.remove();
  };
}, [options.data]);
```

---

### 2. Arabic Text in Arial Font

**Symptom**: Arabic text renders in Arial instead of IBM Plex Sans Arabic

**Cause**: Montserrat's font fallback uses Arial (has Arabic glyphs)

**Solution**:
```ts
// app/[lang]/layout.tsx
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  adjustFontFallback: false, // Critical!
});
```

---

### 3. CSP eval() Error

**Error**: `eval() is not supported in this environment`

**Cause**: CSP missing `'unsafe-eval'` (needed for React dev mode)

**Solution**:
```ts
// next.config.ts
{
  key: "Content-Security-Policy",
  value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; ...",
}
```

---

### 4. Database Connection Error

**Error**: `connection refused` or `timeout`

**Cause**: Incorrect DATABASE_URL or network issue

**Solution**:
1. Check DATABASE_URL format:
   ```
   postgresql://user:password@host:port/db?sslmode=require
   ```
2. Verify Neon project is active
3. Check firewall rules (allow Neon IP)

---

### 5. Rate Limit Exceeded

**Error**: `429 Too Many Requests`

**Cause**: Exceeded rate limit (10 requests per minute)

**Solution**:
- Wait 1 minute
- Increase rate limit in `lib/security/rate-limit.ts`
- Implement user authentication (higher limits for logged-in users)

---

## Deployment Issues

### 1. Vercel Build Fails

**Error**: `Build failed` with no details

**Cause**: Missing environment variables or build error

**Solution**:
1. Check Vercel logs (Deployments → Build Logs)
2. Verify environment variables are set
3. Test build locally: `pnpm build`

---

### 2. Custom Domain Not Working

**Symptom**: Domain shows Vercel default page

**Cause**: DNS not propagated or incorrect configuration

**Solution**:
1. Wait 5 minutes to 48 hours (DNS propagation)
2. Check DNS records:
   ```bash
   dig qrstudio.com
   ```
3. Verify Vercel domain settings

---

### 3. Database Migration Fails

**Error**: `relation "qr_codes" already exists`

**Cause**: Migration already applied or manual table creation

**Solution**:
```bash
# Reset migrations
pnpm drizzle-kit drop
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

---

## Testing Issues

### 1. Vitest Cannot Find Tests

**Error**: `No test files found`

**Cause**: Incorrect test file pattern

**Solution**:
```ts
// vitest.config.mts
export default defineConfig({
  test: {
    include: ["**/*.test.ts", "**/*.test.tsx"],
  },
});
```

---

### 2. Component Test Fails

**Error**: `Unable to find element`

**Cause**: Element not rendered or incorrect query

**Solution**:
```tsx
// Bad
screen.getByText("Submit") // Exact match required

// Good
screen.getByRole("button", { name: /submit/i }) // Case-insensitive regex
```

---

### 3. Playwright Test Timeout

**Error**: `Timeout 30000ms exceeded`

**Cause**: Element not found or slow network

**Solution**:
```ts
// Increase timeout
test("slow test", async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
  // ...
});
```

---

## Performance Issues

### 1. Slow Page Load

**Symptom**: LCP > 2.5s

**Cause**: Large bundle size or slow API

**Solution**:
1. Analyze bundle: `pnpm build -- --analyze`
2. Remove unused dependencies
3. Enable code splitting
4. Optimize images

---

### 2. QR Code Slow to Render

**Symptom**: QR preview lags when typing

**Cause**: Re-rendering on every keystroke

**Solution**:
```tsx
// Debounce input
const debouncedData = useDebounce(data, 300);

const qrData = useMemo(() => {
  return buildPayload(type, debouncedData, "M");
}, [type, debouncedData]);
```

---

### 3. GSAP Animation Janky

**Symptom**: Animations stutter or drop frames

**Cause**: CPU-bound animations or too many elements

**Solution**:
```ts
// Force GPU acceleration
gsap.to(element, {
  x: 100,
  force3D: true,
});

// Reduce number of animated elements
// Use will-change: transform in CSS
```

---

## Security Issues

### 1. XSS Vulnerability

**Symptom**: User input rendered as HTML

**Cause**: Using `dangerouslySetInnerHTML`

**Solution**:
```tsx
// Bad
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// Good
<div>{userInput}</div> // React escapes automatically
```

---

### 2. SQL Injection

**Symptom**: Database query includes user input

**Cause**: String concatenation in SQL

**Solution**:
```ts
// Bad
await db.execute(`SELECT * FROM qr_codes WHERE slug = '${slug}'`);

// Good
await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
```

---

### 3. Open Redirect

**Symptom**: Redirect to attacker-controlled URL

**Cause**: Using user input in redirect

**Solution**:
```ts
// Bad
return Response.redirect(request.query.url);

// Good
const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
return Response.redirect(qr.targetUrl); // Validated
```

---

## Common Mistakes

### 1. Forgetting to Escape Payloads

**Bad**:
```ts
`WIFI:T:WPA;S:My;Network;P:Pass:word;;`
```

**Good**:
```ts
`WIFI:T:WPA;S:My\;Network;P:Pass\:word;;`
```

---

### 2. Using Physical Properties in RTL

**Bad**:
```tsx
<div className="ml-4">
```

**Good**:
```tsx
<div className="ms-4"> // margin-start
```

---

### 3. Tight Letter-Spacing on Arabic

**Bad**:
```tsx
<h1 className="tracking-tight">ابدأ هنا</h1>
```

**Good**:
```tsx
<h1>ابدأ هنا</h1> // Normal letter-spacing
```

---

### 4. Not Handling Validation Errors

**Bad**:
```ts
const result = buildPayload(type, data, "M");
console.log(result.data); // Error if result.ok is false
```

**Good**:
```ts
const result = buildPayload(type, data, "M");
if (!result.ok) {
  console.error(result.error);
  return;
}
console.log(result.data);
```

---

## Debugging Tips

### 1. Enable Debug Mode

```bash
# Next.js
DEBUG=next:* pnpm dev
```

### 2. Check Network Requests

**Chrome DevTools** → Network tab → Filter by XHR

### 3. Inspect Database

```bash
# Connect to Neon
psql $DATABASE_URL

# List tables
\dt

# Query QR codes
SELECT * FROM qr_codes LIMIT 10;
```

### 4. Log Payloads

```ts
console.log("Payload:", buildPayload(type, data, "M"));
```

### 5. Test in Incognito Mode

**Why**: Disables extensions, clears cache

---

## Getting Help

### Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Neon Documentation](https://neon.tech/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Vercel Community](https://github.com/vercel/next.js/discussions)

### Logs

- **Vercel**: Dashboard → Deployments → Logs
- **Neon**: Dashboard → Logs
- **Browser**: DevTools → Console

---

**Next**: [14-faq.md](./14-faq.md) — frequently asked questions
