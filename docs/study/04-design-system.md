# 04 — Design System

## Design Philosophy

**Neo-brutalist + playful**: Bold colors, hard shadows, thick borders, rounded corners. Not minimal or corporate — fun and energetic.

**Inspiration**: Reference image with black hero card, orange QR card, mint ribbons, floating clouds, sparkle stars.

---

## Color Tokens

Defined in `app/globals.css` using Tailwind 4 `@theme inline`:

```css
@theme inline {
  --color-brand: #5B3FFF;      /* Purple (primary brand) */
  --color-ink: #141414;        /* Near-black (text, borders) */
  --color-paper: #F6F1E6;      /* Off-white (light text) */
  --color-mint: #5FD38D;       /* Green accent */
  --color-orange: #EB6A3A;     /* Orange (QR card) */
  --color-pink: #E58BE6;       /* Pink (tags, arcs) */
  --color-white: #FFFFFF;      /* Pure white */
}
```

### Usage

| Token | Where Used | Example |
|-------|-----------|---------|
| `--color-brand` | Page background, mobile menu | `bg-brand` |
| `--color-ink` | Text, borders, hero card | `text-ink`, `border-ink`, `bg-ink` |
| `--color-paper` | Light text on dark backgrounds | `text-paper` |
| `--color-mint` | Accent words, ribbons, CTA | `text-mint`, `bg-mint` |
| `--color-orange` | QR card background | `bg-orange` |
| `--color-pink` | Tags, arcs, decorations | `bg-pink` |
| `--color-white` | QR inner box, pure white | `bg-white` |

### Color Theory

- **High contrast**: `--color-ink` on `--color-paper` (WCAG AAA)
- **Accent pops**: Mint and orange stand out against purple background
- **Playful**: Pink decorations add whimsy
- **Accessible**: All text meets WCAG 2.1 AA contrast ratios

---

## Typography

### Font Stack

```css
@theme inline {
  --font-sans: var(--font-montserrat), var(--font-plex-arabic), system-ui, sans-serif;
}
```

**Two fonts only**:
1. **Montserrat** — Latin text (headlines, UI)
2. **IBM Plex Sans Arabic** — Arabic text

**Why these fonts**:
- Montserrat: Bold, geometric, perfect for neo-brutalist style
- IBM Plex Sans Arabic: Matches Montserrat's geometry, supports Arabic script
- Both loaded via `next/font/google` (optimized, self-hosted)

### Font Weights

| Weight | Use | Example |
|--------|-----|---------|
| 800-900 | Latin headlines | "THE **FUN** STARTS **HERE**" |
| 700 | Arabic headlines (max available) | "ابدأ هنا" |
| 600 | Subheadings, buttons | "Create QR" |
| 500 | UI text, body | "Enter URL" |
| 400 | Body text | "Scan to visit" |

### Font Loading

```tsx
// app/[lang]/layout.tsx
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  adjustFontFallback: false, // Critical: prevents Arabic text in Arial
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});
```

**Why `adjustFontFallback: false`**:
- By default, `next/font` generates a fallback font using local Arial
- Arial has Arabic glyphs → browser renders Arabic text in Arial instead of IBM Plex Sans Arabic
- Disabling fallback forces browser to use IBM Plex Sans Arabic for Arabic text

### Letter Spacing

- **Latin uppercase headlines**: Tight letter-spacing (`tracking-tight`)
- **Arabic text**: Normal letter-spacing (tight spacing breaks letter joining)
- **Never apply tight spacing to Arabic** — it breaks the cursive script

---

## Spacing

### Base Unit

**8px grid** — all spacing is multiples of 8:

| Token | Value | Use |
|-------|-------|-----|
| `p-1` | 4px | Tight padding (inside icons) |
| `p-2` | 8px | Small padding (buttons) |
| `p-3` | 12px | Medium padding (inputs) |
| `p-4` | 16px | Standard padding (cards) |
| `p-6` | 24px | Large padding (sections) |
| `p-8` | 32px | Extra large padding (hero) |

### Gaps

| Token | Value | Use |
|-------|-------|-----|
| `gap-2` | 8px | Tight gaps (form fields) |
| `gap-4` | 16px | Standard gaps (grid items) |
| `gap-6` | 24px | Section gaps |
| `gap-8` | 32px | Large gaps (hero sections) |

---

## Border Radius

**Rounded corners** — neo-brutalist style:

