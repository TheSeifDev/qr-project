# 02 — Tech Stack

كل dependency في `package.json` — إيه هو، ليه اخترناه، البدائل، والـ trade-offs.

## Runtime Dependencies

### next (16.5.1)

**What**: React framework للـ server-side rendering, routing, وbuild optimization.

**Why chosen**:
- App Router مع Server Components (default) — أقل client JS
- File-based routing (`app/[lang]/page.tsx`)
- Built-in optimization (images, fonts, scripts)
- Partial Prerendering (PPR) — static shell + dynamic content
- Turbopack — faster dev server وbuild

**Alternatives**:
- **Vite + React Router**: أخف لكن محتاج setup أكتر (SSR, routing, bundling)
- **Remix**: مشابه لـ Next.js لكن community أصغر
- **Astro**: ممتاز للـ content sites لكن أقل flexibility للـ dynamic apps

**Trade-off**: Next.js أكبر bundle size (~200KB gzipped) لكن الـ developer experience والـ features تستحق.

**Where used**:
- `app/[lang]/layout.tsx` — root layout مع fonts وmetadata
- `app/[lang]/page.tsx` — home page
- `app/api/qr/route.ts` — API route handler
- `app/r/[slug]/route.ts` — redirect handler
- `next.config.ts` — security headers, Turbopack config

---

### react (19.3.1) + react-dom (19.3.1)

**What**: UI library للـ component-based architecture.

**Why chosen**:
- Default مع Next.js
- Server Components support (React 18+)
- Huge ecosystem (shadcn, lucide-react, GSAP React bindings)
- TypeScript support ممتاز

**Alternatives**:
- **Vue**: مشابه لكن Next.js مصمم لـ React
- **Svelte**: أخف لكن ecosystem أصغر
- **Solid**: performance ممتاز لكن community صغير

**Trade-off**: React أكبر من alternatives (40KB gzipped) لكن الـ ecosystem والـ hiring pool يستحق.

**Where used**: كل `components/**/*.tsx` files.

---

### typescript (^5)

**What**: Typed superset of JavaScript.

**Why chosen**:
- Catch errors at compile time (not runtime)
- Better IDE support (autocomplete, refactoring)
- Self-documenting code (types = documentation)
- Required لـ Next.js strict mode

**Alternatives**:
- **JavaScript**: أسرع في البداية لكن errors تظهر في production
- **Flow**: مشابه لكن Facebook stopped maintaining it

**Trade-off**: TypeScript أبطأ في الكتابة (need to define types) لكن بيوفر وقت debugging.

**Where used**: كل `.ts` و`.tsx` files. Config في `tsconfig.json`:
```json
{
  "strict": true,
  "noEmit": true,
  "moduleResolution": "bundler"
}
```

---

### tailwindcss (4.3.3)

**What**: Utility-first CSS framework.

**Why chosen**:
- No context switching (CSS in JSX)
- Small bundle (only used classes)
- Design tokens via CSS variables (`--color-brand`, `--font-sans`)
- RTL support (`rtl:`, `ltr:` variants)
- Dark mode support (not used yet but available)

**Alternatives**:
- **CSS Modules**: scoped CSS لكن boilerplate أكتر
- **Styled Components**: CSS-in-JS لكن runtime overhead
- **Vanilla CSS**: control كامل لكن no utilities

**Trade-off**: Tailwind classes ممكن تبقى طويلة (`className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"`) لكن الـ consistency والـ speed يستحق.

**Where used**:
- `app/globals.css` — `@theme inline` tokens
- كل `components/**/*.tsx` files

**Version note**: Tailwind 4 changed syntax:
- `@theme inline` instead of `tailwind.config.js`
- Native `rtl:` variant (no plugin needed)
- Logical properties (`inset-s-*`, `border-s-*`)

---

### @gsap/react (2.1.2) + gsap (3.15.1)

**What**: Animation library مع React bindings.

**Why chosen**:
- Performance (GPU-accelerated transforms)
- Complex animations (stagger, scroll-triggered, timeline)
- React integration (`useGSAP` hook مع automatic cleanup)
- `prefers-reduced-motion` support

