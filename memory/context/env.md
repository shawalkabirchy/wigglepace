# Env

Variable names and purpose only — never write values or secrets here.

## Public client variables (`EXPO_PUBLIC_` — readable inside the APK)
- `EXPO_PUBLIC_SUPABASE_URL` — Supabase Cloud project URL (`wigglepace-dev` locally/preview, `wigglepace-prod` in production).
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable (anon) client key; safe only because RLS protects all tables.
- `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` — RevenueCat public Android key (Expo Go routes dynamically to Test Store key instead).
- `EXPO_PUBLIC_SENTRY_DSN` — Sentry public DSN for crash/error monitoring (`sendDefaultPii: false`, IP masking, `beforeSend` scrubber).

## Server-only secrets (Supabase Edge Function secrets — never `EXPO_PUBLIC_`, never in git)
- `SUPABASE_SECRET_KEY` — Privileged service key used inside Account Deletion and Billing Webhook Edge Functions.
- `REVENUECAT_WEBHOOK_AUTH` — Shared Authorization header secret verifying incoming RevenueCat webhooks.
- `REVENUECAT_API_KEY` — RevenueCat REST API key used server-side to fetch authoritative subscriber state.

## Files
- `.env.example` — Committed template with empty keys.
- `.env.local` — Gitignored local file (verified ignored by `.gitignore`); user fills values when projects are created.
