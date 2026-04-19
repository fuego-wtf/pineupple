# Pineupple Deploy Checklist

This is a minimal production checklist focused on quality gates and safe rollout.

## 1) Pre-deploy quality gates

Run from `projects/pineupple`:

```bash
npm run check
```

This runs:
- `typecheck` (`tsc --noEmit`)
- `lint`
- `build`

## 2) Optional analytics hook (env-gated)

The app includes a lightweight client hook in `src/components/analytics.tsx`.

Enable with env vars:

```bash
NEXT_PUBLIC_ANALYTICS_ENABLED=true
NEXT_PUBLIC_ANALYTICS_ENDPOINT=https://your-collector.example.com/pageview
```

It stays inert unless both values are set correctly.

## 3) Optional global wiring (if not already done by another worker)

In `src/app/layout.tsx`:
1. Import `Analytics` from `@/components/analytics`
2. Render `<Analytics />` once inside `<body>` (near top is fine)

Example:

```tsx
import { Analytics } from "@/components/analytics";

// inside <body>
<Analytics />
```

## 4) Post-deploy smoke test

Run against a live URL:

```bash
SMOKE_URL=https://pineupple.com npm run smoke
```

Defaults:
- If `SMOKE_URL` is not set, it checks `http://127.0.0.1:3000`
- Routes checked: `/`, `/plans`, `/contact`
- Fails on non-2xx or unexpected response content

## 5) Quick rollback readiness

- Keep previous deployment artifact available in hosting provider.
- If smoke fails after cutover, roll back immediately and re-run:

```bash
npm run check
SMOKE_URL=https://<rolled-back-url> npm run smoke
```

