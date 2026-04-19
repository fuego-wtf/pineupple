# Pineupple Web

Production web app for `pineupple.com`, built with Next.js (App Router).

## Requirements

- Node.js `>=20`
- npm `>=10`

## Local Development

1. Install dependencies:

```bash
npm ci
```

2. Create local env file:

```bash
cp .env.example .env.local
```

3. Start development server:

```bash
npm run dev
```

4. Verify app and health endpoint:

```bash
curl -s http://localhost:3000/api/health | jq
```

## Environment Variables

Copy `.env.example` to your runtime environment and set values as needed.

Required for stable production identity:
- `NODE_ENV=production`
- `NEXT_PUBLIC_APP_ENV=production`
- `NEXT_PUBLIC_SITE_URL=https://pineupple.com`
- `NEXT_PUBLIC_MACOS_APP_URL=https://github.com/fuego-wtf/pineupple/releases/latest`
- `NEXT_PUBLIC_MACOS_RELEASE_NOTES_URL=https://github.com/fuego-wtf/pineupple/releases`

Integration (prepare now, required when contact delivery is wired server-side):
- `CONTACT_WEBHOOK_URL`
- `CONTACT_WEBHOOK_SECRET`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Optional telemetry:
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
- `NEXT_PUBLIC_POSTHOG_KEY`
- `NEXT_PUBLIC_POSTHOG_HOST`
- `SENTRY_DSN`
- `NEXT_PUBLIC_SENTRY_DSN`

Optional deploy metadata (exposed in `/api/health`):
- `RELEASE_SHA`
- `BUILD_TIME`
- `DEPLOY_REGION`

## Production Build and Run

Build artifacts:

```bash
npm ci
npm run build
```

Run production server:

```bash
npm run start -- --hostname 0.0.0.0 --port 3000
```

## Generic Production Deployment Checklist

1. Environment
- Provision all required env vars from `.env.example`.
- Keep secrets (`CONTACT_WEBHOOK_SECRET`, `SENTRY_DSN`) in a secret manager, not in source control.

2. Build
- Run `npm ci` and `npm run build` in CI.
- Fail deployment if build or lint fails.

3. Runtime
- Run `npm run start -- --hostname 0.0.0.0 --port 3000`.
- Put the app behind TLS termination and a reverse proxy/load balancer.

4. Domain and DNS
- Point `pineupple.com` and `www.pineupple.com` to the deployment entrypoint.
- Enforce HTTPS and redirect `www` to canonical host (or vice versa).

5. Health and monitoring
- Configure uptime probes for `GET /api/health`.
- Alert on non-2xx responses and elevated latency.

6. Smoke checks after deploy
- Open `/`, `/plans`, `/hr-platform`, `/contact`.
- Verify `/api/health` returns `status: "ok"`.
- Confirm response headers include hardened defaults from `next.config.ts`.

## Verification Commands

```bash
npm run lint
npm run build
curl -s http://localhost:3000/api/health | jq
```