**Alternatives**:
- **Framer Motion**: أسهل لكن أكبر bundle (30KB vs 15KB)
- **CSS animations**: أخف لكن أقل control
- **Motion One**: أخف لكن features أقل

**Trade-off**: GSAP learning curve أعلى لكن الـ control والـ performance يستحق للـ complex animations.

**Where used**:
- `components/landing/HeroMotion.tsx` — hero stagger-in, marquee, clouds, sparkles
- Uses `gsap.context()` for cleanup
- Uses `gsap.matchMedia()` for `prefers-reduced-motion`

---

### lucide-react (1.89.0)

**What**: Icon library (fork of Feather Icons).

**Why chosen**:
- Tree-shakeable (import individual icons)
- Consistent style (24x24, 2px stroke)
- TypeScript types included
- 1000+ icons

**Alternatives**:
- **Heroicons**: مشابه (same creators as Tailwind)
- **Font Awesome**: أكبر library لكن proprietary
- **Custom SVGs**: control كامل لكن time-consuming

**Trade-off**: Lucide icons بسيطة (line icons) — لو عايز filled icons أو custom style، محتاج alternative.

**Where used**:
- `components/landing/SiteHeader.tsx` — `<QrCode />`
- `components/landing/Hero.tsx` — `<ArrowDown />`
- `components/layout/nav/MobileNav.tsx` — `<Menu />`, `<X />`
- `components/layout/nav/LanguageSwitch.tsx` — `<Languages />`

---

### zod (^4.6.7)

**What**: TypeScript-first schema validation.

**Why chosen**:
- Type inference (schema → TypeScript types)
- Composable (`.refine()`, `.transform()`, `.optional()`)
- Error messages (customizable per field)
- Server + client validation (same schema)

**Alternatives**:
- **Yup**: مشابه لكن JavaScript-first
- **Joi**: أكبر لكن server-only
- **io-ts**: functional approach لكن learning curve أعلى

**Trade-off**: Zod 4 changed API (e.g., `z.record()` now requires key + value types). Breaking changes ممكن تأثر upgrades.

**Where used**:
- `lib/qr/payloads/index.ts` — كل QR type schemas
- `lib/qr/url.ts` — URL validation
- `app/api/qr/route.ts` — API input validation

**Example**:
```ts
const urlSchema = z.object({
  url: z.string().url("url.invalid"),
});
```

---

### qr-code-styling (1.9.2)

**What**: QR code rendering library (canvas + SVG).

**Why chosen**:
- Client-side rendering (no server cost)
- Customization (dots, corners, colors, logo)
- Export formats (PNG, SVG, WebP)
- UTF-8 support (Arabic, emoji)

**Alternatives**:
- **qrcode.react**: React component لكن customization أقل
- **node-qrcode**: Server-side فقط
- **Custom implementation**: control كامل لكن complex (Reed-Solomon encoding)

**Trade-off**: qr-code-styling بيستخدم `eval()` internally (محتاج `'unsafe-eval'` في CSP). كمان الـ bundle size ~50KB gzipped.

**Where used**:
- `components/generator/useQrCodeStyling.ts` — hook للـ QR instance
- `components/generator/Generator.tsx` — preview + download

**Version note**: 1.9.2 uses `qrcode-generator` internally (1.5.2).

---

### @neondatabase/serverless (1.2.2)

**What**: PostgreSQL driver للـ serverless environments (HTTP-based, not TCP).

**Why chosen**:
- Neon Postgres integration (branching, serverless)
- HTTP protocol (works in edge functions)
- Connection pooling built-in
- TypeScript types included

**Alternatives**:
- **pg**: TCP-based (لا يعمل في serverless بدون proxy)
- **Prisma**: ORM مع driver مدمج لكن أكبر
- **Drizzle (direct)**: بيحتاج driver خارجي

**Trade-off**: HTTP protocol أبطأ من TCP (~50ms vs ~5ms) لكن الـ serverless compatibility يستحق.

