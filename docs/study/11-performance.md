# 11 — Performance Optimization

## Overview

QR Studio is optimized for fast loading and smooth interactions.

**Key areas**:
- Bundle size reduction
- Code splitting
- Image optimization
- Font optimization
- Caching strategies
- Runtime performance

---

## Bundle Size

### Analysis

```bash
# Analyze bundle
pnpm build -- --analyze
```

**Current bundle**:
- Next.js: ~200KB (gzipped)
- React + React DOM: ~40KB
- GSAP: ~15KB
- qr-code-styling: ~50KB
- Zod: ~10KB
- **Total**: ~330KB (gzipped)

### Optimization Techniques

#### 1. Tree Shaking

**Automatic** — unused code is removed at build time.

**Example**:
```ts
// Only import what you need
import { QrCode, Menu } from "lucide-react";
// Not: import * as Icons from "lucide-react";
```

#### 2. Dynamic Imports

**Load components on demand**:

```tsx
// components/generator/Generator.tsx
import dynamic from "next/dynamic";

const QrPreview = dynamic(() => import("./QrPreview"), {
  loading: () => <p>Loading...</p>,
});
```

**Why**: Reduces initial bundle size (QrPreview only loaded when needed).

#### 3. Remove Unused Dependencies

```bash
# Check for unused dependencies
pnpm dlx depcheck
```

**Action**: Remove unused packages from `package.json`.

---

## Code Splitting

### Automatic (Next.js)

Next.js automatically splits code by route:

```
/app/en/page.tsx → /en chunk
/app/ar/page.tsx → /ar chunk
/app/api/qr/route.ts → /api/qr chunk
```

**Effect**: User only downloads code for current page.

### Manual

```tsx
// Load heavy component only when needed
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("./HeavyChart"), {
  ssr: false, // Disable SSR for client-only components
});
```

---

## Image Optimization

### next/image

```tsx
import Image from "next/image";

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={200}
  priority // Preload above-the-fold images
/>
```

**Features**:
- **Automatic optimization**: WebP, AVIF
- **Lazy loading**: Images below fold loaded on scroll
- **Responsive**: Multiple sizes for different screens
- **Blur placeholder**: Show blur while loading

### SVG Icons

**Use SVG for icons** (smaller than PNG):

```tsx
import { QrCode } from "lucide-react";

<QrCode className="size-6" />
```

**Why**: SVG is vector (scalable), smaller file size.

---

## Font Optimization

### next/font

```tsx
// app/[lang]/layout.tsx
import { Montserrat, IBM_Plex_Sans_Arabic } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  adjustFontFallback: false,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});
```

**Features**:
- **Self-hosted**: No external requests
- **Subset**: Only load characters you need
- **`display: "swap"`**: Show fallback font while loading
- **`adjustFontFallback: false`**: Prevent Arabic text in Arial

### Font Size

| Font | Size (gzipped) |
|------|---------------|
| Montserrat (latin) | ~15KB |
| IBM Plex Sans Arabic | ~20KB |
| **Total** | **~35KB** |

**Optimization**: Only load weights you need (400, 500, 600, 700).

---

## Caching

### Static Assets

**Automatic** — Next.js caches static assets (images, fonts, JS/CSS) with long-term caching.

### API Routes

```ts
// app/api/qr/route.ts
export const revalidate = 0; // Disable caching for dynamic content
```

**Why**: QR codes are dynamic (user-generated), don't cache.

### Pages

```tsx
// app/[lang]/page.tsx
export const revalidate = 3600; // Revalidate every hour
```

**Why**: Home page is mostly static, revalidate periodically.

### Browser Caching

```ts
// next.config.ts
async headers() {
  return [
    {
      source: "/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable", // 1 year
        },
      ],
    },
  ];
}
```

**Why**: Static assets don't change (hashed filenames).

---

## Runtime Performance

### React Optimizations

#### 1. useMemo

```tsx
const qrData = useMemo(() => {
  return buildPayload(type, data, "M");
}, [type, data]);
```

**Why**: Avoid rebuilding payload on every render.

#### 2. useCallback

