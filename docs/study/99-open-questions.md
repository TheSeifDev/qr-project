# 99 — Open Questions & Future Work

## Overview

This document tracks open questions, known issues, and future enhancements for QR Studio.

---

## Open Questions

### Architecture

1. **Should we use a global state manager (Zustand, Redux)?**
   - Current: Local React state (form data)
   - Question: Will we need global state for Phase 2 (user accounts)?
   - Decision: Wait until Phase 2 requirements are clear

2. **Should we use a CSS-in-JS library (Styled Components, Emotion)?**
   - Current: Tailwind CSS
   - Question: Is Tailwind enough for complex designs?
   - Decision: Tailwind is sufficient, no need for CSS-in-JS

3. **Should we use a headless CMS for content?**
   - Current: Hardcoded content in dictionaries
   - Question: Will we need to update content frequently?
   - Decision: No, content is static, dictionaries are fine

### Performance

4. **Should we implement ISR (Incremental Static Regeneration)?**
   - Current: Static pages with `revalidate: 3600`
   - Question: Will pages change frequently?
   - Decision: No, pages are mostly static, current approach is fine

5. **Should we use a CDN for static assets?**
   - Current: Vercel's built-in CDN
   - Question: Will Vercel's CDN be enough?
   - Decision: Yes, Vercel's CDN is global and fast

6. **Should we implement service workers for offline support?**
   - Current: No offline support
   - Question: Will users need offline access?
   - Decision: No, QR generator requires internet for dynamic QR codes

### Security

7. **Should we implement CSRF protection?**
   - Current: No CSRF protection (API routes use JSON)
   - Question: Will we add forms that need CSRF?
   - Decision: No, API routes use JSON (not vulnerable to CSRF)

8. **Should we encrypt sensitive data in the database?**
   - Current: Tokens are hashed, other data is plain text
   - Question: Will we store sensitive user data?
   - Decision: No, only QR codes and scan data (not sensitive)

9. **Should we implement 2FA for user accounts?**
   - Current: No 2FA (Phase 2 will have basic auth)
   - Question: Will users need 2FA?
   - Decision: Maybe for enterprise users (Phase 4)

### Features

10. **Should we add more QR types (WhatsApp, Twitter, Bitcoin)?**
    - Current: 7 types (URL, Text, Email, Phone, SMS, WiFi, vCard)
    - Question: Will users need more types?
    - Decision: Yes, add in Phase 3 based on user feedback

11. **Should we implement custom QR code templates?**
    - Current: No templates
    - Question: Will users want pre-designed templates?
    - Decision: Yes, add in Phase 3

12. **Should we add a QR code scanner?**
    - Current: No scanner (generator only)
    - Question: Will users want to scan QR codes?
    - Decision: No, focus on generation (not scanning)

---

## Known Issues

### Bugs

1. **QR preview not centered in orange card**
   - Status: Fixed
   - Solution: Removed placeholder div, added `innerHTML = ""` to clear previous QR

2. **Arabic text renders in Arial instead of IBM Plex Sans Arabic**
   - Status: Fixed
   - Solution: Added `adjustFontFallback: false` to Montserrat config

3. **RTL ribbon text cutoff**
   - Status: Fixed
   - Solution: Moved `dir="ltr"` from inner track to outer ribbon container

4. **Generator form fields not working for all types**
   - Status: Fixed
   - Solution: Rewrote Generator.tsx with complete form fields for all 7 types

5. **eval() not supported in CSP**
   - Status: Fixed
   - Solution: Added `'unsafe-eval'` to script-src directive

### Performance Issues

6. **QR preview lags when typing**
   - Status: Not fixed
   - Solution: Implement debouncing (planned)

7. **Large bundle size (~330KB gzipped)**
   - Status: Not fixed
   - Solution: Remove unused dependencies, enable code splitting (planned)

### Accessibility Issues

8. **Mobile menu doesn't have focus trap**
   - Status: Not fixed
   - Solution: Add focus trap to Sheet component (planned)

9. **QR preview doesn't have aria-live**
   - Status: Not fixed
   - Solution: Add `aria-live="polite"` to QR preview (planned)

---

## Future Work

### Phase 2: Dynamic QR (In Progress)

- [x] Database schema (qrCodes, scans, rateLimits)
- [x] API route for creating dynamic QR
- [x] Redirect endpoint (`/r/[slug]`)
- [ ] Rate limiting implementation
- [ ] User authentication (Auth.js or Clerk)
- [ ] User dashboard (manage QR codes)
- [ ] Scan analytics (count, date, country, device)

### Phase 3: Advanced Features

