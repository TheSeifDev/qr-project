# 03 — Architecture

## Folder Structure

```
qr/
├── app/                          # Next.js App Router
│   ├── [lang]/                   # i18n routing (en, ar)
│   │   ├── layout.tsx            # Root layout (fonts, metadata, header)
│   │   ├── page.tsx              # Home page (Hero + Generator)
│   │   ├── types/                # QR types page
│   │   ├── templates/            # Templates gallery
│   │   ├── how-it-works/         # How it works
│   │   ├── faq/                  # FAQ
│   │   ├── compare/              # Compare vs competitors
│   │   ├── inspect/              # QR inspector
│   │   ├── bulk/                 # Bulk generator
│   │   ├── manage/               # Manage dynamic QR
│   │   │   └── [slug]/           # Edit specific QR
│   │   ├── report/               # Report issue
│   │   └── privacy/              # Privacy policy
│   ├── api/
│   │   └── qr/
│   │       └── route.ts          # POST: create dynamic QR
│   ├── r/
│   │   └── [slug]/
│   │       └── route.ts          # GET: redirect + record scan
│   ├── layout.tsx                # Global layout (not used)
│   ├── globals.css               # Design tokens + Tailwind
│   └── favicon.ico
├── components/
│   ├── ui/                       # shadcn components (Button, Card, Sheet, etc.)
│   ├── generator/                # QR Generator
│   │   ├── Generator.tsx         # Main form (7 types)
│   │   ├── QrPreview.tsx         # Live preview
│   │   └── useQrCodeStyling.ts   # QR rendering hook
│   ├── landing/                  # Landing page sections
│   │   ├── Hero.tsx              # Hero section
│   │   ├── HeroMotion.tsx        # GSAP animations
│   │   ├── Ribbon.tsx            # Marquee ribbons
│   │   ├── Clouds.tsx            # Floating clouds
│   │   └── Sparkles.tsx          # Sparkle decorations
│   └── layout/                   # Site layout
│       ├── SiteHeader.tsx        # Sticky header (nav, language switch)
│       ├── nav/
│       │   ├── NavLinks.ts       # Config-driven links
│       │   ├── DesktopNav.tsx    # Desktop navigation
│       │   ├── MobileNav.tsx     # Mobile menu (full-screen)
│       │   └── LanguageSwitch.tsx # Language dropdown
├── lib/
│   ├── qr/                       # QR logic (pure, testable)
│   │   ├── payloads/             # Payload builders
│   │   │   ├── index.ts          # Main export (buildPayload, PAYLOADS)
│   │   │   ├── url.ts            # URL payload
│   │   │   ├── text.ts           # Text payload
│   │   │   ├── email.ts          # Email payload (mailto:)
│   │   │   ├── phone.ts          # Phone payload (tel:)
│   │   │   ├── sms.ts            # SMS payload (sms:)
│   │   │   ├── wifi.ts           # WiFi payload (WIFI:)
│   │   │   └── vcard.ts          # vCard 3.0 payload
│   │   ├── limits.ts             # Max lengths, logo size
│   │   ├── contrast.ts           # WCAG contrast ratio
│   │   └── url.ts                # URL validation (allowlist)
│   ├── db/                       # Database
│   │   ├── index.ts              # Neon client
│   │   └── schema.ts             # Drizzle schema (qrCodes, scans, rateLimits)
│   ├── validation/               # Zod schemas
│   ├── security/                 # Rate limiting, URL allowlist
│   ├── i18n/                     # i18n utilities
│   │   ├── config.ts             # Languages, default locale
│   │   ├── dictionaries.ts       # Dictionary loader
│   │   └── types.ts              # Dictionary types
│   └── utils.ts                  # cn() utility
├── tests/                        # E2E tests (Planned)
├── docs/
│   ├── DESIGN_SYSTEM.md          # Design tokens, colors, fonts
│   ├── SECURITY.md               # Security checklist
│   ├── TESTING.md                # Testing guide
│   ├── ARCHITECTURE.md           # High-level architecture
│   ├── PROJECT.md                # Project vision + phases
│   └── study/                    # Study documentation (this folder)
├── public/                       # Static assets
├── messages/                     # i18n dictionaries (en.json, ar.json)
├── next.config.ts                # Next.js config (security headers, Turbopack)
├── tsconfig.json                 # TypeScript config
├── vitest.config.mts             # Vitest config
├── components.json               # shadcn config
└── package.json                  # Dependencies + scripts
```

