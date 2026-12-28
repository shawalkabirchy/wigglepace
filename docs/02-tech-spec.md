# WigglePace: Technical specification
> Status: Approved 2026-12-28

## 1. Overview
WigglePace is an Android-first, offline-first visual routine timer built with Expo (React Native, TypeScript, Expo Router) for parents of ADHD and time-blind children ages 5–10. It calculates backward from a hard door or bedtime deadline and runs a deterministic, zero-network Bonus-Time Bank + Calm Auto-Replan engine on a shared kitchen-counter device (up to 3 children in V1). Optional cloud backup, 6-digit email OTP sign-in, server-verified Google Play Billing entitlements, minimum-version gating, and web/in-app account deletion run through Supabase Cloud and RevenueCat with zero secrets embedded in the client. A static companion website serves marketing articles, privacy/terms pages, support contact, and web account deletion. Full product requirements live in [01-prd.md](01-prd.md); launch channels and companion articles live in [marketing-plan.md](marketing-plan.md).

## 2. Requirements that shape the tech
- **Offline-first daily use (`F-02`, `F-03`, `F-09`):** Morning, afternoon, and bedtime runs must start, tick, replan, chime, speak, and finish cleanly in Airplane Mode with zero network calls and no forced account creation.
- **Auth model (`F-09`, `F-11`, `F-13`):** Optional parent-only email verification via a 6-digit one-time code (no magic links, which break reliably on Android mail apps). One quiet password sign-in link exists solely for the single Google Play reviewer demo account. All account actions sit behind the Parent Math Gate.
- **Tenancy (`F-04`, `F-09`):** Household-scoped single shared device in V1 (one parent account owns one family, up to 3 child profiles, routines, and run logs). Carrying a family identifier from day one prepares V3 co-parent sharing.
- **Real-time (`F-02`, `F-04`):** Zero server real-time needed in V1. Live replanning and sibling switching happen entirely in memory on-device within 100 ms / 150 ms.
- **Background work & reminders (`F-10`):** No server cron or heavy background workers in V1. Morning start reminders use local device notifications (`SCHEDULE_EXACT_ALARM` only when explicitly granted by the parent on Android 14+, falling back cleanly to inexact scheduling). The Android manifest must never declare `USE_EXACT_ALARM`, `USE_FULL_SCREEN_INTENT`, or `AD_ID`.
- **File uploads:** None in V1. Built-in vector icons and avatars keep the app fast, offline-safe, and free of camera/storage permissions and extra Families review scrutiny.
- **Email (`F-09`, `F-13`):** Transactional 6-digit OTP emails (and optional deletion confirmations) only. Marketing waitlist emails remain outside the app until Launch Day.
- **Search & AI:** None inside the app in V1. No LLM or per-run external API calls.
- **SEO & marketing needs (`F-14`, marketing plan):** Static companion website serving the landing page, interactive sock-stall demo, 4 search articles (`morning routine timer for kids`, `adhd morning routine for kids`, `how to get kids ready for school without yelling`, `happy kids timer alternative`), Families-compliant privacy policy, terms, support contact, and web account deletion. Campaign attribution relies on tagged Google Play URLs read in Play Console plus an optional 1-tap "How did you hear about us?" question behind the parent gate.
- **Scale:** Year-1 Android target is ~85–110 active paying families (~242–250 installs/week) with ~97–99% staying free/local-only; V2 adds iPhone toward ~264 paying families and ~1,000+ monthly active families.
- **Compliance & accessibility (`F-11`, `F-12`, `F-13`, `F-15`):** Google Play Families Policy (zero ads, zero behavioral/ad tracking SDKs, zero child PII, parent math gate before purchases/settings/external links, `AD_ID` stripped from manifest), Google Play Billing exclusively for subscriptions, in-app + web account deletion, 48dp+ touch targets, 200% font-scale safety, light/dark calm themes, and icon + text + shape (never color alone).

## 3. Stack
The core phone framework, cloud backend, billing provider, and build pipeline are settled by standing platform rules (Expo Android-first, Supabase Cloud, RevenueCat). Analytics and error monitoring are the remaining open choice and are summarized below for approval. Current capabilities were verified against Context7 official docs and vendor pricing pages on **2026-12-28**.