- [ ] Logo support (upload, position, size)
- [ ] Templates/frames ("Scan Me" frames)
- [ ] Bulk generation (CSV upload)
- [ ] API access (public API with API keys)
- [ ] Custom domains (user's own domain)
- [ ] More QR types (WhatsApp, Twitter, Bitcoin)

### Phase 4: Enterprise

- [ ] Advanced analytics (charts, exports)
- [ ] White-label solution (custom branding)
- [ ] Team accounts (multiple users)
- [ ] Payments (subscription plans)
- [ ] 2FA for enterprise users

### Ongoing

- [ ] Accessibility audit (WCAG 2.2 AA)
- [ ] Performance optimization (bundle size, LCP)
- [ ] Security audit (OWASP Top 10)
- [ ] Testing coverage (unit, component, e2e)
- [ ] Documentation (study docs, API docs)
- [ ] Translations (French, Spanish, German, Turkish)

---

## Technical Debt

### High Priority

1. **Implement rate limiting**
   - Current: No rate limiting
   - Risk: Spam/abuse
   - Effort: 2-3 hours

2. **Add focus trap to mobile menu**
   - Current: No focus trap
   - Risk: Accessibility issue
   - Effort: 1 hour

3. **Implement debouncing for QR preview**
   - Current: Updates on every keystroke
   - Risk: Performance issue
   - Effort: 30 minutes

### Medium Priority

4. **Add aria-live to QR preview**
   - Current: No live region
   - Risk: Accessibility issue
   - Effort: 15 minutes

5. **Remove unused dependencies**
   - Current: May have unused packages
   - Risk: Bundle size
   - Effort: 1 hour

6. **Add E2E tests**
   - Current: No E2E tests
   - Risk: Regressions
   - Effort: 4-6 hours

### Low Priority

7. **Implement ISR for pages**
   - Current: Static pages
   - Risk: None (current approach is fine)
   - Effort: 2 hours

8. **Add service workers**
   - Current: No offline support
   - Risk: None (not needed)
   - Effort: 4-6 hours

9. **Implement custom QR templates**
   - Current: No templates
   - Risk: None (Phase 3 feature)
   - Effort: 8-10 hours

---

## Research Questions

### Performance

1. **What is the optimal error correction level for logos?**
   - Current: H (30% recovery)
   - Research: Test different logo sizes and positions

2. **How does payload length affect QR code density?**
   - Current: No limit
   - Research: Find optimal max length for scannability

3. **What is the best caching strategy for dynamic QR codes?**
   - Current: No caching
   - Research: Test different revalidate times

### Security

4. **Should we implement IP geolocation for scan analytics?**
   - Current: No geolocation
   - Research: Find reliable geolocation service

5. **Should we encrypt QR code config in the database?**
   - Current: Plain text JSONB
   - Research: Assess risk of config exposure

### UX

6. **What is the best way to handle logo upload?**
   - Current: Not implemented
   - Research: Test different upload UX patterns

7. **Should we add a QR code scanner?**
   - Current: No scanner
   - Research: Survey users to assess demand

8. **What is the best way to display scan analytics?**
   - Current: Not implemented
   - Research: Test different chart libraries (Chart.js, Recharts)

---

## Community Feedback

### Requested Features

1. **Logo support** (most requested)
2. **Bulk generation**
3. **Custom templates**
4. **API access**
5. **More QR types**

### Bug Reports

1. **QR preview not updating** (fixed)
2. **Arabic text in wrong font** (fixed)
3. **Download not working** (fixed)

### Suggestions

1. **Add dark mode**
2. **Add more languages**
3. **Add QR code frames**
4. **Add QR code animations**

---

## Roadmap

### Q1 2025

- [ ] Complete Phase 2 (dynamic QR, auth, analytics)
- [ ] Implement rate limiting
- [ ] Add E2E tests
- [ ] Accessibility audit

### Q2 2025

- [ ] Phase 3: Logo support
- [ ] Phase 3: Templates/frames
- [ ] Phase 3: Bulk generation
- [ ] Performance optimization

### Q3 2025

- [ ] Phase 3: API access
- [ ] Phase 3: Custom domains
- [ ] Phase 3: More QR types
- [ ] Security audit

### Q4 2025

- [ ] Phase 4: Advanced analytics
- [ ] Phase 4: White-label solution
- [ ] Phase 4: Team accounts
- [ ] Payments integration

---

## Contributing

### How to Help

1. **Report bugs**: Open an issue on GitHub
2. **Suggest features**: Open a discussion on GitHub
3. **Submit PRs**: Fork the repo, make changes, submit PR
4. **Translate**: Help add more languages
5. **Test**: Write tests (unit, component, e2e)

### Guidelines

- Follow the coding standards (TypeScript strict, no `any`)
- Write tests for new features
- Update documentation
- Keep PRs small and focused

---

## Contact

### Get in Touch

- **GitHub**: Open an issue or discussion
- **Email**: support@qrstudio.com (planned)
- **Twitter**: @qrstudio (planned)

### Support

- **Free**: GitHub issues
- **Enterprise**: Contact us directly

---

## License

QR Studio is open source under the MIT License.

---

**Back to**: [00-index.md](./00-index.md)