**Where used**:
- `lib/db/index.ts` — database client initialization

---

### drizzle-orm (0.45.4) + drizzle-kit (0.31.11)

**What**: TypeScript ORM مع migrations.

**Why chosen**:
- Type-safe queries (schema → types)
- SQL-like syntax (not abstracted)
- Migrations via drizzle-kit
- Lightweight (~7KB gzipped)
- Neon support

**Alternatives**:
- **Prisma**: أسهل لكن أكبر (200KB+) وmagic أكتر
- **TypeORM**: enterprise features لكن complex
- **Knex**: query builder فقط (no schema)

**Trade-off**: Drizzle أقل abstraction من Prisma (تكتب SQL-like queries) لكن الـ control والـ performance يستحق.

**Where used**:
- `lib/db/schema.ts` — table definitions
- `lib/db/index.ts` — client initialization
- `app/api/qr/route.ts` — insert queries
- `app/r/[slug]/route.ts` — select + insert queries

**Version note**: 0.45.4 uses new `insert()` API:
```ts
await db.insert(qrCodes).values({ id, slug, ... });
```

---

### nanoid (6.0.2)

**What**: URL-safe unique ID generator.

**Why chosen**:
- Small (130 bytes)
- Fast (uses `crypto.getRandomValues`)
- URL-safe (no `+`, `/`, `=`)
- Configurable length

**Alternatives**:
- **uuid**: أكبر (2KB), URL-unsafe characters
- **custom-random**: control كامل لكن need to handle collisions

**Trade-off**: nanoid 6 changed to ESM-only (لا يعمل في CommonJS بدون dynamic import).

**Where used**:
- `app/api/qr/route.ts` — slug generation (10 chars), manage token (32 chars), IDs

**Collision math**: 10-char nanoid (64^10 = 1.18 × 10^18 combinations). مع 1M QR codes، collision probability ~0.0000000001%.

---

### server-only (0.0.1)

**What**: Build-time check to prevent server code from running in client.

**Why chosen**:
- Catches mistakes early (import `server-only` في client component → build error)
- Zero runtime (empty module)
- Documents intent

**Alternatives**:
- **Manual discipline**: ممكن تنسى
- **eslint-plugin**: مشابه لكن runtime check أفضل

**Where used**:
- `lib/db/index.ts` — prevents DB client from being imported in client components

---

### shadcn (4.24.1)

**What**: CLI tool لإضافة shadcn/ui components.

**Why chosen**:
- Copy-paste components (no runtime dependency)
- Customizable (edit the code directly)
- Tailwind-based
- RTL support (`"rtl": true` في `components.json`)

**Alternatives**:
- **Radix UI**: shadcn uses Radix internally لكن manual setup
- **MUI**: أكبر، Material Design
- **Chakra**: مشابه لكن styled-components based

**Trade-off**: shadcn components مش "installed" كـ dependency — الكود بيتنسخ في `components/ui/`. ده يعني updates يدوية.

**Where used**:
- `components/ui/button.tsx`
- `components/ui/card.tsx`
- `components/ui/sheet.tsx`
- `components/ui/dropdown-menu.tsx`

---

### class-variance-authority (0.7.1)

**What**: Utility for variant-based class composition.

**Why chosen**:
- Used by shadcn components internally
- Type-safe variants
- Small (~1KB)

**Where used**:
- `components/ui/button.tsx` — button variants (default, destructive, outline, etc.)

---

### cn (0.5.2)

**What**: Utility for conditional class names (uses `clsx` + `tailwind-merge`).

**Why chosen**:
- Used by shadcn components
- Merges Tailwind classes correctly (`px-2 px-4` → `px-4`)
- Small (~1KB)

**Where used**:
- `lib/utils.ts` — re-exports `cn`
- كل shadcn components

---

### tw-animate-css (1.4.0)

**What**: CSS animations library (Tailwind plugin).

**Why chosen**:
- Used by shadcn components (dropdown, sheet animations)
- Pre-built animations (fade-in, slide-in, etc.)