| Layer | Choice | Why | Rejected alternatives |
|---|---|---|---|
| **Mobile app framework** | Expo SDK 58 (React Native, TypeScript, Expo Router) | Settled Android-first rule; ships fast from Windows with Expo Go preview on phone, file-based routing, and web export for automated Playwright/axe checks. Verified current stable SDK 58 (2026-12-28). | Native Kotlin/Swift (no Mac, slower solo); Flutter (outside standing rule). |
| **On-device storage & media** | `expo-sqlite`, `AsyncStorage`, `expo-notifications`, `expo-speech`, `expo-keep-awake` | Fully offline relational storage for routines/runs, session persistence for Supabase Auth, local start reminders with exact-alarm permission check + fallback, gentle spoken transitions, and screen wake lock during runs. All verified in Expo SDK 58 docs (2026-12-28). | Cloud-only reads (breaks Airplane Mode runs); MMKV native module (breaks Expo Go without dev build). |
| **Backend & serverless API** | Supabase Edge Functions (Deno / TypeScript) | Keeps secrets (RevenueCat API key, webhook auth, admin deletion key) completely off the phone; no extra server to host or patch. | Separate Node/Express server (extra bill, auth plumbing, idle maintenance). |
| **Database** | Supabase Cloud (Postgres) | Always-on managed Postgres with row-level security; dev project on Free plan, production on Pro plan. Never local Docker database. | Firebase Firestore (weaker relational integrity and RLS for household ownership); local SQLite only (no cloud restore or server-verified entitlements). |
| **Auth** | Supabase Auth (6-digit email OTP + single reviewer password account) | Context7-verified React Native setup using URL polyfill, `AsyncStorage`, `detectSessionInUrl: false`, and `AppState`-driven `startAutoRefresh`/`stopAutoRefresh`. Avoids Android magic-link failures. | Magic links (frequently broken by Android mail scanners/intents); Google Sign-In (extra OAuth verification and Families scrutiny in V1). |
| **Payments & subscriptions** | Google Play Billing via RevenueCat (`react-native-purchases`) | Settled rule (no Paddle inside mobile app). Handles Play trials, renewals, grace periods, cancellations, Restore Purchases, and Test Store simulation inside Expo Go. Free up to $2,500 MTR. | Raw Play Billing Library (heavy server verification and RTDN boilerplate); Paddle inside app (violates Google Play digital goods rule). |
| **Email (transactional)** | Resend SMTP hooked to Supabase Auth | Free tier covers 3,000 emails/mo (100/day) with clean deliverability for 6-digit OTP codes; trivial SMTP setup in Supabase dashboard. | Supabase built-in emailer (strict rate limits unsuitable for real users); SendGrid/SES (heavier setup/approval overhead). |
| **File storage** | None in V1 (Supabase Storage deferred to V2 custom photos) | Zero photo uploads in V1 eliminates storage permissions and Families review friction. | Early custom photo uploads (deferred to V2). |
| **Background jobs & cron** | None on server in V1; local device notifications for reminders | All timing runs live on-device. Reminder permissions checked on launch with graceful fallback. | Server push cron (unnecessary cost and complexity for single-device offline mornings). |
| **Builds, updates & hosting** | Expo Build / Submit / Update + Cloudflare Pages (companion static website) | Free Expo tier covers 30 builds/mo (max 15 Android), Expo Submit, and Expo Update up to 1,000 MAUs. Cloudflare Pages hosts the zero-build static website and 4 search articles at $0. | Self-hosted Android Gradle CI (heavy Windows setup); Vercel/Netlify (unneeded build steps for static HTML). |
| **Analytics (Recommended)** | Google Play Console Acquisition + Android Vitals + 1 first-party parent-gated attribution question | Zero third-party tracking SDKs in the APK = cleanest possible Google Play Families Policy approval and Data Safety declaration. | PostHog / Mixpanel / Firebase Analytics (third-party SDKs raise Families Policy, AAID, and Data Safety scrutiny). |
| **Error monitoring (Chosen)** | Sentry (`@sentry/react-native`) with `sendDefaultPii: false`, IP masking, and `beforeSend` PII scrubber + Google Play Android Vitals | Captures JS and native crashes with `requestId` correlation while protecting child privacy: no user email, nickname, or IP attached, and Expo Go guarded cleanly. Play Vitals adds OS-level ANR/wake-lock metrics. | Default Sentry/Bugsnag config (risks transmitting device identifiers, emails, or IP addresses in a Families-listed app). |
| **Testing** | Jest (`jest-expo`) + React Native Testing Library + Playwright & axe on Expo web export | Unit tests verify pure auto-replan math and billing logic; Playwright + axe verify flows, 200% text feel, contrast, and layout on the exported web build; Expo Go + 3 Android builds verify real device behavior. | Manual testing only (easy to regress edge-case replan math or Play compliance). |

## 4. System components
- **Routine & Template Manager (`F-01`, `F-04`, `F-07`):** Creates, edits, reorders, and validates routines, Must-Do/Bonus steps, `minMinutes` floors, starter templates, and up to 3 child profiles. Computes backward `startTime` immediately on edit. Talks to the Local Database Layer and Sync Coordinator.
- **Bonus-Time Auto-Replan Engine (`F-02`, `F-05`, `F-06`):** Pure, side-effect-free TypeScript scheduling engine. Accepts target time, current timestamp, remaining steps, and optional mid-morning adjustments; outputs adjusted step durations, Bonus Bank surplus/deficit, calm status copy, and projected finish time in under 1 ms. Shared by the live runner, onboarding sock-stall preview, and automated tests.
- **Kid Visual Runner & Audio Layer (`F-03`, `F-04`, `F-06`, `F-15`):** Shared-screen UI rendering one giant active step, shrinking progress shape, Bonus Bank bar, Up Next chip, sibling switcher (Pro), calm completion celebration, screen wake lock, gentle bell chime, and on-device text-to-speech. Never performs network requests during a run.
- **Parent Math Gate & Guardrails (`F-11`, `F-15`):** Generates randomized arithmetic prompts blocking entry to the Routine Editor, Mid-Morning Quick-Adjust sheet, Paywall, Settings, Account actions, and external links. Centralizes calm accessibility rules and removes prohibited permissions from the build manifest.
- **Local Database Layer (`F-01`, `F-04`, `F-06`, `F-08`, `F-09`):** `expo-sqlite` wrapper storing families, children, routines, steps, active run snapshots, completed run logs, free-run counter, cached entitlement state, and pending sync queue. Provides instant reads/writes offline.
- **Sync Coordinator (`F-09`, `F-14`):** Optional background sync triggered when the parent signs in and the app is online/foregrounded. Pushes local mutations (throttled and batched), pulls newer cloud routines using newest `updatedAt` wins per routine, and fetches the public minimum-version value at launch.
- **Notification Scheduler (`F-10`):** Wraps `expo-notifications` with a pre-permission primer, checks `getExactAlarmPermissionsAsync()` on launch (since Android 14+ denies exact alarms by default and revoking restarts the app), offers `requestExactAlarmPermissionsAsync()` when enabled, and falls back gracefully to inexact weekday reminders.
- **Purchases & Entitlement Bridge (`F-08`, `F-12`):** Abstracted interface with a native RevenueCat implementation (loaded only outside Expo Go; Test Store key inside Expo Go, Android key in builds) and a web stub twin so the exported web build runs without a store. Queries cached server-verified entitlements and triggers `purchasePackage` / `restorePurchases` inside the parent-gated paywall.
- **Supabase Auth Client (`F-09`, `F-11`, `F-13`):** Manages optional 6-digit email OTP sign-in (`signInWithOtp` / `verifyOtp`), the quiet reviewer password sign-in, session storage via `AsyncStorage`, and `AppState` token auto-refresh toggling.
- **Edge Function: Billing Webhook & Sync (`F-12`):** Verifies RevenueCat webhook authorization headers, records each webhook event ID once (idempotency), queries RevenueCat's REST API for the authoritative customer subscription state, and updates the family's entitlement record in Postgres.
- **Edge Function: Account Deletion (`F-13`):** Deletes the authenticated parent's auth user and cascades removal of all cloud rows belonging to their family; also accepts verified web deletion requests initiated from the companion website.
- **Companion Static Website (`F-13`, `F-14`):** Zero-build static HTML/CSS/JS site on Cloudflare Pages hosting the landing page, interactive sock-stall demo, 4 search articles, Families-compliant privacy policy, terms of service, support email, and web account deletion page.

