# 17 — Self-Assessment Quiz

## Overview

Test your understanding of QR Studio with these questions. Answers are at the bottom of each section.

---

## 1. Architecture & Structure

### Q1: What is the purpose of the `app/[lang]/` directory?

<details>
<summary>Answer</summary>

Dynamic route for internationalization. `[lang]` is a parameter that can be `en` or `ar`. Each language has its own layout and pages.
</details>

### Q2: Where are pure functions (payload builders, validators) located?

<details>
<summary>Answer</summary>

`lib/` directory. Pure functions have no React or database dependencies, making them easy to test.
</details>

### Q3: What is the difference between Server Components and Client Components?

<details>
<summary>Answer</summary>

- **Server Components**: Run on server, no JavaScript sent to browser, default in Next.js
- **Client Components**: Run in browser, marked with `"use client"`, used for interactivity
</details>

### Q4: Why is `server-only` imported in `lib/db/index.ts`?

<details>
<summary>Answer</summary>

Prevents database client from being imported in client components. If imported in client code, build fails with clear error.
</details>

---

## 2. Design System

### Q5: What are the two fonts used in QR Studio?

<details>
<summary>Answer</summary>

1. **Montserrat**: Latin text (headlines, UI)
2. **IBM Plex Sans Arabic**: Arabic text
</details>

### Q6: Why is `adjustFontFallback: false` set on Montserrat?

<details>
<summary>Answer</summary>

By default, `next/font` generates a fallback font using local Arial. Arial has Arabic glyphs, so browser renders Arabic text in Arial instead of IBM Plex Sans Arabic. Disabling fallback forces browser to use IBM Plex Sans Arabic.
</details>

### Q7: What is the neo-brutalist design style?

<details>
<summary>Answer</summary>

Bold colors, hard shadows (no blur), thick borders, rounded corners. Not minimal or corporate — fun and energetic.
</details>

### Q8: What CSS properties should you use for RTL support?

<details>
<summary>Answer</summary>

Logical properties:
- `ms-4` (margin-start) instead of `ml-4`
- `pe-4` (padding-end) instead of `pr-4`
- `start-0` instead of `left-0`
</details>

---

## 3. i18n

### Q9: How does locale negotiation work?

<details>
<summary>Answer</summary>

When user visits `/` (no locale), `negotiateLocale()` parses `Accept-Language` header and selects best match from supported locales (`en`, `ar`). Falls back to `en` if no match.
</details>

### Q10: Why is the dictionary passed as a prop to client components?

<details>
<summary>Answer</summary>

Client components can't access server-side data. Passing dictionary as prop keeps client bundle small (no dictionary in client JS) and is type-safe.
</details>

### Q11: How do you switch between languages?

<details>
<summary>Answer</summary>

Use `LanguageSwitch` component. It uses `otherLocale()` to get alternate language and `swapLocaleInPath()` to update URL.
</details>

---

## 4. QR Generator

### Q12: What are the 7 QR types supported?

<details>
<summary>Answer</summary>

1. URL
2. Text
3. Email
4. Phone
5. SMS
6. WiFi
7. vCard
</details>

### Q13: Why is `useMemo` used for `qrData`?

<details>
<summary>Answer</summary>

Avoid rebuilding payload on every render. Only rebuild when `type` or `data` changes. Performance optimization.
</details>

### Q14: What is the purpose of `useQrCodeStyling` hook?

<details>
<summary>Answer</summary>

Manages QR code rendering:
- Creates QRCodeStyling instance
- Clears previous QR before appending new one
- Provides `download()` function for PNG/SVG/WebP
</details>

### Q15: What happens if payload validation fails?

<details>
<summary>Answer</summary>

`buildPayload()` returns `{ ok: false, error: "error.message" }`. Generator falls back to `"https://example.com"` to prevent empty QR.
</details>

---

## 5. Payloads

### Q16: What is the format for WiFi QR codes?

<details>
<summary>Answer</summary>

`WIFI:T:<encryption>;S:<ssid>;P:<password>;H:<hidden>;;`

Example: `WIFI:T:WPA;S:MyNetwork;P:MyPassword;;`
</details>

### Q17: Why do special characters need to be escaped in payloads?

<details>
<summary>Answer</summary>

Payloads use delimiters (`;`, `:`, `,`). Special characters must be escaped to avoid parsing errors. Example: `;` in WiFi SSID → `\;`
</details>

### Q18: What is vCard line folding?

<details>
<summary>Answer</summary>

RFC 2425 requires lines to be folded at 75 bytes. Continuation lines start with a space. Prevents very long lines.
</details>

### Q19: What are the error correction levels?

