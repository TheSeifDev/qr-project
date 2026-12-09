# QR Studio

Free, fast, ad-free QR code generator. Create styled QR codes for URLs, text, WiFi, contacts, and more. Download as PNG, SVG, or WebP.

## Features

- **7 QR types**: URL, text, email, phone, SMS, WiFi, vCard
- **Live preview**: See your QR code update as you type
- **Style customization**: Colors, dot styles, corner styles, size, margin, error correction
- **Logo support**: Upload a logo (PNG, JPG, SVG, WebP up to 1MB)
- **Multi-format export**: PNG, SVG, WebP
- **Bilingual**: English and Arabic with RTL support
- **Dynamic QR codes**: Create trackable QR codes with analytics (coming soon)

## Tech Stack

- **Framework**: Next.js 16.5 (App Router)
- **Styling**: Tailwind CSS 4.3, shadcn/ui
- **Fonts**: Montserrat (Latin), IBM Plex Sans Arabic (Arabic)
- **Animation**: GSAP
- **Database**: Neon Postgres with Drizzle ORM (Phase 3+)
- **QR Generation**: qr-code-styling
- **Validation**: zod

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript type checking
- `npm test` — Run unit and component tests
- `npm run test:e2e` — Run Playwright e2e tests

## Project Structure

```
app/
  [lang]/          # i18n routes (en, ar)
  api/qr/          # Dynamic QR creation API
  r/[slug]/        # Redirect endpoint
components/
  generator/       # QR generator UI
  landing/         # Hero, header, decorations
  qr/              # QR card component
  ui/              # shadcn components
lib/
  db/              # Database schema and client
  i18n/            # Internationalization
  qr/              # QR logic (payloads, validation, contrast)
docs/              # Design system, architecture, security
```

## License

MIT