## 5. Data model (in words)
Every synced entity carries a `family_id` (derived from the parent's household) and timestamps so V3 multi-device co-parent access slots in without rewriting tables. Local-only installs generate a random local UUID for `family_id` and keep all rows on-device until the parent opts into cloud sync.

- **Family:** Owned by the single parent account (nullable locally before sign-in). Key fields: `family_id`, `owner_user_id`, `free_replan_runs_used` (integer 0–3, persisted across restarts), `total_mornings_completed` (cumulative stars, never resets), `acquisition_source` (optional 1-tap survey answer), `timezone`, `created_at`, `updated_at`. Hard-deleted on account deletion.
- **Child Profile:** Owned by Family (1 on Free, up to 3 on Family Pro). Key fields: `child_id`, `family_id`, `nickname` (1–15 chars, no last name, no birthdate, no school, no photo), `avatar_key` (built-in icon), `color_token` (calming palette accent), `sort_order`, `updated_at`, `deleted_at` (soft-deleted so offline deletes propagate cleanly on sync).
- **Routine:** Owned by Family and linked to a Child Profile. Key fields: `routine_id`, `family_id`, `child_id`, `name`, `routine_type` (Morning, Afternoon, or Bedtime), `target_time_local` (HH:MM wall clock), `days_of_week`, `reminder_enabled`, `reminder_lead_minutes`, `is_starter_template`, `updated_at`, `deleted_at` (soft-deleted for sync reconciliation).
- **Routine Step:** Owned by Routine (and carries `family_id`). Key fields: `step_id`, `routine_id`, `family_id`, `title` (1–30 chars), `icon_key` (built-in icon), `step_kind` (Must-Do or Bonus), `planned_minutes` (integer ≥1), `min_minutes` (integer 1..planned_minutes), `sort_order`, `updated_at`. Replaced or soft-deleted alongside routine edits.
- **Active Run Snapshot (local-only in V1):** Never synced mid-morning. Key fields: `run_id`, `routine_id`, `child_id`, `started_at`, `target_timestamp_today`, `current_step_index`, `adjusted_step_states`, `paused_bonus_seconds`, `override_notes` (late wake-up, +2/+5 min, skipped step IDs, changed leave time today). Ensures app restarts never lose an active morning run and saved templates stay untouched. Cleared once finalized into a Completed Run Log.
- **Completed Run Log:** Owned by Family (and Child/Routine references). Key fields: `run_id`, `family_id`, `child_id`, `routine_id`, `routine_type`, `started_at`, `completed_at`, `target_timestamp`, `bonus_minutes_kept`, `minutes_past_target`, `used_auto_replan` (boolean), `step_outcomes` (compact planned vs. actual seconds array per step), `updated_at`. Hard-deleted on account deletion or local reset.
- **Entitlement (server-authoritative, cached locally):** Owned by Family. Key fields: `family_id`, `plan_tier` (free or family_pro), `product_id` (`wigglepace_pro_monthly` or `wigglepace_pro_annual`), `status` (active, trial, grace_period, account_hold, cancelled, expired), `expires_at`, `store` (google_play), `revenuecat_app_user_id`, `last_verified_at`. **Never writable by the client**; written exclusively by the Billing Edge Function.
- **Billing Webhook Event (server-only audit & idempotency):** Key fields: `event_id` (unique from RevenueCat), `event_type`, `app_user_id`, `received_at`, `processed_at`, `processing_status`. Never exposed to clients; retained for billing dispute/audit reconciliation (anonymized on user deletion).
- **App Config (public read-only):** Single row holding `min_supported_version_android`, `latest_version_android`, `play_store_url`, and `maintenance_note`. Never contains secrets or user data.

## 6. Key flows
1. **First run → 2-minute onboarding → first stall preview (`F-01`, `F-02`, `F-07`, `F-11`):** User opens app → checks minimum version in background if online (non-blocking if offline) → picks starter template and child nickname → sets weekday "Out the Door" time → picks 1 Bonus step (default 10-min Cartoons) → taps "Try a 10-min sock stall" → pure replan engine visibly trims Bonus minutes in real time then resets → lands on Today's Routines card with zero sign-up required. If the user closes early, onboarding draft stays in local storage so they resume cleanly.
2. **Core morning loop (`F-02`, `F-03`, `F-04`, `F-05`, `F-06`):** Parent or child taps Start → active run snapshot saves locally → screen stays awake → optional soft bell/TTS announces step 1 → every 1 second (and <100 ms after any button tap), the engine computes slack against `target_time_local` → Bonus trims last-to-first when behind, banks back when early, and compresses Must-Do down to `min_minutes` if slack goes negative (calm amber, never red) → siblings tap their avatar chip to switch views (<150 ms) without affecting others → parent opens Math Gate for Mid-Morning Quick-Adjust (late wake-up, +2/+5 min, skip today, shift target time today) → final "All Done!" writes a Completed Run Log, increments cumulative stars and (if Free) increments `free_replan_runs_used`, and shows the calm finish summary with optional parent planned-vs-actual breakdown. If the app crashes or is killed mid-run, relaunching restores the active snapshot instantly against wall-clock time.
3. **Optional parent account sync (`F-09`, `F-11`, `F-13`):** Behind Math Gate → Settings → Back Up & Sync → parent enters email → Supabase sends 6-digit OTP via Resend → parent types 6 digits → client calls `verifyOtp` → Sync Coordinator uploads local family/children/routines/run logs (rate-limited) and binds `revenuecat_app_user_id` to the Supabase user ID. On failure (offline, expired code, rate limit), local data stays completely intact and a calm retry message appears.
4. **Paywall → purchase → webhook → access granted (`F-08`, `F-11`, `F-12`):** On Run #4 (or adding child #2 / Bedtime routine), Math Gate unlocks Family Pro paywall showing localized Play price, 7-day annual trial terms, renewal/cancel instructions, and Restore Purchases → parent picks Annual or Monthly → RevenueCat triggers Google Play Billing sheet → Play confirms → client refreshes status and waits briefly while RevenueCat delivers webhook to the Billing Edge Function → Edge Function verifies header, deduplicates event ID, fetches authoritative subscriber state from RevenueCat API, updates Entitlement row → client sees `family_pro` active and unlocks unlimited runs, 3 kids, and all routine types. If the webhook lags by a few seconds, the client shows "Confirming with Google Play…" with an automatic retry and a direct "Restore Purchases" check (also callable via the server sync endpoint). If Google Play cancels or fails, the user stays on the clean Free fallback (1 child + 1 basic fixed countdown routine) with all data preserved.
5. **Plan change and cancel (`F-12`):** Parent opens Math Gate → Settings → Manage Subscription → opens Google Play Subscriptions directly (no in-app fake cancel buttons). When Play changes or cancels a plan, RevenueCat fires `PRODUCT_CHANGE` or `CANCELLATION`; the Entitlement stays active through the paid period end (`expires_at`), then transitions to `expired` upon `EXPIRATION` and falls back cleanly to Free without deleting data.
6. **Failed payment / grace period (`F-12`):** When a renewal fails, RevenueCat fires `BILLING_ISSUE`. The Billing Edge Function marks Entitlement as `grace_period` (keeps Pro working while Google retries) or `account_hold` (pauses Pro access calmly). A non-alarming banner appears behind the parent gate in Settings with a direct link to fix payment in Google Play.
7. **Account deletion (`F-13`):**
   - *In-app:* Parent passes Math Gate → Settings → "Delete Account & Cloud Data" → reads exact summary of what is removed → confirms → calls Account Deletion Edge Function → removes auth user, cascades family/child/routine/run/entitlement cloud rows, anonymizes webhook audit link, and wipes local session. Local-only users can tap "Reset Local Data" to wipe on-device SQLite immediately.
   - *Web:* Parent visits the Account Deletion page on the companion website → enters email → receives a 6-digit OTP verification (or one-time confirmation flow) → triggers the same Account Deletion Edge Function without needing the app installed.

## 7. API surface
All daily routine actions are local on-device calls. The cloud surface is intentionally tiny:

- **Supabase Auth OTP Request & Verify** — callable by anonymous client (rate-limited: **max 5 OTP requests/hour per email/account**); sends and validates the 6-digit parent email code; returns session tokens; calling twice replaces the prior pending code safely.
- **Supabase Auth Reviewer Password Sign-In** — callable only via the quiet password link for the single pre-seeded Google Play reviewer demo account; standard rate limits apply; returns session tokens.
- **Cloud Sync (RLS-protected Supabase table reads/writes)** — callable only by authenticated parent matching `family_id` (enforced limit: **max 100 cloud-sync writes/day per account** via lightweight trigger/counter check); upserts/fetches children, routines, steps, run logs, and non-sensitive family fields (`acquisition_source`, `total_mornings_completed`). Never allowed to modify `entitlements` or `free_replan_runs_used` downward. Idempotent by client-generated UUID + newest `updated_at` wins.
- **Public App Config Read** — callable by anonymous or signed-in clients at startup; returns `min_supported_version_android`, `latest_version_android`, and `play_store_url`. Completely safe to call repeatedly or cache locally.
- **Billing Webhook Receiver (Edge Function, `verify_jwt = false`)** — callable only by RevenueCat with a matching shared secret Authorization header; checks header, inserts `event_id` into Billing Webhook Event table (ignores duplicates returning HTTP 200), fetches current subscriber entitlements from RevenueCat REST API, and upserts the Entitlement row. Safe under retries and out-of-order delivery.
- **Sync Entitlement Now (Edge Function, authenticated)** — callable by signed-in parent after purchase or "Restore Purchases"; fetches authoritative state from RevenueCat REST API for that user's Supabase ID and updates the Entitlement row; returns current verified status. Safe to call repeatedly (short per-user cooldown).
- **Delete Account (Edge Function, authenticated or verified web OTP)** — callable by the owning parent only; deletes the parent's Supabase Auth user and cascades all cloud rows (anonymizing billing audit IDs); returns confirmation. Calling again after deletion returns a clean "already deleted" success/not-found without leaking data.

## 8. Integrations
Approval statuses and pricing verified from vendor documentation and pricing pages on **2026-12-28**.

| Service | For (F-NN) | How | Who approves us, how long, cost | When it's down | When it answers twice or late |
|---|---|---|---|---|---|
| **Google Play Store & Billing** | `F-08`, `F-12`, `F-14`, `F-15` | Store distribution, subscriptions, Android Vitals, Families review | Google Play ID check (days) + **12 testers × 14 days closed test** + Families Policy review (2–7 days). **$25 once**, then **15%** subscription fee. | Existing installs run offline; purchase/restore shows calm retry. | RevenueCat handles Play RTDN retries; Entitlement row is overwritten by authoritative fetch. |
| **RevenueCat** | `F-08`, `F-12` | `react-native-purchases` SDK + webhooks + REST API verification | Self-serve signup; instant approval. **$0** up to **$2,500 MTR**, then **1%** of tracked revenue. | Cached verified Entitlement keeps active Pro working temporarily; new purchases defer until back. | Webhook event ID stored uniquely; authoritative REST fetch makes out-of-order delivery safe. |
| **Supabase Cloud** | `F-09`, `F-12`, `F-13`, `F-14` | Postgres, Auth (OTP), Edge Functions | Self-serve signup; instant. Free dev (**$0**, pauses after 1 wk idle); Pro prod (**$25/mo**). | All daily routines keep running offline from `expo-sqlite`. | UUID upserts + newest `updated_at` wins keep repeated syncs idempotent. |
| **Resend (SMTP)** | `F-09`, `F-13` | Custom SMTP in Supabase Auth for 6-digit OTP emails | Self-serve + DNS domain verification (SPF/DKIM, minutes–hours). Free (**$0**, 3,000 emails/mo, 100/day). | Sign-in/deletion email shows calm retry; offline routines unaffected. | Supabase replaces previous OTP code cleanly; rate limit prevents email storms. |
| **Expo Cloud (Build / Submit / Update)** | `F-14`, releases | Managed cloud builds, Play submission, compatible JS updates | Self-serve signup; instant. Free (**$0**, 30 builds/mo max 15 Android, 1,000 Update MAUs). | Shipped APKs run standalone with zero Expo runtime dependency. | Fingerprint `runtimeVersion` ensures late OTA updates only hit compatible binaries. |
| **Cloudflare Pages** | `F-13`, `F-14`, marketing plan | Hosts static companion website, 4 search articles, legal & web deletion pages | Self-serve signup; instant. Free (**$0** static hosting). | Mobile app runs unaffected (links retry politely). | Immutable static deploys; safe rollback. |
| **Sentry** | `F-11`, `F-15` (crash diagnostics) | `@sentry/react-native` with `sendDefaultPii: false`, IP masking, and `beforeSend` PII scrubber (disabled/safe-guarded in Expo Go and web) | Self-serve signup; instant. Developer Free (**$0**, up to 5,000 errors/mo). Requires Google Play Data Safety disclosure. | Offline routines run unaffected; SDK buffers briefly and drops cleanly if offline. | Server-side event fingerprinting deduplicates duplicate/late crash reports. |

## 9. Payments and access (Google Play Billing via RevenueCat)
All in-app digital subscriptions use **Google Play Billing via RevenueCat**. No Paddle checkout exists inside the mobile app.

- **Catalog products (Google Play Console → RevenueCat Offering `default`):**
  - `wigglepace_pro_monthly`: **$7.99/month** auto-renewing base plan (no trial, charges immediately).
  - `wigglepace_pro_annual`: **$49.99/year** auto-renewing base plan with a **7-day free trial** eligibility offer.
  - **Founding Family offer (First 10 families):** **$33.99/year** (one-third off) delivered via single-use Google Play promo codes / introductory offer on Production Launch Day 1.
- **Purchase & verification model:**
  - RevenueCat is configured with the Supabase user ID as `appUserID` (for signed-in parents) or an anonymous RevenueCat ID linked upon optional sign-in/alias via `Restore Purchases`.
  - To satisfy Google Play Families Policy, `deviceIdentifierCollectionMode` is restricted so no advertising IDs (`AD_ID`/AAID) are ever collected, and `entitlementVerificationMode` is enabled.
  - Entitlement name: `family_pro`. Access is derived on the server from RevenueCat's authoritative state and mirrored into the `entitlements` table—never trusted from arbitrary client booleans. Offline devices honor their last verified `entitlements` record up to `expires_at` (plus Play grace period when applicable).
- **Webhook events handled (`verify_jwt = false` + shared secret header):**
  - `INITIAL_PURCHASE` — grants `family_pro` (`trial` or `active`) and records product + expiry.
  - `RENEWAL` — extends `expires_at` and resets status to `active`.
  - `CANCELLATION` — marks `cancelled` (keeps access active until `expires_at`).
  - `UNCANCELLATION` — restores status to `active`.
  - `BILLING_ISSUE` — marks `grace_period` (keeps Pro during Play retry window) or `account_hold` (suspends Pro cleanly with parent-gated fix-payment banner).
  - `EXPIRATION` — moves plan back to `free` fallback (1 child + 1 basic fixed countdown routine; data preserved).
  - `PRODUCT_CHANGE` — updates `product_id` and expiry across monthly ↔ annual switches.
- **Test vs. live environments:**
  - **Expo Go:** Uses RevenueCat's **Test Store** public key (real Play Billing throws inside Expo Go; chosen dynamically via `ExecutionEnvironment.StoreClient`).
  - **Closed testing / M2 build:** Uses Google Play **License Testing** Gmail accounts (test cards only, no real charges).
  - **Production:** Live Play Billing connected after the 14-day closed test and Production access approval.

## 10. Security and privacy approach
Detailed row-level policies, schema constraints, and threat checks are designed in Phase 5. Key V1 commitments:
- **Authentication & sessions:** Optional 6-digit email OTP (`signInWithOtp` / `verifyOtp`) with `detectSessionInUrl: false`, session persisted in `AsyncStorage`, auto-refresh active only while foregrounded (`AppState`), plus one reviewer password account.
- **Access control:** Supabase Row Level Security enforces strict `owner_user_id` → `family_id` isolation on every synced table. Clients can never write `entitlements`, `billing_webhook_events`, or `app_config`.
- **Secrets handling:** Every `EXPO_PUBLIC_` variable is treated as public (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY`, `EXPO_PUBLIC_SENTRY_DSN`). Privileged keys (`SUPABASE_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH`, `REVENUECAT_API_KEY`) live strictly in Supabase Edge Function secrets and never enter git or the APK.
- **Google Play Families Policy & child privacy (`F-11`):**
  - Zero ads, zero ad SDKs, zero behavioral tracking, zero third-party analytics SDKs.
  - **Sentry privacy-first guardrails:** `sendDefaultPii: false`, IP masking enabled in Sentry project settings, and a `beforeSend` scrubber stripping `event.user`, emails, tokens, and child nicknames before anything leaves the device. Disclosed accurately in Google Play's Data Safety form.
  - Android manifest explicitly strips `AD_ID` (`tools:node="remove"`), and forbids `USE_EXACT_ALARM` and `USE_FULL_SCREEN_INTENT`.
  - Child records hold **first name/nickname + built-in avatar icon only**—no birthdate, photo, school, voice recording, or location.
  - Randomized Parent Math Gate guards editor, quick-adjust, paywall, settings, account sign-in/deletion, and external URLs.
  - Minimal personal data stored: parent email (only if opting into sync/web deletion) and anonymous family routine metrics.

## 11. Performance and scale
- **Targets:**
  - Auto-replan recalculation (`F-02`): **<100 ms** budget (**0.17 ms** measured in spike).
  - Sibling tab switch (`F-04`): **<150 ms** on mid-range Android devices.
  - Cold start to Today's Routines (offline): **<2.0 s**.
  - Cloud sync / Edge Function response: **<500 ms** p95 (never blocks the morning runner).
- **Busiest queries:**
  1. Load today's routines and steps for active child (local SQLite, indexed by `child_id` + `sort_order`).
  2. Restore active run snapshot on app open/resume (local SQLite primary key lookup).
  3. Fetch completed run summaries for parent history view (local SQLite indexed by `completed_at` desc).
  4. Pull synced routines updated since last sync timestamp (Postgres indexed by `family_id`, `updated_at`).
  5. Read current family entitlement record (Postgres primary key `family_id`).
  6. Fetch public minimum-version row at app start (single cached row).
  7. Look up webhook `event_id` for idempotency (Postgres unique index).
- **24-month size estimate (against Supabase quotas checked 2026-12-28):**
  - At the Year-1/V2 blended growth band, assuming ~764 synced families (paying + free opted into backup) × 45 completed runs/month × 24 months ≈ **825,120 run log rows**.
  - At ~200 bytes/row (including compact JSON step outcomes and indexes) ≈ **~165 MB** total—comfortably under **Supabase Free dev (500 MB)** and using ~2% of **Supabase Pro prod (8 GB)**.
  - Routines, steps, children, and entitlements add <10 MB total. User-uploaded files: **0 MB** in V1.
  - Outgoing egress stays well under Free (5 GB/mo) and Pro (250 GB/mo) limits because all daily runs read locally.

## 12. Observability
- **Crash & stability monitoring:** **Sentry (`@sentry/react-native`)** configured with `sendDefaultPii: false`, IP masking, and `beforeSend` PII scrubbing (capturing `requestId` tags to correlate client errors with server calls), paired with Google Play **Android Vitals** (crash rate, ANR rate, wake-lock usage, battery impact) monitored weekly post-launch. Zero ad or product-analytics tracking SDKs inside the APK.
- **Structured Edge Function logs:** Supabase Function logs capture webhook event ID, event type, HTTP status, and duration—never parent emails, tokens, or child nicknames.
- **Product metrics mapped to PRD §6 (without third-party trackers):**
  - *Installs, listing conversion, search vs. referral:* Google Play Console Acquisition reports + tagged campaign URLs.
  - *Trial starts, trial→paid, renewal/churn, grace-period billing issues:* RevenueCat dashboard.
  - *Activation (≥1 completed auto-replan run in 48h), weekly completed on-time routines, Day-14 retention:* Computed from synced `completed_run_logs` aggregates (anonymous family counts) for opted-in families + qualitative checks during closed testing and first-ten check-ins.
  - *Acquisition channel:* Optional 1-tap question behind parent gate saved as `acquisition_source` enum.

## 13. Testing strategy
- **Unit tests (Jest / `jest-expo`):** Pure Bonus-Time auto-replan engine (every edge case from `F-02`: on-time, ahead, late start, mid-step overrun, Bonus trim order, early recovery, zero-bonus, `minMinutes` floor clamping, past-target overflow, +10m leave shift), Parent Math Gate generator/checker, free-run counter rules, sync conflict merge (`updated_at` wins), and RevenueCat webhook/entitlement state mapping logic.
- **Component & integration tests (React Native Testing Library + Edge Function tests):** Routine editor validation (`F-01`), sibling switcher independence (`F-04`), quick-adjust leaving saved templates intact (`F-05`), offline fallback and reviewer password path (`F-09`), Edge Function webhook signature check, duplicate event ID rejection, and account deletion cascade tested against Supabase dev project.
- **Web export E2E & accessibility checks (Playwright + axe):** Runs at 390×844 against the static Expo web export: complete onboarding + 10-min sock-stall preview, start/finish routine, Math Gate protection, paywall disclosure completeness, settings/deletion screens, contrast ratios, ≥48dp tap targets, and zero clipping at scaled text.
- **Real-device & store checks (Expo Go + 3 planned Android builds):** Expo Go validates touch feel, wake lock, soft bell chime, TTS, and simulated Test Store paywall after each UI task. Three real Android APK/AAB builds (after M1, after M2, and M5) verify offline Airplane Mode, `SCHEDULE_EXACT_ALARM` grant/revoke/fallback, Google Play License Testing purchases/cancels, and a final merged-manifest / network-traffic audit verifying zero `AD_ID`, zero `USE_EXACT_ALARM`, and zero unauthorized child-data calls.
- **Done bar for every code task:** Pure logic & affected Edge Function unit tests green, typecheck and lint clean, Playwright/axe pass for UI changes, and real-device check logged before calling a milestone complete.

## 14. Environments
**No local database or Docker is used anywhere.** All cloud testing uses Supabase Cloud directly.

| Environment | App build & store | Supabase Cloud project | RevenueCat & Email | Purpose |
|---|---|---|---|---|
| **Local / Expo Go** | `expo start --go` on developer's phone + Expo web export | **`wigglepace-dev`** (Free plan, `$0`, `us-east-1` US East) | RevenueCat Test Store key; Resend Free SMTP (test OTPs) | Fast daily iteration, UI feel, Playwright/axe checks. |
| **Preview / Closed Test** | Expo Build `preview` APK / Play Closed Testing track | **`wigglepace-dev`** (Free plan, `$0`, `us-east-1`) | Google Play License Testing + RevenueCat Android sandbox key; Resend Free | 12-tester / 14-day Play closed test, M1/M2 real-device alarm & billing verification. |
| **Production** | Expo Build `production` AAB on Google Play Production | **`wigglepace-prod`** (Pro plan, `$25/mo`, `us-east-1`, **separate org**, never pauses, 7-day daily backups) | Live Google Play Billing + live RevenueCat webhook + Resend Free (Pro at scale) | Paying families on Google Play. |

- **Supabase dev URL configuration:** Redirect allowlist configured for `wigglepace://**` and `http://localhost:8081/**` (matching mobile scheme and local web preview).
- **V1 Supabase services used:** Postgres (RLS), Auth (Email OTP + 1 reviewer password), Edge Functions (billing webhook, entitlement sync, account deletion). Storage and Realtime are disabled/unused in V1.
- **Setup steps & timing:**
  - *Now (after Phase 2 stop):* Create **Google Play Developer account** ($25 once — start today because identity verification takes days), free **Expo account** (+ install Expo Go on your phone), and **`wigglepace-dev`** on Supabase Free (`us-east-1`).
  - *Wait until M2 (billing task):* RevenueCat account + Play Console product setup + Resend SMTP domain verification.
  - *Wait until M5 (launch):* Separate Supabase org with **`wigglepace-prod`** on Pro ($25/mo).

## 15. Cost estimate
All unit prices were checked from official vendor pricing pages on **2026-12-28** (`unverified` only where noted). Fixed domain/account assumptions match PRD §5/§6 (`wigglepace.app` ~$15/yr ≈ $1.25/mo; Google Play $25 one-time fee excluded from monthly run-rate).

| Service | 0 users (pre-launch) | 100 payers (Year-1 Android) | 1,000 users (~10–25 payers + free or V2 mixed) |
|---|---:|---:|---:|
| **Supabase Cloud** (`wigglepace-dev` Free; `wigglepace-prod` Pro) | $0/mo (Free) | $25.00/mo (Pro) | $25.00/mo (Pro; well inside 8 GB / 250 GB egress) |
| **Expo Cloud** (Build / Submit / Update) | $0/mo (Free) | $0/mo (Free, ≤1,000 Update MAU) | $0–$19.00/mo (Starter only if Update MAU >1,000 or >15 Android builds/mo) |
| **RevenueCat** | $0/mo (Free <$2,500 MTR) | $0/mo (~$393–$465 MTR) | $0/mo until >$2,500 MTR (then 1% tracked revenue) |
| **Resend (OTP email)** | $0/mo (Free ≤3,000/mo) | $0/mo (Free) | $0/mo (Free; Pro $20/mo only past 3,000 OTP emails/mo) |
| **Cloudflare Pages (companion site)** | $0/mo (Free) | $0/mo (Free) | $0/mo (Free) |
| **Sentry (error monitoring)** | $0/mo (Developer Free ≤5K errors/mo) | $0/mo (Developer Free) | $0/mo (Developer Free; Team $26/mo only past 5K errors/mo) |
| **Domain (`wigglepace.app`, ~$15/yr)** | $1.25/mo | $1.25/mo | $1.25/mo |
| **Total estimated monthly bill** | **$1.25/mo** *(+$25 Play once)* | **$26.25/mo** *(PRD model reserves $35/mo)* | **$26.25–$45.25/mo** |

### What one customer costs
Verified with `user-cost.mjs` on **2026-12-28** using blended monthly gross price `$4.65` (65% annual at $49.99/yr + 35% monthly at $7.99/mo), 15% Google Play fee, and `$35/mo` conservative fixed reserve:
- **Usage inputs:**
  - *OTP email (Resend):* `$0.0009` each (`assumption`, effective rate above free tier) — normal customer `1/mo`, heavy `4/mo`, free user `0.2/mo`.
  - *Cloud sync (Supabase incremental):* `$0.0005` per sync batch (`assumption`) — normal customer `2/mo`, heavy `10/mo`, free user `0.1/mo`.
- **Output (`user-cost.mjs`):**
  - **Verdict: `HEALTHY`**
  - Left after Play store fee: **`$3.92/mo`**
  - Normal customer variable cost: **`$0.0019/mo`** (leaves **`$3.89/mo`**)
  - Heavy customer variable cost: **`$0.0086/mo`** (leaves **`$3.89/mo`**)
  - 99 free users carried per 1 payer: **`$0.0228/mo`** total
  - Payers needed to cover `$35/mo` fixed: **`9` paying families**
- **Guardrail limit added to protect margins:** Enforce server-side limits of **max 100 cloud-sync writes/day** and **max 5 OTP requests/hour** per account so no runaway script or abuse loop can inflate Resend or Supabase usage. Because variable cost ($0.0019/mo) is even lower than the `$0.05/mo` placeholder used in the PRD/marketing `reach.mjs` runs, the Year-1 Android goal ($381/mo at 106 payers) holds with margin to spare.

## 16. Ready for later versions
Small choices made today so V2 and V3 slot in cleanly without rewrites:
- **`family_id` on every owned table from day one (`F-04`, `F-09`):** V3 co-parent invites and live two-device sync simply add a `family_members` join table and Realtime subscription—no primary-key migration or ownership rewrite needed.
- **Pure, platform-agnostic auto-replan engine (`F-02`):** Zero React Native or SQLite imports inside the scheduling logic, so V2 iPhone, Android/iOS home-screen widgets, and Evening Prep (+5 bonus min carryover) reuse the exact same math untouched.
- **Nullable `photo_uri` readiness & `icon_key` convention (`F-01`):** Step records render from built-in icons today and leave room for an optional local-only `photo_uri` field in V2 without breaking older cloud payloads.
- **Cross-platform RevenueCat abstraction (`F-12`):** Keeping billing behind a platform interface lets V2 iPhone drop in an Apple App Store key and offering ID alongside Google Play with minimal app code changes.
- **Expo managed workflow (`F-14`):** Moving to iPhone in V2 requires only Apple Developer ($99/yr), a physical test iPhone, and cloud Expo Builds—no Mac required for JS/TS development.
- **Soft deletes (`deleted_at`) + UUID keys on synced entities (`F-09`):** Prevents ghost routines from resurrecting when V3 introduces true multi-device concurrent edits.

## 17. Technical risks

| What could fail | How it was tried, when | Result against the bar | If it fails after all |
|---|---|---|---|
| **Bonus-Time auto-replan math edge cases (`F-02`)** | Throwaway Node spike run **2026-12-28** across 20 realistic morning scenarios (on-time, early, 3m/7m/10m/12m/15m/20m/25m stalls, past door time, early recovery, zero-bonus, rigid `minMinutes`, 1-min step, all done, odd-second stalls, +10m leave shift). | **Passed: 20/20 passed, max 0.17 ms** (bar: 20/20 right, <5 ms each). | Pure logic will also run inside Jest on every change; clamp display strings gracefully if negative edge cases surface. |
| **Android 14+ exact-alarm reminder denial/revocation (`F-10`)** | Verified in Expo Notifications SDK 58 docs (Context7, **2026-12-28**); not yet tested on physical Android 14+ APK (*needs M1/M2 build*). | **Docs confirmed:** `SCHEDULE_EXACT_ALARM` denied by default; `delivery: 'alarmClock'` falls back to `'bestEffort'`; revoking restarts app. Physical device test open. | Fall back cleanly to standard inexact notification + clear parent guidance; never add forbidden `USE_EXACT_ALARM`. |
| **Google Play Families Policy / SDK network audit (`F-11`, `F-12`)** | Docs checked **2026-12-28**; zero ad/tracking SDKs chosen, `AD_ID` stripped, `deviceIdentifierCollectionMode` restricted, Sentry set to `sendDefaultPii: false` with IP masking and `beforeSend` scrubber. Final APK audit not yet tried (*waits for M2 & M5 builds*). | **Open risk until APK exists:** verify zero AAID/PII outbound traffic from Sentry, RevenueCat, and Supabase inside the compiled APK. | Tighten `beforeSend` / disable optional RevenueCat telemetry / isolate billing initialization strictly behind the Parent Math Gate; update Data Safety form before submission. |
| **12-testers / 14-day closed testing stall** | Calendar gate built into Marketing Plan (**M1 start**); recruiting 20 families via demand test + outreach. | **Open operational risk:** personal accounts post–Nov 2023 cannot publish without 12 continuous testers for 14 days. | Recruit 8+ buffer families (20 total) and check Play Console opt-in count daily during the 14-day clock. |
| **Windows native build / Expo tooling quirks (ninja path length, firewall blocking Expo Go LAN)** | Known Windows constraint documented for Expo builds; mitigated by cloud Expo Builds and `npm run dev -- --tunnel` for Expo Go. | **Not yet run on this repo** (starts in Phase 3 skeleton). | Keep the project directory path short, run Android builds on Expo Cloud (never local Gradle unless forced), and use `--tunnel` when Wi-Fi blocks LAN. |
| **RevenueCat billing inside Expo Go vs. real Play Billing (`F-12`)** | Verified in RevenueCat docs (Context7, **2026-12-28**); Google Play keys throw inside Expo Go. | **Docs confirmed:** must route Expo Go to Test Store key via `ExecutionEnvironment.StoreClient`. Real Play Billing awaits M2 build + License Testing. | Fall back to static simulated paywall inside Expo Go only; test real purchases end-to-end on M2 License Testing APK. |
| **Demand risk: will parents pay $49.99/yr?** | Demand test launched **2026-12-28** (5 parent talks + waitlist page, running until 2027-01-11). | **0 of 5 talks recorded yet.** | If talks push back on $49.99/yr, adjust pricing or narrow wedge before M2 billing setup. |
