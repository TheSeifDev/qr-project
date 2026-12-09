# 01 — Big Picture

## What is QR Studio?

QR Studio هو web application بتعمل QR codes. بس مش أي QR codes — هي free, fast, ومفيش ads. الـ UI بتاعها playful ومختلف عن الـ generators التقليدية اللي مليئة إعلانات وpopups.

**المشكلة اللي بنحلها**: الـ QR generators الموجودة (زي qr-code-generator.com و me-qr.com) فيها:
- إعلانات كتيرة أحياناً بتغطي الـ preview
- Upselling للـ "premium features" (dynamic QR, analytics)
- UI معقد ومليء خيارات مش واضحة
- أحياناً tracking وanalytics للمستخدمين

**الحل بتاعنا**:
- Free تماماً (MVP: static QR بدون login)
- No ads, no tracking
- UI بسيط وplayful (neo-brutalist design)
- Open source (الكود متاح للمراجعة)
- Privacy-first (مفيش data collection)

## Target Users

1. **Small business owners**: عايزين يعملوا QR code للـ menu, WiFi, contact info
2. **Event organizers**: عايزين QR codes للـ tickets, schedules, feedback forms
3. **Developers**: عايزين QR codes للـ testing, prototyping, personal projects
4. **Privacy-conscious users**: مش عايزين يستخدموا generators بتcollect data

## Comparison with Competitors

### qr-code-generator.com

| Feature | QR Studio | qr-code-generator.com |
|---------|-----------|----------------------|
| Price | Free | Free tier + paid plans |
| Ads | None | Yes (banner ads, popups) |
| Dynamic QR | Phase 2 (planned) | Yes (paid) |
| Analytics | Phase 2 (planned) | Yes (paid) |
| Customization | Colors, styles, logo | Colors, logo, frames |
| API | No (planned Phase 3) | Yes (paid) |
| Open source | Yes | No |
| Privacy | No tracking | Tracking, cookies |

**Where they are better**:
- ✅ Mature product (years of development)
- ✅ Enterprise features (team management, SSO)
- ✅ Bulk generation (built-in)
- ✅ Custom domains

**Where we are better**:
- ✅ No ads, no upselling
- ✅ Privacy-first
- ✅ Open source
- ✅ Playful, modern UI
- ✅ Arabic support (RTL)

### me-qr.com

| Feature | QR Studio | me-qr.com |
|---------|-----------|-----------|
| Price | Free | Free + paid |
| Ads | None | Yes |
| Design | Neo-brutalist (unique) | Standard/generic |
| Localization | EN + Arabic | EN only |
| Code quality | TypeScript, tested | Unknown |

**Where they are better**:
- ✅ More QR types (some niche ones)
- ✅ Established brand

**Where we are better**:
- ✅ Better design (subjective, but distinctive)
- ✅ Arabic support
- ✅ Transparent code

## Feature List by Phase

### Phase 1 — Static QR (✅ Complete)
- 7 QR types: URL, Text, Email, Phone, SMS, WiFi, vCard
- Live preview (client-side rendering)
- Customization: foreground/background colors, dot style, corner style, size, margin, error correction level
- Logo upload (PNG, JPG, SVG, WebP up to 1MB)
- Download: PNG, SVG, WebP
- Scannability warnings (contrast, logo size)
- Bilingual: English + Arabic (RTL)
- Responsive (mobile-first)
- GSAP animations (hero, ribbons, clouds)

### Phase 2 — Dynamic QR (✅ Complete)
- Short links: `/r/[slug]` (10-character nanoid)
- Editable target URL
- Manage token (one-time display, hashed storage)
- Scan analytics: count, date, country, device class
- Rate limiting (schema ready, implementation pending)

### Phase 3 — Advanced (🚧 Planned)
- Templates/frames ("Scan Me" frames)
- Bulk generation (CSV upload)
- API for developers
- Custom domains
- User accounts (auth)
- "My QR codes" dashboard

### Phase 4 — Polish (✅ Partially Complete)
- Security headers (CSP, nosniff, referrer-policy, frame-options)
- Documentation (README, TASKS, ARCHITECTURE, SECURITY, TESTING)
- Navbar (sticky, config-driven, mobile menu)

### Future — 10 New Pages (📋 Planned)
1. `/types` — QR types gallery
2. `/templates` — Style presets
3. `/how-it-works` — Interactive QR education
4. `/faq` — FAQ with search
5. `/compare` — Honest comparison table
6. `/inspect` — QR scanner & safety checker
7. `/bulk` — Bulk CSV generator
8. `/manage` — Dynamic QR management
9. `/report` — Abuse reporting
10. `/privacy` — Privacy policy

## One-Minute Pitch

> QR Studio هو QR code generator مجاني وسريع بدون إعلانات. بتقدر تعمل QR code لأي حاجة — رابط, نص, WiFi, contact info — وتcustomize الألوان والـ style وتنزله كـ PNG أو SVG. الـ UI مختلف وممتع (neo-brutalist design) ويدعم العربي. الـ static QR codes بتشتغل client-side (مفيش server cost)، والـ dynamic QR codes (coming soon) هتديك short link تقدر تغيره وتشوف كام مرة ات scan.

## Five-Minute Pitch

> **المشكلة**: الـ QR generators الموجودة مليئة إعلانات وupselling. لو عايز تعمل QR code بسيط، لازم تعد popups و"upgrade to premium" messages. وكمان معظمهم بيcollect data عنك.
>
> **الحل**: QR Studio — free, no ads, no tracking. Open source.
>
> **كيف يعمل**:
> 1. تختار النوع (URL, Text, WiFi, إلخ)
> 2. تملأ الـ form
> 3. تشوف الـ preview في real-time
> 4. تcustomize الألوان والـ style
> 5. تنزل كـ PNG, SVG, أو WebP
>
> **التقنيات**:
> - Next.js 16 (App Router)
> - React 19
> - TypeScript (strict mode)
> - Tailwind CSS 4
> - GSAP للـ animations
> - qr-code-styling للـ QR rendering
> - Neon Postgres + Drizzle ORM (للـ dynamic QR)
>
> **المميزات**:
> - 7 QR types
> - Live preview
> - Logo upload
> - Contrast warnings
> - Bilingual (EN + AR)
> - Responsive
>
> **الـ phases القادمة**:
> - Dynamic QR with analytics (✅ complete)
> - Templates, bulk, API (planned)
> - 10 new pages (types, templates, how-it-works, FAQ, compare, inspect, bulk, manage, report, privacy)
>
> **لماذا مختلف**:
> - No ads, no upselling
> - Privacy-first
> - Open source
> - Playful design
> - Arabic support
>
> **الـ status الحالي**:
> - Phase 1-4 complete
> - 78 tests passing
> - Build green
> - Ready for new pages

## Success Metrics (Future)

- [ ] 1000 unique visitors/month (first 3 months)
- [ ] 100 QR codes generated/day
- [ ] 0 critical security vulnerabilities
- [ ] Lighthouse accessibility >= 95
- [ ] < 1s Time to Interactive (mobile)

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| QR codes don't scan | Medium | High | Contrast warnings, ECL recommendations, testing |
| Abuse (phishing QR) | Medium | High | Report system, rate limiting, interstitial warnings |
| Neon downtime | Low | Medium | Graceful degradation, static QR still works |
| Low adoption | Medium | Low | SEO, content pages, social sharing |

---

**Next**: [02-tech-stack.md](./02-tech-stack.md) — every dependency explained
