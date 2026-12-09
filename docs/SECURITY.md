# Security

## Threats & mitigations
| Threat | Mitigation |
|---|---|
| Malicious QR (phishing / `javascript:`) | scheme allowlist, length caps, abuse reporting route (Phase 2) |
| Open redirect | redirect only to stored validated URL |
| Injection (SQL/XSS) | ORM/parameterized queries, zod, no raw HTML |
| Secret leakage | server-only env, `.env.example`, no logging of secrets |
| Abuse / spam creation | rate limiting, optional auth |
| Dependency risk | minimal deps, `pnpm audit`, pinned lockfile |

## Required headers
CSP (allow self + needed inline for fonts/GSAP), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `frame-ancestors 'none'`.

Checklist lives in `.claude/skills/secure-code/SKILL.md`.
