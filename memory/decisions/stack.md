# Stack

Decided in Phase 2 (`docs/02-tech-spec.md`, verified against Context7 official docs and vendor pricing pages on 2026-12-28).

## Chosen stack
- **Mobile app:** Expo SDK 58 (React Native, TypeScript, Expo Router). Settled standing rule: Android / Google Play first, iPhone in V2.
- **On-device storage & media:** `expo-sqlite` (offline-first routines/runs), `AsyncStorage` (Supabase session), `expo-notifications` (`SCHEDULE_EXACT_ALARM` check + inexact fallback; never `USE_EXACT_ALARM` or `USE_FULL_SCREEN_INTENT`), `expo-speech`, `expo-keep-awake`.
- **Database & backend:** Supabase Cloud (Postgres + RLS + Edge Functions in Deno/TS). Never local Docker database.
  - Dev project: **`wigglepace-dev`** (Free plan, `$0`, region `us-east-1`). Redirect URLs: `wigglepace://**` and `http://localhost:8081/**`.
  - Prod project (at M5): **`wigglepace-prod`** (Pro plan, `$25/mo`, `us-east-1`, separate org).
- **Auth:** Supabase Auth — 6-digit email OTP (`signInWithOtp` / `verifyOtp`, `detectSessionInUrl: false`, `AppState`-driven `startAutoRefresh`/`stopAutoRefresh`), plus 1 quiet password link for the Google Play reviewer demo account.
- **Payments:** Google Play Billing via RevenueCat (`react-native-purchases`). Test Store key in Expo Go (`ExecutionEnvironment.StoreClient`), License Testing in closed beta, live in Production. No Paddle inside app.
- **Email:** Resend SMTP (Free 3,000/mo, 100/day) hooked to Supabase Auth.
- **Builds & hosting:** Expo Build / Submit / Update (Free tier) + Cloudflare Pages (Free static hosting for companion site and 4 search articles).
- **Analytics (no third-party tracker):** Google Play Console Acquisition + 1 first-party parent-gated attribution question. Zero ad/analytics tracking SDKs for Google Play Families Policy compliance.
- **Error monitoring (user picked 2026-12-28):** Sentry (`@sentry/react-native`) configured with `sendDefaultPii: false`, IP masking, and `beforeSend` PII scrubber (guarded for Expo Go/web), paired with Google Play Android Vitals. Developer Free tier ($0, ≤5K errors/mo); requires Play Data Safety disclosure.
- **Testing:** Jest (`jest-expo`), React Native Testing Library, Playwright + axe on Expo web export, Expo Go + 3 Android builds (M1, M2, M5).

## Rejected alternatives
- **Native Kotlin/Swift or Flutter:** Outside standing Expo Android-first rule (and no Mac here).
- **Paddle inside app:** Violates Google Play digital-goods policy.
- **Firebase Firestore:** Weaker relational ownership/RLS compared to Postgres.
- **PostHog / Mixpanel / Firebase Analytics:** Third-party SDKs raise Play Families Policy, `AD_ID`, and Data Safety review friction.
- **Default Sentry / Bugsnag:** Risks sending device identifiers or IP addresses in a child-facing app.
- **Magic links / Google Sign-In in V1:** Magic links break often on Android mail scanners; OAuth adds Families scrutiny.
- **Local Docker DB / self-hosted Gradle:** Never used; Supabase Cloud + Expo Cloud replace both.
