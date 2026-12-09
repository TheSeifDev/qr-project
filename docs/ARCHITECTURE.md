# Architecture

```
app/
  layout.tsx, globals.css        # tokens, fonts
  page.tsx                       # landing + generator
  r/[slug]/route.ts              # dynamic QR redirect (Phase 2)
  api/qr/route.ts                # create dynamic QR (Phase 2)
components/
  ui/                            # shadcn
  qr/                            # QrPreview, QrForm, StylePanel, DownloadBar
  landing/                       # Hero, Marquee ribbons, Clouds
lib/
  qr/ (payloads/, limits.ts, contrast.ts)
  db/ (index.ts, schema.ts)
  validation/                    # zod schemas
  security/                      # rate-limit, url allowlist
tests/                           # e2e + shared fixtures
docs/
```

## Decisions
- Server Components by default; client only for generator, GSAP, downloads.
- QR rendering client-side (`qr-code-styling`) — no server cost, instant preview.
- Pure logic in `lib/` for testability.
- Neon via serverless driver; one server-only client.
- State: local React state (form) — no global store needed for MVP.
