---
name: ui-neo-brutal
description: Use for any UI work. Applies the neo-brutalist purple design from the reference image.
---
# UI rules
Read `docs/DESIGN_SYSTEM.md` first. Summary:
- Background: electric purple with faint grid. Cards: black rounded-3xl, orange rounded-3xl for the QR card. Accents: mint green, pink tag, white.
- Fonts: only Montserrat (Latin) + IBM Plex Sans Arabic (Arabic), via `next/font`. Arabic max weight 700. No letter-spacing on Arabic.
- Headlines: huge, heavy (Montserrat 800/900), uppercase; mix white + one green word; one word may sit in an outlined box.
- Stickers: rotated pink pill labels, sparkles, clouds, concentric arcs, diagonal green marquee ribbons ("Start Now").
- Use shadcn primitives restyled via tokens (thick borders, hard offset shadows) — don't fork components.
- GSAP: only inside client components, create in `useGSAP`/`useEffect` with cleanup (`gsap.context().revert()`), respect `prefers-reduced-motion`. Animate transform/opacity only.
- Icons: lucide-react, import individually. RTL-safe layout (site may serve Arabic): use logical properties (`ms-`, `ps-`, `text-start`).
- Accessibility: contrast, focus rings, labels on every input, alt text for QR (`aria-label` with encoded content summary).