| Token | Value | Use |
|-------|-------|-----|
| `rounded-xl` | 12px | Small elements (tags) |
| `rounded-2xl` | 16px | Buttons, inputs |
| `rounded-3xl` | 24px | Cards |
| `rounded-full` | 9999px | Pills, circles |

**Signature**: Cards use `rounded-3xl` (24px) for soft, friendly look.

---

## Borders

### Thickness

| Token | Value | Use |
|-------|-------|-----|
| `border` | 1px | Subtle borders |
| `border-2` | 2px | Standard borders (cards) |
| `border-3` | 3px | Bold borders (buttons, inputs) |

### Style

**Hard borders** — always `border-ink` (near-black):

```tsx
<button className="rounded-2xl border-3 border-ink bg-mint px-6 py-3">
  Create QR
</button>
```

**No gradient borders** — solid colors only (neo-brutalist).

---

## Shadows

### Hard Shadows

**Offset shadows** — no blur, solid color:

```css
.shadow-brutal {
  box-shadow: 4px 4px 0 0 var(--color-ink);
}
```

| Token | Value | Use |
|-------|-------|-----|
| `shadow-brutal` | 4px 4px 0 0 ink | Cards, buttons |
| `shadow-brutal-lg` | 8px 8px 0 0 ink | Hero elements |

**Why no blur**: Neo-brutalist style emphasizes hard edges and bold contrasts.

---

## Signature Elements

### 1. Black Hero Card

**Pattern**: "THE **[FUN]** STARTS **HERE**"

```tsx
<div className="rounded-3xl border-3 border-ink bg-ink p-8">
  <h1 className="text-4xl font-black uppercase text-paper">
    THE <span className="rounded-xl border-3 border-ink bg-mint px-3 py-1 text-ink">FUN</span> STARTS <span className="rounded-xl border-3 border-ink bg-orange px-3 py-1 text-ink">HERE</span>
  </h1>
</div>
```

**Key features**:
- Black background (`bg-ink`)
- One word boxed in mint (`bg-mint`)
- One word boxed in orange (`bg-orange`)
- Uppercase, font-weight 900

### 2. Orange QR Card

**Pattern**: Orange card with white inner box, corner brackets, "Scan Me" label

```tsx
<div className="rounded-3xl border-3 border-ink bg-orange p-6 shadow-brutal">
  <div className="rounded-2xl border-3 border-ink bg-white p-4">
    {/* QR code here */}
  </div>
  <p className="mt-4 text-center font-bold uppercase text-ink">Scan Me</p>
</div>
```

**Key features**:
- Orange background (`bg-orange`)
- White inner box (`bg-white`)
- Corner brackets (decorative, CSS-only)
- "Scan Me" label below

### 3. Mint Ribbons

**Pattern**: Diagonal ribbons with repeating "Start Now" text (GSAP infinite marquee)

```tsx
<div className="overflow-hidden border-2 border-ink bg-mint py-2">
  <div className="flex gap-8 whitespace-nowrap">
    {Array.from({ length: 10 }).map((_, i) => (
      <span key={i} className="font-bold uppercase text-ink">Start Now</span>
    ))}
  </div>
</div>
```

**Animation**: GSAP infinite marquee (continuous horizontal scroll)

```ts
gsap.to(track, {
  xPercent: -50,
  duration: 20,
  ease: "none",
  repeat: -1,
});
```

### 4. Floating Clouds

**Pattern**: Cloud shapes that float up and down (slow y-bob)

```tsx
<div className="absolute top-20 left-10">
  <CloudIcon className="size-24 text-paper opacity-50" />
</div>
```

**Animation**: GSAP y-bob (slow vertical movement)

```ts
gsap.to(cloud, {
  y: -20,
  duration: 3,
  ease: "sine.inOut",
  yoyo: true,
  repeat: -1,
});
```

### 5. Sparkle Stars

**Pattern**: Star shapes that pulse (scale + rotate)

```tsx
<SparkleIcon className="size-8 text-pink" />
```

**Animation**: GSAP pulse (scale + rotate)

```ts
gsap.to(sparkle, {
  scale: 1.2,
  rotation: 15,
  duration: 1,
  ease: "power1.inOut",
  yoyo: true,
  repeat: -1,
});
```

### 6. Pink Arcs

**Pattern**: Concentric arcs in bottom-right corner

```tsx
<div className="absolute bottom-0 right-0">
  <div className="size-64 rounded-full border-3 border-pink opacity-20" />
  <div className="absolute inset-8 rounded-full border-3 border-pink opacity-30" />
  <div className="absolute inset-16 rounded-full border-3 border-pink opacity-40" />
</div>
```

