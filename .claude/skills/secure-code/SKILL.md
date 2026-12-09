---
name: secure-code
description: Use when touching API routes, server actions, DB code, redirects, env vars, auth, or any user input.
---
# Security checklist (run before finishing)
- [ ] Input validated with zod on the server; length/type limits enforced.
- [ ] URL schemes allowlisted (http/https). No `javascript:`/`data:`.
- [ ] No secrets in client bundle, logs, or git. `.env.example` has placeholders only.
- [ ] DB queries parameterized; least-privilege; errors don't leak internals.
- [ ] Redirects only to stored validated targets (no open redirect).
- [ ] Rate limiting on create/redirect endpoints.
- [ ] Security headers (CSP, X-Content-Type-Options, Referrer-Policy, frame-ancestors) configured.
- [ ] No `dangerouslySetInnerHTML` with user data; user text escaped in payloads.
- [ ] Dependencies: new package justified, maintained, no known advisories (`pnpm audit`).
If any box can't be ticked, say so explicitly in the final report.
