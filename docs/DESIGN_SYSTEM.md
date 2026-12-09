# Design system (from reference image)

## Tokens (approximate — sample exact values from the image)
| Token | Value | Use |
|---|---|---|
| --bg | #5B3FFF | page background (+ 1px grid lines at ~8% white, 48px) |
| --ink | #141414 | headline card, text |
| --paper | #F6F1E6 | white-ish text |
| --mint | #5FD38D | accent word, ribbons |
| --orange | #EB6A3A | QR card |
| --pink | #E58BE6 | tags/stickers, arcs |
| --white | #FFFFFF | QR inner box |

## Typography
Fixed fonts (do not add others):
- **Montserrat** — Latin text and headlines. Variable font; use 800/900 for the big uppercase headlines, 500/600 for UI text.
- **IBM Plex Sans Arabic** — Arabic text. Available weights: 100–700 only (no 800/900), so Arabic headlines use 700.

Load both with `next/font/google` in `app/layout.tsx`:

```tsx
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

// <html lang="en" className={`${montserrat.variable} ${plexArabic.variable}`}>
```

Expose them as one stack in `app/globals.css` (Tailwind v4 shown; on v3 set `fontFamily.sans` in the config):

```css
@theme inline {
  --font-sans: var(--font-montserrat), var(--font-plex-arabic), system-ui, sans-serif;
}
```

Montserrat has no Arabic glyphs, so the browser falls back to IBM Plex Sans Arabic per character. Mixed Arabic/English text works without extra code. Keep `adjustFontFallback: false` on Montserrat: the default generated "Montserrat Fallback" face is local Arial, which has Arabic glyphs and would render all Arabic text in Arial instead of Plex. Tight letter-spacing only on Latin uppercase headlines; never on Arabic (it breaks letter joining).

## Shapes
Radius 24–32px on cards. 2–3px dark borders and hard offset shadows on inputs/buttons. Pink pill tag rotated -5°.

## Signature elements
1. Black hero card: "THE **[FUN]** STARTS **HERE**" pattern (one word boxed, one word mint).
2. Orange QR card with white inner box, corner brackets, "Scan Me" label.
3. Diagonal mint ribbons with repeating "Start Now" text (GSAP infinite marquee).
4. Floating clouds (slow y-bob), sparkle stars (scale/rotate pulse), concentric pink arcs bottom-right.

## Motion
GSAP: hero stagger-in (<=0.8s), ribbon marquee, cloud float. Honor `prefers-reduced-motion`. Cleanup on unmount.

## Layout
Mobile-first. Generator: left = type tabs + form + style panel, right = orange QR card preview + download buttons.
