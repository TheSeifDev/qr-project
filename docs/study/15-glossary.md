# 15 — Glossary

## A

### Accessibility (a11y)
Designing applications that can be used by people with disabilities (visual, auditory, motor, cognitive). Includes keyboard navigation, screen reader support, and high contrast colors.

### API Route
Next.js server-side endpoint (`app/api/...`) that handles HTTP requests (GET, POST, etc.).

### App Router
Next.js routing system based on file structure (`app/[lang]/page.tsx`). Supports Server Components, layouts, and loading states.

### Arabic (RTL)
Right-to-left text direction used for Arabic, Hebrew, and other languages. Requires logical CSS properties (`ms-4` instead of `ml-4`).

## B

### Bundle Size
Total size of JavaScript/CSS files downloaded by the browser. Smaller bundles = faster page loads.

### Build
Process of converting source code into optimized production files (`pnpm build`).

## C

### Client Component
React component that runs in the browser (marked with `"use client"`). Used for interactivity (forms, animations).

### Code Splitting
Breaking JavaScript bundle into smaller chunks loaded on demand. Reduces initial load time.

### Component
Reusable piece of UI (button, card, form). Can be server or client component.

### Content Security Policy (CSP)
HTTP header that prevents XSS attacks by specifying allowed content sources.

### Core Web Vitals
Google's metrics for user experience:
- **LCP** (Largest Contentful Paint): Loading performance
- **FID** (First Input Delay): Interactivity
- **CLS** (Cumulative Layout Shift): Visual stability

### CSS Variables
Custom CSS properties (`--color-brand`) that can be reused throughout the stylesheet.

## D

### Database Schema
Structure of database tables (columns, types, constraints). Defined in `lib/db/schema.ts`.

### Dependency
External package required by the project (listed in `package.json`).

### Design Tokens
Reusable design values (colors, fonts, spacing) defined as CSS variables.

### Drizzle ORM
Type-safe SQL ORM for TypeScript. Used to query Neon Postgres.

### Dynamic Import
Loading JavaScript modules on demand (`import("module")`). Reduces initial bundle size.

### Dynamic QR Code
QR code that uses a short URL (`/r/[slug]`) and can be edited after creation.

## E

### Environment Variable
Configuration value stored in `.env.local` (not committed to Git). Used for secrets (DATABASE_URL).

### Error Correction
QR code redundancy level (L, M, Q, H). Higher levels = more redundancy = larger QR code.

### ESM (ECMAScript Modules)
Modern JavaScript module system (`import`/`export`). Used by Next.js and most packages.

## F

### Font Fallback
Alternative font used when primary font is loading. Disabled for Montserrat to prevent Arabic text in Arial.

### Font Subsetting
Including only specific characters (e.g., Latin) to reduce font file size.

## G

### GSAP
GreenSock Animation Platform. JavaScript library for high-performance animations.

## H

### Hook
React function that lets you use state and lifecycle features (`useState`, `useEffect`, `useMemo`).

### HTTPS
Secure HTTP protocol (encrypts traffic). Required for production deployments.

## I

### i18n (Internationalization)
Supporting multiple languages in an application. QR Studio supports English and Arabic.

### Index (Database)
Database optimization that speeds up queries on specific columns.

## J

### JSDOM
JavaScript implementation of HTML DOM. Used by Vitest for component testing.

## K

### Key (React)
Unique identifier for list items. Helps React track changes efficiently.

## L

### Layout
Next.js component that wraps pages and preserves state during navigation (`app/[lang]/layout.tsx`).

### LCP (Largest Contentful Paint)
Core Web Vital measuring loading performance. Target: < 2.5s.

### Logical Properties
CSS properties that adapt to text direction (`ms-4` = margin-start, works in LTR and RTL).

## M

### Middleware
Next.js function that runs before every request (`middleware.ts`). Used for authentication, redirects.

### Migration
Database schema change (add table, add column). Managed by Drizzle Kit.

### Module
Reusable piece of code (file or package). Can be imported by other modules.

## N

### nanoid
URL-safe unique ID generator. Used for QR code slugs and tokens.

### Neon
Serverless Postgres database. Scales to zero, supports branching.

### Next.js
React framework for production. Provides routing, SSR, and optimization.

### Node.js
JavaScript runtime. Required to run Next.js and build the project.

## O

### ORM (Object-Relational Mapping)
Library that maps database tables to TypeScript objects. Drizzle is an ORM.

## P

### Payload
Data encoded in a QR code (URL, text, WiFi credentials, etc.).

### Payload Builder
Function that converts form data to QR payload string (`buildPayload()`).

### Playwright
End-to-end testing framework. Tests main user flows in real browsers.

### Postgres
Open-source relational database. Neon is a serverless Postgres.

### Prop (Property)
Data passed from parent to child component (`<Component prop={value} />`).

## Q

### QR Code
2D barcode that encodes data (URL, text, etc.). Scannable by smartphones.

### qr-code-styling
Library for rendering customizable QR codes. Supports SVG, PNG, WebP.

## R

### Rate Limiting
Limiting number of requests per user/IP to prevent abuse.

### React
JavaScript library for building user interfaces. Used by Next.js.

### Redirect
Sending user from one URL to another (HTTP 302).

### Ref (Reference)
React object that holds mutable value (`useRef()`). Used for DOM access.

### Render
Process of converting React components to HTML.

### Route
URL path mapped to a page or API endpoint (`app/[lang]/page.tsx`).

### RTL (Right-to-Left)
Text direction for Arabic, Hebrew, etc. Requires logical CSS properties.

## S

### Schema (Database)
Structure of database tables. Defined in `lib/db/schema.ts`.

### Schema (Validation)
Zod object that validates data structure and types.

### Server Component
React component that runs on the server (default in Next.js). No JavaScript sent to browser.

### Serverless
Computing model where code runs on-demand (no persistent server). Neon is serverless.

### Slug
Short, URL-friendly identifier (e.g., `abc123`). Used in `/r/[slug]`.

### SQL Injection
Attack where malicious SQL is inserted into input. Prevented by parameterized queries.

### Static QR Code
QR code that encodes data directly. Cannot be edited after creation.

### SVG (Scalable Vector Graphics)
Vector image format. Scalable without quality loss. Used for QR codes.

## T

### Tailwind CSS
Utility-first CSS framework. Used for styling components.

### Token (Design)
Reusable design value (color, font, spacing). Defined as CSS variable.

### Token (Security)
Secret string used for authentication. Hashed before storage.

### Tree Shaking
Removing unused code from bundle. Reduces bundle size.

### TypeScript
Typed superset of JavaScript. Catches errors at compile time.

## U

### UTF-8
Character encoding that supports all Unicode characters (Arabic, emoji, etc.).

## V

### Validation
Checking if data meets requirements (type, format, length). Done with Zod.

### Vercel
Cloud platform for deploying Next.js applications.

### Vitest
Vite-based test runner. Used for unit and component tests.

## X

### XSS (Cross-Site Scripting)
Attack where malicious JavaScript is injected into web pages. Prevented by escaping output.

## Z

### Zod
TypeScript-first validation library. Used for input validation.

### Zone (Time)
Geographic time zone. Not used in QR Studio (all timestamps in UTC).

---

**Next**: [16-resources.md](./16-resources.md) — learning resources and references
