# QR Studio — Project

## Vision
A fast, free, no-clutter QR generator with a playful neo-brutalist UI, replacing ad-heavy generators.

## Phase 1 — MVP (static QR, no login)
- Types: URL, Text, Email, Phone, SMS, WiFi, vCard
- Customize: foreground/background color, dot style, corner style, logo, size, error correction
- Live preview, download PNG / SVG
- Scannability warnings (contrast, logo size)

## Phase 2 — Dynamic QR (Neon)
- Short link `/r/[slug]` with editable target
- Basic scan analytics (count, date, country, device)
- Simple auth (e.g. Auth.js or Clerk) to manage "My QR codes"

## Phase 3
- Templates/frames ("Scan Me" frames like the reference), bulk generation, API, custom domains.

## Non-goals (for now)
Payments, teams, white-label.