---

## Data Flow

### Static QR Generation (Phase 1)

```
User Input (URL, Text, etc.)
    ↓
Generator.tsx (form state)
    ↓
useMemo → buildPayload(type, data, ecl)
    ↓
qrData (string)
    ↓
useQrCodeStyling hook
    ↓
QRCodeStyling instance
    ↓
SVG rendering in DOM
    ↓
Download (PNG/SVG)
```

**Key files**:
- `components/generator/Generator.tsx` — form state + payload building
- `lib/qr/payloads/index.ts` — `buildPayload()` function
- `components/generator/useQrCodeStyling.ts` — QR rendering

**No server involvement** — everything happens client-side.

---

### Dynamic QR Creation (Phase 2)

```
User Input (URL + config)
    ↓
POST /api/qr
    ↓
zod validation (createSchema)
    ↓
nanoid(10) → slug
    ↓
Drizzle INSERT → qrCodes table
    ↓
Return { slug, manageToken, url }
```

**Key files**:
- `app/api/qr/route.ts` — API endpoint
- `lib/db/schema.ts` — `qrCodes` table
- `lib/qr/url.ts` — URL validation

**Server-side** — requires Neon Postgres connection.

---

### Dynamic QR Redirect (Phase 2)

```
GET /r/[slug]
    ↓
Drizzle SELECT → qrCodes WHERE slug = ?
    ↓
If not found → 404
    ↓
Drizzle INSERT → scans (record scan)
    ↓
Redirect 302 → targetUrl
```

**Key files**:
- `app/r/[slug]/route.ts` — redirect endpoint
- `lib/db/schema.ts` — `scans` table

**Server-side** — requires Neon Postgres connection.

---

### i18n Flow

```
User visits /en or /ar (or / → proxy.ts negotiates)
    ↓
app/[lang]/layout.tsx
    ↓
getDictionary(lang)
    ↓
Load messages/{lang}.json
    ↓
Pass dict to components
    ↓
Components render with translated strings
```

**Key files**:
- `app/[lang]/layout.tsx` — root layout
- `lib/i18n/dictionaries.ts` — `getDictionary()` function
- `messages/en.json`, `messages/ar.json` — translations

**No runtime i18n library** — simple JSON-based approach.

---

## Component Hierarchy

### Home Page

```
<RootLayout>
  <SiteHeader />
  <main id="main">
    <Hero dict={dict.hero} qr={<QrCode />} />
    <Generator dict={dict.generator} />
  </main>
</RootLayout>
```

### Generator

```
<Generator>
  <form>
    <select> (type: URL, Text, Email, etc.)
    <input> (type-specific fields)
    <QrPreview data={qrData} options={qrOptions} />
    <button> (Download PNG)
    <button> (Download SVG)
  </form>
</Generator>
```

### SiteHeader

```
<SiteHeader>
  <Link href="/"> (logo)
  <DesktopNav links={NAV_LINKS} />
  <LanguageSwitch />
  <Link href="/#generator"> (CTA)
  <MobileNav /> (hamburger menu)
</SiteHeader>
```

---

## Database Schema

### qrCodes

```ts
{
  id: string (nanoid, 12 chars)
  slug: string (nanoid, 10 chars, unique)
  targetUrl: string (validated URL)
  type: "url" | "text" | "email" | "phone" | "sms" | "wifi" | "vcard"
  config: JSONB (QR customization options)
  manageToken: string (nanoid, 32 chars, unique)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### scans

```ts
{
  id: string (nanoid, 12 chars)
  qrId: string (FK → qrCodes.id)
  scannedAt: timestamp
  userAgent: string (browser/device info)
  country: string (2-letter code, optional)
}
```

### rateLimits

```ts
{
  id: string (nanoid, 12 chars)
  ip: string (client IP)
  action: string ("create_qr", "scan_redirect")
  count: number
  windowStart: timestamp
}
```

**Key files**:
- `lib/db/schema.ts` — table definitions
- `lib/db/index.ts` — Neon client

---

## Security Layers

```
Request
  ↓
