# WigglePace

Android-first, offline-first visual routine timer with Bonus-Time auto-replanning for parents of ADHD and time-blind kids ages 5–10. Built with **Expo SDK 58** (React Native, TypeScript, Expo Router), **Supabase Cloud**, **RevenueCat** (Google Play Billing), **Resend**, and privacy-first **Sentry**.

> Note: Folder stays `replanam` (initial working name); the product is **WigglePace**.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Environment variables:
   - `.env.example` lists every variable name (never put real secrets there).
   - Copy to `.env.local` (gitignored) and fill values once accounts are created:
     - Public (`EXPO_PUBLIC_*`): Supabase URL, publishable key, RevenueCat Android key, Sentry DSN.
     - Server-only (Supabase Edge Function secrets, never `EXPO_PUBLIC_`): `SUPABASE_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH`, `REVENUECAT_API_KEY`.
   - The app runs offline cleanly in Phase 3 while cloud keys are empty.

## Run on your phone (Expo Go)

```bash
npm run dev
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iPhone). If Wi-Fi or Windows Firewall blocks LAN connections:

```bash
npm run dev -- --tunnel
```

## Checks & Tests

- `npm run lint` — ESLint (`eslint-config-expo/flat`) with enforced module barrel boundaries (`no-restricted-imports`)
- `npm run typecheck` — Generates Expo tsconfig types and runs `tsc --noEmit`
- `npm test` — Jest (`jest-expo`) unit tests
- `npm run build` — Exports static web bundle (`dist/`) for automated E2E and accessibility checks
- `npm run test:e2e` — Playwright smoke test + axe accessibility checks (light & dark, 390×844) against `dist/`
- `npm run shots` — Marketing screenshots (`@shots` tag; exits cleanly when none are defined yet)

### Database test rule (Supabase Cloud)
Parallel lanes share one Supabase Cloud dev project (`wigglepace-dev`, never local Docker). Every database test must:
1. Create its own uniquely identified rows.
2. Assert only on those rows (never count, truncate, or wipe an entire table).
3. Delete the rows it created at the end of the test.

## Supabase scripts (once `wigglepace-dev` is linked)

- `npm run db:push` — `supabase db push --remote --yes`
- `npm run db:reset` — `supabase db reset --remote --yes`
- `npm run db:types` — `supabase gen types --remote > src/core/supabase/database.types.ts`

## Docs

See [docs/01-prd.md](docs/01-prd.md), [docs/02-tech-spec.md](docs/02-tech-spec.md), and [docs/03-architecture.md](docs/03-architecture.md).
