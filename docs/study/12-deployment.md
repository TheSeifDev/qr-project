# 12 — Deployment

## Overview

QR Studio is deployed to **Vercel** (recommended) or self-hosted.

**Key steps**:
1. Set up Neon Postgres
2. Configure environment variables
3. Deploy to Vercel
4. Run database migrations
5. Verify deployment

---

## Vercel Deployment (Recommended)

### Why Vercel?

- **Zero config**: Automatic deployments from Git
- **Edge network**: Global CDN (fast worldwide)
- **Serverless**: Scales automatically
- **Preview deployments**: Test PRs before merging
- **Analytics**: Built-in web analytics

### Step 1: Push to GitHub

```bash
git add .
git commit -m "feat: initial release"
git push origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import GitHub repository
4. Select `main` branch
5. Click "Deploy"

**Vercel auto-detects**:
- Framework: Next.js
- Build command: `pnpm build`
- Output directory: `.next`

### Step 3: Configure Environment Variables

In Vercel dashboard → Settings → Environment Variables:

```bash
DATABASE_URL=postgresql://user:password@host:port/db
NEXT_PUBLIC_SITE_URL=https://qrstudio.com
```

**Why**:
- `DATABASE_URL`: Neon Postgres connection string
- `NEXT_PUBLIC_SITE_URL`: Site URL for metadata

### Step 4: Run Migrations

**Option 1: Vercel Deploy Hook**

```bash
# Add to package.json
{
  "scripts": {
    "postdeploy": "pnpm drizzle-kit migrate"
  }
}
```

**Option 2: Manual**

```bash
# Run locally
DATABASE_URL=... pnpm drizzle-kit migrate
```

**Option 3: Vercel Function**

```ts
// app/api/migrate/route.ts (one-time use)
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { neon } from "@neondatabase/serverless";

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);
  await migrate(db, { migrationsFolder: "./drizzle" });
  return Response.json({ success: true });
}
```

**Visit**: `https://qrstudio.com/api/migrate` (then delete route).

### Step 5: Verify Deployment

1. Visit `https://qrstudio.com`
2. Check home page loads
3. Test QR generator
4. Check API routes (`/api/qr`)
5. Verify database connection

---

## Neon Postgres Setup

### Step 1: Create Account

1. Go to [neon.tech](https://neon.tech)
2. Sign up (free tier available)
3. Create project

### Step 2: Get Connection String

1. Go to project dashboard
2. Copy connection string:
   ```
   postgresql://user:password@host:port/db?sslmode=require
   ```

### Step 3: Set Environment Variable

In Vercel dashboard:
```bash
DATABASE_URL=postgresql://user:password@host:port/db?sslmode=require
```

### Step 4: Run Migrations

```bash
DATABASE_URL=... pnpm drizzle-kit migrate
```

---

## Environment Variables

### Required

```bash
# Database
DATABASE_URL=postgresql://user:password@host:port/db

# Site
NEXT_PUBLIC_SITE_URL=https://qrstudio.com
```

### Optional

```bash
# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Error tracking
SENTRY_DSN=https://...@sentry.io/...
```

### Security

**Never commit secrets**:
- `.env*` is in `.gitignore`
- Use Vercel environment variables
- Never log secrets

---

## Custom Domain

### Step 1: Add Domain in Vercel

1. Go to Vercel dashboard → Settings → Domains
2. Add domain: `qrstudio.com`
3. Follow DNS instructions

### Step 2: Configure DNS

**Option 1: A Record**
```
Type: A
Name: @
Value: 76.76.21.21
```

**Option 2: CNAME**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Step 3: Wait for DNS Propagation

**Time**: 5 minutes to 48 hours

**Check**: `dig qrstudio.com`

---

## Self-Hosted Deployment

### Requirements

- Node.js 20+
- Postgres 15+ (or Neon)
- Reverse proxy (nginx, Caddy)

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/qr-studio.git
cd qr-studio
```

### Step 2: Install Dependencies

```bash
pnpm install
```

### Step 3: Build

```bash
pnpm build
```

### Step 4: Start

```bash
pnpm start
```

**Runs on**: `http://localhost:3000`

### Step 5: Configure Reverse Proxy

**nginx**:
```nginx
server {
  listen 80;
  server_name qrstudio.com;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

**Caddy**:
```
qrstudio.com {
  reverse_proxy localhost:3000
}
```

### Step 6: SSL Certificate

**Caddy**: Automatic (Let's Encrypt)

**nginx**: Use Certbot
```bash
sudo certbot --nginx -d qrstudio.com
```

---

## CI/CD

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: --prod
```

**Why**: Automatic deployments on push to `main`.

---

## Monitoring

### Vercel Analytics

**Enable**: Vercel dashboard → Analytics

**Metrics**:
- Web Vitals (LCP, FID, CLS)
- Page views
- Unique visitors
- Top pages

### Error Tracking

**Sentry**:
```bash
pnpm add @sentry/nextjs
```

**Configuration**:
```ts
// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

---

## Rollback

### Vercel

1. Go to Vercel dashboard → Deployments
2. Find previous deployment
3. Click "Promote to Production"

**Effect**: Instant rollback to previous version.

### Self-Hosted

```bash
git checkout previous-tag
pnpm build
pnpm start
```

---

## Backup

### Database Backup

**Neon**: Automatic daily backups (7 days retention)

**Manual backup**:
```bash
pg_dump $DATABASE_URL > backup.sql
```

**Restore**:
```bash
psql $DATABASE_URL < backup.sql
```

---

## Checklist

### Pre-Deployment

- [x] All tests pass (`pnpm test`)
- [x] Lint passes (`pnpm lint`)
- [x] Typecheck passes (`pnpm typecheck`)
- [x] Build succeeds (`pnpm build`)
- [x] Environment variables configured
- [x] Database migrations ready

### Post-Deployment

- [ ] Home page loads
- [ ] QR generator works
- [ ] API routes respond
- [ ] Database connection works
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Analytics tracking
- [ ] Error monitoring enabled

---

## Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Neon Documentation](https://neon.tech/docs)
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
- [Drizzle Kit Migrations](https://orm.drizzle.team/kit-docs/overview)

---

**Next**: [13-troubleshooting.md](./13-troubleshooting.md) — common issues and solutions