Next.js Middleware (planned)
  ↓
Rate Limiting (lib/security/rate-limit.ts)
  ↓
Input Validation (zod schemas)
  ↓
URL Allowlist (lib/qr/url.ts)
  ↓
Database Query (parameterized, Drizzle)
  ↓
Response
```

**Key security features**:
- **Rate limiting**: 10 requests per minute per IP (planned)
- **Input validation**: zod schemas for all API inputs
- **URL allowlist**: only `http:` and `https:` protocols (no `javascript:`, `data:`, `file:`)
- **Parameterized queries**: Drizzle ORM prevents SQL injection
- **CSP headers**: `default-src 'self'`, `frame-ancestors 'none'`
- **No secrets in client**: all env vars read server-side only

**Key files**:
- `app/api/qr/route.ts` — validation + rate limiting
- `lib/qr/url.ts` — URL allowlist
- `next.config.ts` — CSP headers

---

## Performance Optimizations

### Client-Side

1. **Code splitting**: Next.js automatically splits code by route
2. **Tree shaking**: unused dependencies removed at build time
3. **Image optimization**: `next/image` (not used yet, but available)
4. **Font optimization**: `next/font` (Montserrat + IBM Plex Sans Arabic)
5. **GSAP cleanup**: `useGSAP` hook prevents memory leaks

### Server-Side

1. **Server Components**: default for all pages (less client JS)
2. **Partial Prerendering (PPR)**: static shell + dynamic content (planned)
3. **Edge runtime**: API routes can run at the edge (planned)
4. **Database connection pooling**: Neon handles this automatically

### Bundle Size

| Optimization | Impact |
|--------------|--------|
| Tree shaking | -30% bundle size |
| Code splitting | Faster initial load |
| Server Components | -50% client JS |
| Font subsetting | -80% font size |

---

## Testing Strategy

### Unit Tests (Vitest)

- **Coverage**: `lib/` functions (payload builders, validators, contrast checks)
- **Location**: `lib/**/*.test.ts`
- **Example**: `lib/qr/payloads/url.test.ts`

### Component Tests (Vitest + Testing Library)

- **Coverage**: interactive components (Generator, LanguageSwitcher)
- **Location**: `components/**/*.test.tsx`
- **Example**: `components/landing/Hero.test.tsx`

### E2E Tests (Playwright)

- **Coverage**: main flows (create QR, download, redirect)
- **Location**: `tests/e2e/`
- **Example**: `tests/e2e/generator.spec.ts` (planned)

---

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

**Environment variables**:
- `DATABASE_URL` — Neon Postgres connection string
- `NEXT_PUBLIC_SITE_URL` — site URL (for metadata)

**Build command**: `pnpm build`
**Output directory**: `.next`

### Self-Hosted

```bash
pnpm build
pnpm start
```

**Requirements**:
- Node.js 20+
- Postgres 15+ (or Neon)
- Reverse proxy (nginx, Caddy)

---

## Future Architecture Changes

### Phase 3: Auth

```
Add Auth.js or Clerk
  ↓
Protect /manage routes
  ↓
Link qrCodes to user accounts
  ↓
"Sign in to manage your QR codes"
```

### Phase 4: Analytics Dashboard

```
Add /dashboard route
  ↓
Fetch scans for user's QR codes
  ↓
Chart.js or Recharts for visualization
  ↓
Export CSV
```

### Phase 5: API

```
Add /api/v1 routes
  ↓
API key authentication
  ↓
Rate limiting per API key
  ↓
Documentation (Swagger/OpenAPI)
```

---

**Next**: [04-design-system.md](./04-design-system.md) — design tokens, colors, fonts, spacing
