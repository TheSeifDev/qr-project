---
name: qr-feature
description: Use when adding or changing QR types, customization options, export formats, or dynamic (short-link) QR codes.
---
# QR feature playbook
- Types: URL, Text, Email, Phone, SMS, WiFi, vCard (later: Location, Social links).
- Each type = a pure builder in `lib/qr/payloads/<type>.ts` + zod schema + tests. Output is the exact string encoded in the QR (e.g. `WIFI:T:WPA;S:name;P:pass;;`, `BEGIN:VCARD`). Escape special chars (`; , : \`).
- Rendering: client-side with `qr-code-styling` (dots/corners styles, colors, logo, PNG/SVG/WebP export). Encapsulate in `components/qr/QrPreview.tsx`; dynamic-import it (client only).
- Guard scannability: contrast ratio >= 4:1 between fg/bg and dark-on-light preferred; logo <= 25% of area and forces error correction `H`; warn the user instead of silently producing a broken code.
- Dynamic QR: store `{ slug, target_url, owner?, created_at }` in Neon; QR encodes `${APP_URL}/r/${slug}`; `/r/[slug]` does a 302 and records a scan (no PII beyond coarse country/device).
- Slugs: random (nanoid, 8+ chars), unique index, never sequential.
- Add/Update tests and `docs/PROJECT.md` when the feature set changes.