**Where used**:
- `app/globals.css` — `@import "tw-animate-css"`

---

## Dev Dependencies

### vitest (5.1.2)

**What**: Vite-based test runner.

**Why chosen**:
- Fast (Vite bundler)
- Compatible مع Next.js (via `@vitejs/plugin-react`)
- Jest-like API (easy migration)
- Watch mode

**Alternatives**:
- **Jest**: أشهر لكن أبطأ
- **Playwright**: للـ e2e فقط (مش unit tests)

**Where used**:
- `vitest.config.mts` — config
- `lib/**/*.test.ts` — unit tests
- `components/**/*.test.tsx` — component tests

---

### @playwright/test (1.65.2)

**What**: End-to-end testing framework.

**Why chosen**:
- Multi-browser (Chromium, Firefox, Safari)
- Auto-waiting (no flaky tests)
- Trace viewer (debugging)
- Mobile emulation

**Alternatives**:
- **Cypress**: أشهر لكن Chromium-only
- **Puppeteer**: Chromium-only

**Where used**:
- `tests/e2e/` — planned (not yet implemented)

---

### @testing-library/react (16.3.3) + @testing-library/dom (10.4.2) + @testing-library/user-event (14.6.14)

**What**: Component testing utilities.

**Why chosen**:
- Best practices (test behavior, not implementation)
- Accessibility-aware queries (`getByRole`, `getByLabelText`)
- User event simulation (realistic interactions)

**Where used**:
- `components/landing/Hero.test.tsx`
- `components/landing/LanguageSwitcher.test.tsx`

---

### jsdom (31.0.1)

**What**: Browser environment simulation for Node.js.

**Why chosen**:
- Required لـ component tests (DOM APIs)
- Lightweight compared to real browser

**Where used**:
- `vitest.config.mts` — `environment: "jsdom"` للـ component tests

---

### eslint (10) + eslint-config-next (16.5.1)

**What**: Linting + Next.js-specific rules.

**Why chosen**:
- Catches common mistakes (unused imports, missing dependencies)
- Next.js rules (App Router, Image optimization)
- Auto-fixable

**Where used**:
- `npm run lint` — runs ESLint

---

### @tailwindcss/turbopack (4.3.3)

**What**: Tailwind plugin لـ Turbopack.

**Why chosen**:
- Required لـ Tailwind 4 مع Turbopack
- Fast HMR

**Where used**:
- `next.config.ts` — Turbopack rules

---

### @types/node, @types/react, @types/react-dom

**What**: TypeScript type definitions.

**Why chosen**:
- Required لـ TypeScript strict mode
- Autocomplete في IDE

---

### @vitejs/plugin-react (6.3.1)

**What**: Vite plugin لـ React (Fast Refresh).

**Why chosen**:
- Required لـ Vitest مع React components
- Fast HMR في tests

**Where used**:
- `vitest.config.mts` — plugins

---

## Bundle Size Summary

| Package | Size (gzipped) | Purpose |
|---------|---------------|---------|
| next | ~200KB | Framework |
| react + react-dom | ~40KB | UI library |
| gsap | ~15KB | Animations |
| qr-code-styling | ~50KB | QR rendering |
| zod | ~10KB | Validation |
| drizzle-orm | ~7KB | ORM |
| lucide-react | ~5KB (per icon) | Icons |
| tailwindcss | ~0KB (build-time) | Styling |
| **Total (estimated)** | **~330KB** | |

**Note**: Next.js code splitting يعني الـ user مش بيحمل كل ده في أول page load.

---

## Dependency Risks

| Risk | Mitigation |
|------|-----------|
| Next.js breaking changes (16.x → 17.x) | Pin versions, read migration guides |
| Zod 4 API changes | Lock to ^4.6.7, test before upgrading |
| qr-code-styling eval() usage | CSP includes `'unsafe-eval'` |
| shadcn manual updates | Document in README, check for updates quarterly |

---

**Next**: [03-architecture.md](./03-architecture.md) — folder structure and system diagrams