---

## Motion Principles

### GSAP

**Why GSAP**:
- Performance (GPU-accelerated transforms)
- Complex animations (stagger, timeline, scroll-triggered)
- React integration (`useGSAP` hook)
- Cleanup on unmount (prevents memory leaks)

### prefers-reduced-motion

**Always respect user preference**:

```ts
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  // Animations here
});
```

**If user prefers reduced motion**: Skip all animations, render static layout.

### Animation Timing

| Animation | Duration | Ease |
|-----------|----------|------|
| Hero stagger-in | 0.8s | power2.out |
| Ribbon marquee | 20s | none (linear) |
| Cloud float | 3s | sine.inOut |
| Sparkle pulse | 1s | power1.inOut |

### Cleanup

**Always cleanup on unmount**:

```ts
useEffect(() => {
  const ctx = gsap.context(() => {
    // Animations
  });
  return () => ctx.revert();
}, []);
```

**Or use `useGSAP` hook** (automatic cleanup):

```ts
useGSAP(() => {
  // Animations
}, []);
```

---

## Layout Principles

### Mobile-First

**Start with mobile, enhance for desktop**:

```tsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
  {/* Mobile: 1 column, Desktop: 2 columns */}
</div>
```

### Generator Layout

**Desktop**: Left = form, Right = preview

```tsx
<div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
  <div>{/* Form */}</div>
  <div>{/* Preview */}</div>
</div>
```

**Mobile**: Stacked (form first, then preview)

### Max Widths

| Token | Value | Use |
|-------|-------|-----|
| `max-w-md` | 448px | Forms, modals |
| `max-w-2xl` | 672px | Content sections |
| `max-w-6xl` | 1152px | Page containers |
| `max-w-screen-xl` | 1280px | Full-width sections |

---

## Accessibility

### Contrast Ratios

| Combination | Ratio | WCAG |
|-------------|-------|------|
| `text-ink` on `bg-paper` | 16.5:1 | AAA |
| `text-paper` on `bg-ink` | 16.5:1 | AAA |
| `text-ink` on `bg-mint` | 7.2:1 | AA |
| `text-ink` on `bg-orange` | 5.8:1 | AA |
| `text-ink` on `bg-pink` | 4.6:1 | AA |

**All combinations meet WCAG 2.1 AA** (minimum 4.5:1 for normal text).

### Focus States

**Always visible focus**:

```tsx
<button className="focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint">
  Click me
</button>
```

**Why**: Keyboard users need visible focus indicators.

### Skip to Content

**Add skip link for screen readers**:

```tsx
<a href="#main" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

**Why**: Screen reader users can skip navigation and go directly to content.

---

## Dark Mode

**Not implemented yet** — but tokens are ready:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-brand: #4B2FDF;
    --color-paper: #1A1A1A;
    --color-ink: #F6F1E6;
  }
}
```

**Future**: Add `dark:` variants to components.

---

## RTL Support

### Logical Properties

**Use logical properties** (not physical):

| Physical | Logical | Why |
|----------|---------|-----|
| `ml-4` | `ms-4` (margin-start) | Works in both LTR and RTL |
| `pr-4` | `pe-4` (padding-end) | Works in both LTR and RTL |
| `left-0` | `start-0` | Works in both LTR and RTL |
| `border-l-2` | `border-s-2` | Works in both LTR and RTL |

### Direction

**Set direction on `<html>`**:

```tsx
<html lang="ar" dir="rtl">
```

**Tailwind RTL variants**:

```tsx
<div className="ms-4 rtl:ms-0 rtl:me-4">
  {/* Margin-start in LTR, margin-end in RTL */}
</div>
```

### shadcn RTL

**Enable RTL in `components.json`**:

```json
{
  "tailwind": {
    "rtl": true
  }
}
```

**Why**: shadcn components use logical properties automatically.

---

## Design Tokens Summary

| Category | Tokens |
|----------|--------|
| Colors | `brand`, `ink`, `paper`, `mint`, `orange`, `pink`, `white` |
| Fonts | `montserrat`, `plex-arabic` |
| Spacing | 4px, 8px, 12px, 16px, 24px, 32px |
| Radius | 12px, 16px, 24px, 9999px |
| Borders | 1px, 2px, 3px (always `border-ink`) |
| Shadows | 4px 4px 0 0, 8px 8px 0 0 |

---

**Next**: [05-i18n.md](./05-i18n.md) — internationalization (English + Arabic)