```tsx
const updateField = useCallback((field: string, value: string) => {
  setData((prev) => ({ ...prev, [field]: value }));
}, []);
```

**Why**: Prevent re-creating function on every render.

#### 3. React.memo

```tsx
const QrPreview = React.memo(function QrPreview({ data }: { data: string }) {
  return <div>{/* QR code */}</div>;
});
```

**Why**: Prevent re-rendering if props haven't changed.

### GSAP Optimizations

#### 1. Cleanup

```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    // Animations
  });
  return () => ctx.revert(); // Cleanup on unmount
}, []);
```

**Why**: Prevent memory leaks.

#### 2. prefers-reduced-motion

```tsx
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  // Animations only if user doesn't prefer reduced motion
});
```

**Why**: Respect user preferences, save CPU.

#### 3. GPU Acceleration

```tsx
gsap.to(element, {
  x: 100,
  y: 100,
  force3D: true, // Force GPU acceleration
});
```

**Why**: Smoother animations (GPU vs CPU).

---

## Database Performance

### Indexes

```sql
CREATE INDEX idx_qr_codes_slug ON qr_codes(slug);
CREATE INDEX idx_scans_qr_id ON scans(qr_id);
CREATE INDEX idx_scans_scanned_at ON scans(scanned_at);
```

**Why**: Speeds up lookups by slug, qr_id, scanned_at.

### Connection Pooling

Neon handles connection pooling automatically. No need for external pool.

### Query Optimization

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

---

## Core Web Vitals

### LCP (Largest Contentful Paint)

**Target**: < 2.5s

**Optimization**:
- Preload hero image
- Use `priority` prop on `next/image`
- Optimize font loading

### FID (First Input Delay)

**Target**: < 100ms

**Optimization**:
- Reduce JavaScript bundle size
- Defer non-critical scripts
- Use `async` for third-party scripts

### CLS (Cumulative Layout Shift)

**Target**: < 0.1

**Optimization**:
- Set image dimensions (width, height)
- Set font-display: swap
- Reserve space for dynamic content

---

## Monitoring

### Lighthouse

```bash
# Run Lighthouse
pnpm dlx lighthouse https://qrstudio.com --view
```

**Metrics**:
- Performance score
- Accessibility score
- Best practices score
- SEO score

### Web Vitals

```tsx
// app/layout.tsx
import { reportWebVitals } from "./web-vitals";

export function reportWebVitals(metric: Metric) {
  // Send to analytics
  console.log(metric);
}
```

**Why**: Track real-user performance.

---

## Performance Budget

| Metric | Budget | Current |
|--------|--------|---------|
| First Contentful Paint | < 1.5s | ~1.2s |
| Largest Contentful Paint | < 2.5s | ~2.0s |
| Total Blocking Time | < 200ms | ~150ms |
| Cumulative Layout Shift | < 0.1 | ~0.05 |
| Bundle size (gzipped) | < 500KB | ~330KB |

**Action**: Monitor regularly, optimize when budget exceeded.

---

## Checklist

### Build Time

- [x] Tree shaking enabled
- [x] Code splitting by route
- [x] Remove unused dependencies
- [x] Optimize images (WebP, AVIF)
- [x] Font subsetting

### Runtime

- [x] useMemo for expensive calculations
- [x] useCallback for event handlers
- [x] React.memo for pure components
- [x] GSAP cleanup on unmount
- [x] prefers-reduced-motion support

### Caching

- [x] Static asset caching (1 year)
- [x] API route caching (revalidate: 0)
- [x] Page caching (revalidate: 3600)
- [x] Browser caching (Cache-Control)

### Database

- [x] Indexes on frequently queried columns
- [x] Connection pooling (Neon)
- [x] Query optimization (joins, not N+1)

### Monitoring

- [x] Lighthouse audits
- [x] Web Vitals tracking
- [x] Performance budget

---

## Resources

- [Next.js Performance](https://nextjs.org/docs/app/building-your-application/optimizing)
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)
- [GSAP Performance](https://gsap.com/resources/performance/)

---

**Next**: [12-deployment.md](./12-deployment.md) — deployment to Vercel