<details>
<summary>Answer</summary>

- **L**: 7% recovery, 100% capacity
- **M**: 15% recovery, 85% capacity (default)
- **Q**: 25% recovery, 70% capacity
- **H**: 30% recovery, 55% capacity (required for logos)
</details>

---

## 6. Database

### Q20: What is Neon Postgres?

<details>
<summary>Answer</summary>

Serverless Postgres with:
- Branching (like Git)
- HTTP protocol (works in edge functions)
- Connection pooling
- Scales to zero
</details>

### Q21: Why use Drizzle ORM instead of Prisma?

<details>
<summary>Answer</summary>

Drizzle is:
- Lighter (~7KB vs ~200KB)
- SQL-like syntax (not abstracted)
- Better performance
- More control

Trade-off: Requires more SQL knowledge.
</details>

### Q22: What is the purpose of `manageTokenHash`?

<details>
<summary>Answer</summary>

Hashed token for editing QR codes. Never stored in plain text. If database is compromised, tokens are still secure.
</details>

### Q23: What happens when a QR code is deleted?

<details>
<summary>Answer</summary>

Scans are automatically deleted (cascade delete). Prevents orphaned records.
</details>

---

## 7. Security

### Q24: What URLs are allowed in QR codes?

<details>
<summary>Answer</summary>

Only `http:` and `https:`. Blocked: `javascript:`, `data:`, `file:`, `vbscript:`. Prevents XSS and other attacks.
</details>

### Q25: How do you prevent SQL injection?

<details>
<summary>Answer</summary>

Use parameterized queries (Drizzle ORM). Never concatenate user input into SQL strings.
</details>

### Q26: What is the purpose of rate limiting?

<details>
<summary>Answer</summary>

Prevents spam/abuse. Limits number of requests per IP (e.g., 10 QR codes per minute).
</details>

### Q27: What security headers are set?

<details>
<summary>Answer</summary>

- **Content-Security-Policy**: Prevents XSS
- **X-Content-Type-Options**: Prevents MIME sniffing
- **Referrer-Policy**: Limits referrer info
- **X-Frame-Options**: Prevents clickjacking
</details>

---

## 8. Testing

### Q28: What testing frameworks are used?

<details>
<summary>Answer</summary>

- **Vitest**: Unit and component tests
- **Playwright**: E2E tests
- **Testing Library**: Component testing utilities
</details>

### Q29: What should you test in unit tests?

<details>
<summary>Answer</summary>

Pure functions:
- Payload builders
- Validators
- Contrast checks
- Utility functions
</details>

### Q30: Why avoid snapshot tests?

<details>
<summary>Answer</summary>

Brittle, hard to maintain, doesn't test behavior. Better to test specific elements and text.
</details>

---

## 9. Performance

### Q31: How do you reduce bundle size?

<details>
<summary>Answer</summary>

- Tree shaking (automatic)
- Code splitting (by route)
- Dynamic imports (load on demand)
- Remove unused dependencies
</details>

### Q32: What is LCP and what is the target?

<details>
<summary>Answer</summary>

**LCP** (Largest Contentful Paint): Loading performance metric. Target: < 2.5s.
</details>

### Q33: How do you optimize GSAP animations?

<details>
<summary>Answer</summary>

- Cleanup on unmount (prevent memory leaks)
- Respect `prefers-reduced-motion`
- Use GPU acceleration (`force3D: true`)
</details>

---

## 10. Deployment

### Q34: How do you deploy to Vercel?

<details>
<summary>Answer</summary>

1. Push to GitHub
2. Import repository in Vercel
3. Set environment variables
4. Click "Deploy"
</details>

### Q35: What environment variables are required?

<details>
<summary>Answer</summary>

- `DATABASE_URL`: Neon Postgres connection string
- `NEXT_PUBLIC_SITE_URL`: Site URL for metadata
</details>

### Q36: How do you run database migrations?

<details>
<summary>Answer</summary>

```bash
pnpm drizzle-kit migrate
```

Or via API route (one-time use).
</details>

---

## Scoring

### 0-10 correct: Beginner

Review the study docs again. Focus on architecture and basic concepts.

### 11-20 correct: Intermediate

Good understanding! Review areas where you missed questions.

### 21-30 correct: Advanced

Excellent! You understand QR Studio well. Ready to contribute.

### 31-36 correct: Expert

Outstanding! You can defend QR Studio in any technical discussion.

---

## Next Steps

1. Review missed questions
2. Re-read relevant study docs
3. Practice building features
4. Contribute to the project

---

**Next**: [99-open-questions.md](./99-open-questions.md) — open questions and future work
