# Security

Decided in Phase 5 (`docs/05-database-security.md`, 2026-12-30). Verified via `sql-check.mjs` in PGlite (0 errors, 0 warnings; all cross-account, FK-hang, and self-upgrade attacks blocked).

## Key decisions
- **Auth:** Optional 6-digit email OTP (`signInWithOtp` / `verifyOtp`, no magic links on Android), custom Resend SMTP templates (**Magic link or OTP** + **Confirm sign up**), `AsyncStorage` session with `AppState`-bound auto-refresh, plus 1 quiet password link for the Google Play reviewer demo account.
- **Authorization:** RLS on all 9 tables (`(select auth.uid())`), column-level `grant update` excluding `id`/`owner_user_id`/`family_id`, `completed_run_logs` immutable to clients, `entitlements` read-only to clients, `billing_webhook_events` and `usage_counters` completely closed to clients.
- **Billing verification:** `billing-webhook` (`verify_jwt = false`) checks `REVENUECAT_WEBHOOK_AUTH` in constant time, deduplicates via unique `event_id`, re-fetches subscriber state from RevenueCat REST API, allowlists `wigglepace_pro_monthly`/`wigglepace_pro_annual`, and handles `grace_period`/`account_hold`.
- **Rate limits & abuse:** Atomic `consume_rate_limit()` (`otp_email`: 5/hr, `cloud_sync`: 100/day) paired with `core/paid-gate`.
- **Google Play Families Policy & privacy:** Zero ads, zero `AD_ID` (blocked in `app.json`), zero `USE_EXACT_ALARM`/`USE_FULL_SCREEN_INTENT`, zero third-party analytics SDKs, Parent Math Gate before sensitive actions, child nickname + icon only, Sentry `sendDefaultPii: false` + IP masking + `beforeSend` scrubber.
- **Account deletion (`delete-account`):** Shared by in-app Settings (behind Math Gate) and `site/` web page (after OTP verification): anonymizes `billing_webhook_events.app_user_id` first, then deletes `auth.users` cascading all family rows. Local-only parents get `Reset Local Data`.
- **Companion site headers (`site/_headers`):** Strict CSP, HSTS, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'`, `Referrer-Policy`.
- **Secrets:** Only `EXPO_PUBLIC_*` publishable/DSN values reach the APK; `SUPABASE_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH`, and `REVENUECAT_API_KEY` stay strictly in Supabase Edge Function secrets.
