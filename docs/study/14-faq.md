# 14 — Frequently Asked Questions (FAQ)

## General

### What is QR Studio?

QR Studio is a free, fast, and ad-free QR code generator with a playful neo-brutalist design. It supports 7 QR types (URL, Text, Email, Phone, SMS, WiFi, vCard) and lets you customize colors, styles, and download in multiple formats.

### Is QR Studio free?

Yes! QR Studio is completely free with no hidden costs, no sign-up required, and no ads.

### Do I need to create an account?

No. You can generate QR codes without creating an account. Future features (dynamic QR, analytics) may require an account.

### Is QR Studio open source?

Yes! The source code is available on GitHub.

---

## Features

### What QR types are supported?

1. **URL**: Links to websites
2. **Text**: Plain text (any language)
3. **Email**: Pre-filled email (mailto:)
4. **Phone**: Phone number (tel:)
5. **SMS**: Pre-filled SMS (SMSTO:)
6. **WiFi**: WiFi network credentials
7. **vCard**: Contact card (name, phone, email, etc.)

### Can I customize the QR code design?

Yes! You can customize:
- Foreground and background colors
- Dot style (rounded, square, dots, etc.)
- Corner style (square, rounded, circle)
- Size and margin
- Error correction level (L, M, Q, H)
- Logo (planned)

### What download formats are supported?

- **PNG**: Raster image (good for print)
- **SVG**: Vector image (scalable, small file size)
- **WebP**: Modern format (smaller than PNG)

### Can I add a logo to the QR code?

Logo support is planned for a future release. When implemented, it will automatically increase error correction to H (30% recovery) to ensure the QR code remains scannable.

### Are the QR codes scannable?

Yes! All QR codes are tested to ensure they are scannable. However, very low contrast colors or very long payloads may reduce scannability.

---

## Technical

### What technology stack is used?

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, shadcn/ui
- **Animations**: GSAP
- **QR rendering**: qr-code-styling
- **Database**: Neon Postgres, Drizzle ORM
- **Validation**: Zod
- **Testing**: Vitest, Playwright

### Can I self-host QR Studio?

Yes! QR Studio can be self-hosted. See [12-deployment.md](./12-deployment.md) for instructions.

### Does QR Studio work offline?

The QR generator works offline (client-side rendering). However, dynamic QR codes (Phase 2) require an internet connection.

### Is QR Studio accessible?

Yes! QR Studio follows WCAG 2.1 AA guidelines:
- Keyboard navigation
- Screen reader support
- High contrast colors
- RTL support (Arabic)

### Does QR Studio support RTL languages?

Yes! QR Studio supports Arabic (RTL) with proper font rendering and layout.

---

## Privacy & Security

### Is my data safe?

Yes! QR Studio:
- Validates all input (prevents XSS, SQL injection)
- Uses HTTPS (encrypts all traffic)
- Never logs sensitive data
- Hashes tokens (never stores plain text)

### Do you track my activity?

QR Studio respects your privacy:
- No cookies (except essential ones)
- No third-party tracking
- No personal data collection
- Optional analytics (anonymized)

### Are the QR codes stored?

Static QR codes (Phase 1) are generated client-side and never stored on our servers. Dynamic QR codes (Phase 2) are stored in the database.

### Can I delete my QR codes?

Yes! Dynamic QR codes can be deleted from your account (Phase 2). Static QR codes are never stored.

---

## Usage

### How do I generate a QR code?

1. Go to the home page
2. Select a QR type (URL, Text, etc.)
3. Fill in the data
4. Customize the design (optional)
5. Download as PNG, SVG, or WebP

### Why is my QR code not scannable?

Possible reasons:
- **Low contrast**: Use darker foreground, lighter background
- **Too long payload**: Shorten the text or URL
- **Logo too large**: Reduce logo size or increase error correction
- **Wrong error correction**: Use H level for logos

### Can I edit a QR code after downloading?

Static QR codes cannot be edited (they are just images). Dynamic QR codes (Phase 2) can be edited anytime.

### What is the maximum payload size?

QR codes can hold up to 4,296 characters (alphanumeric) or 2,953 bytes (UTF-8). However, longer payloads result in denser QR codes that are harder to scan.

### Can I generate QR codes in bulk?

Bulk generation is planned for a future release. You'll be able to upload a CSV file and generate multiple QR codes at once.

---

## Dynamic QR Codes (Phase 2)

### What are dynamic QR codes?

Dynamic QR codes use a short URL (`/r/[slug]`) that redirects to the target URL. You can edit the target URL anytime without regenerating the QR code.

### Do I need an account for dynamic QR codes?

Yes! Dynamic QR codes require an account (Phase 2). This lets you manage and edit your QR codes.

### Can I track scans?

Yes! Dynamic QR codes include basic analytics:
- Scan count
- Scan date
- Country (from IP)
- Device (from user agent)

### Can I edit the target URL?

Yes! You can edit the target URL anytime from your dashboard. The QR code image doesn't change.

### Can I delete a dynamic QR code?

Yes! You can delete dynamic QR codes from your dashboard. This also deletes all scan data.

---

## Troubleshooting

### The QR code preview is blank

Try:
1. Refresh the page
2. Clear browser cache
3. Check browser console for errors
4. Try a different browser

### The download doesn't start

Try:
1. Check pop-up blocker (allow downloads)
2. Try a different format (PNG, SVG, WebP)
3. Check browser console for errors

### The page is slow

Try:
1. Disable browser extensions
2. Clear browser cache
3. Use a different browser
4. Check your internet connection

### The Arabic text looks wrong

Make sure:
1. You're using the Arabic version (`/ar`)
2. Your browser supports Arabic fonts
3. You're not using tight letter-spacing (breaks Arabic)

---

## Contributing

### How can I contribute?

1. **Report bugs**: Open an issue on GitHub
2. **Suggest features**: Open a discussion on GitHub
3. **Submit PRs**: Fork the repo, make changes, submit PR
4. **Translate**: Help add more languages

### What's the tech stack?

See [02-tech-stack.md](./02-tech-stack.md) for a complete list of dependencies.

### How do I run the project locally?

```bash
# Clone repository
git clone https://github.com/yourusername/qr-studio.git
cd qr-studio

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL

# Run development server
pnpm dev
```

### How do I run tests?

```bash
# Unit + component tests
pnpm test

# E2E tests
pnpm test:e2e
```

---

## Future Plans

### What features are planned?

**Phase 2** (in progress):
- Dynamic QR codes
- Scan analytics
- User accounts

**Phase 3**:
- Logo support
- Templates/frames
- Bulk generation
- API access

**Phase 4**:
- Advanced analytics
- Custom domains
- White-label solution

### Can I request a feature?

Yes! Open a discussion on GitHub or contact us directly.

### When will Phase 2 be released?

Phase 2 is in active development. Expected release: Q1 2025.

---

## Contact

### How can I reach you?

- **GitHub**: Open an issue or discussion
- **Email**: support@qrstudio.com (planned)
- **Twitter**: @qrstudio (planned)

### Do you offer support?

Yes! We offer free support via GitHub issues. For enterprise support, contact us directly.

---

**Next**: [15-glossary.md](./15-glossary.md) — glossary of terms
