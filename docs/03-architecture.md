# WigglePace: Architecture
> Status: Approved 2026-12-28

## 1. Overview
WigglePace is an Android-first, offline-first shared-screen visual routine timer built with **Expo SDK 58** (React Native, TypeScript, Expo Router), backed optionally by **Supabase Cloud** (Postgres + RLS, Auth 6-digit email OTP, Edge Functions), **RevenueCat** (Google Play Billing), **Resend** (transactional OTP email), **Sentry** (`@sentry/react-native` privacy-first crash monitoring), and a zero-build static companion website in `site/` hosted on Cloudflare Pages. Daily morning, afternoon, and bedtime runs execute completely on-device via `expo-sqlite` and a pure TypeScript Bonus-Time auto-replan engine; cloud services handle optional backup/restore, server-verified subscriptions, minimum-version gating, and account deletion. Requirements live in [01-prd.md](01-prd.md) and stack decisions live in [02-tech-spec.md](02-tech-spec.md).

## 2. Context diagram

```mermaid
flowchart LR
  Parent["Parent (ages 5-10 household)"]
  Child["Child (shared kitchen screen)"]
  App["WigglePace Expo App (Android first)"]
  Site["Companion Static Website (site/)"]
  Play["Google Play Store & Billing"]
  RC["RevenueCat API & Webhooks"]
  Supa["Supabase Cloud (Auth, Postgres, Edge Functions)"]
  Resend["Resend SMTP (OTP email)"]
  Sentry["Sentry (sendDefaultPii: false)"]

  Parent --> App
  Child --> App
  Parent --> Site
  App --> Play
  App --> Supa
  App --> RC
  App --> Sentry
  Site --> Supa
  Play --> RC
  RC --> Supa
  Supa --> Resend
```

## 3. Container diagram

```mermaid
flowchart TD
  subgraph Client["WigglePace Mobile App (Expo SDK 58)"]
    Routes["Thin Routes (src/app/)"]
    Modules["Feature Modules (src/modules/*)"]
    Core["Core Layer & Theme (src/core/*, src/theme/)"]
    SQLite[("On-device SQLite & AsyncStorage")]
    OS["Android OS (Notifications, TTS, Wake Lock)"]
  end

  subgraph Web["Companion Site (Cloudflare Pages)"]
    StaticPages["Static HTML (site/: landing, articles, legal, deletion)"]
  end

  subgraph Cloud["Supabase Cloud (wigglepace-dev / wigglepace-prod)"]
    Auth["Supabase Auth (6-digit OTP + Reviewer Password)"]
    DB[("Postgres with RLS (family_id scoped)")]
    FnHealth["Edge Function: health"]
    FnWebhook["Edge Function: billing-webhook"]
    FnSyncEnt["Edge Function: sync-entitlement"]
    FnDelete["Edge Function: delete-account"]
  end

  ExtRC["RevenueCat + Google Play Billing"]
  ExtResend["Resend SMTP"]
  ExtSentry["Sentry (PII-scrubbed errors)"]

  Routes --> Modules
  Modules --> Core
  Modules --> SQLite
  Modules --> OS
  Core --> Auth
  Core --> DB
  Core --> ExtSentry
  Modules --> ExtRC
  Modules --> FnSyncEnt
  Modules --> FnDelete
  StaticPages --> FnDelete
  Auth --> ExtResend
  ExtRC --> FnWebhook
  FnWebhook --> DB
  FnWebhook --> ExtRC
  FnSyncEnt --> ExtRC
  FnSyncEnt --> DB
  FnDelete --> DB
  FnDelete --> Auth
  FnHealth --> DB
```

## 4. Modules
Every module exposes its public API exclusively through its `index.ts`. ESLint `no-restricted-imports` blocks deep imports into module internals and blocks `src/core/**` from importing `src/modules/**`.

| Module | Responsibility | Depends on | PRD features |
|---|---|---|---|
| `src/core/config` | Parses and validates `EXPO_PUBLIC_*` env vars at startup; flags invalid URLs loudly in dev while tolerating unset cloud keys offline | None | `F-09`, `F-14` |
| `src/core/logger` | Generates `requestId` correlation IDs and logs structured events with sensitive-field redaction (`email`, `token`, `password`, `secret`, `key`, `nickname`) | None | `F-11` |
| `src/core/errors` | Typed `AppError` hierarchy plus privacy-first Sentry wrapper (`sentry.ts` native guarded for Expo Go / `sentry.web.ts` stub; `sendDefaultPii: false`, `beforeSend` scrubber) | `core/config`, `core/logger` | `F-11`, `F-15` |
| `src/core/entitlements` | Single source of truth for access decisions (`canStartAutoReplan`, `canAddChild`, `canUseRoutineType`); returns `free` by default until server-verified `family_pro` is present | None | `F-08`, `F-12` |
| `src/core/flags` | Lightweight feature flags (`v2_evening_prep`, `v2_custom_photos`, `v3_multi_device_sync`) defaulting to `false` so later work merges dark | None | V2/V3 readiness |
| `src/core/paid-gate` | Single door enforcing metered-service limits (`otp_email`: 5/hr, `cloud_sync`: 100/day) before any billed cloud call executes | `core/errors` | `F-09` |
| `src/core/supabase` | Lazy React Native Supabase client (`AsyncStorage`, `detectSessionInUrl: false`, `AppState` auto-refresh binding); returns `null` when cloud env vars are unset | `core/config`, `core/logger` | `F-09`, `F-13`, `F-14` |
| `src/core/storage` | Typed local key-value/database contract keeping persistence details isolated from pure feature logic | None | `F-09` |
| `src/theme` | Warm storybook calm light/dark design tokens (morning paper, calm teal, warm amber, soft sage, never angry red), ≥48dp tap target constants, accessible contrast pairs | None | `F-15` |
| `src/modules/routines` | Backward leave-time calculation, Must-Do/Bonus step validation, `minMinutes` floors, starter templates, and up to 3 child profiles | `core/entitlements`, `core/storage`, `theme` | `F-01`, `F-04` |
| `src/modules/replan` | Pure, zero-IO Bonus-Time Bank + Calm Auto-Replan engine (tick & <100 ms action recalculation, reverse Bonus trimming, proportional Must-Do floor clamping, mid-morning overrides) | None | `F-02`, `F-05` |
| `src/modules/runner` | Shared-screen kid visual runner UI, shrinking shape, Bonus Bank bar, sibling switcher (<150 ms), wake lock, gentle chime, TTS, and calm finish summary | `modules/replan`, `modules/routines`, `core/storage`, `theme` | `F-03`, `F-04`, `F-06`, `F-15` |
| `src/modules/onboarding` | 3-step 2-minute parent setup flow plus interactive 10-minute sock-stall preview using the real replan engine; no account required | `modules/routines`, `modules/replan`, `theme` | `F-07` |
| `src/modules/parent-gate` | Randomized arithmetic Parent Math Gate modal protecting editor, quick-adjust, paywall, settings, account actions, and external links | `theme` | `F-11` |
| `src/modules/billing` | Platform-split RevenueCat provider (`provider.ts` native guarded for Expo Go / `provider.web.ts` stub), parent-gated paywall, Restore Purchases, and Play Subscriptions link | `core/entitlements`, `core/errors`, `core/supabase`, `modules/parent-gate`, `theme` | `F-08`, `F-12` |
| `src/modules/sync` | Optional offline-queue cloud sync (`updated_at` newest-wins per routine), acquisition survey persistence, and startup minimum-version check | `core/supabase`, `core/paid-gate`, `core/storage`, `core/errors` | `F-09`, `F-14` |
| `src/modules/reminders` | Pre-permission primer and `expo-notifications` wrapper checking `SCHEDULE_EXACT_ALARM` on launch with graceful inexact fallback on Android 14+ | `core/storage`, `core/logger` | `F-10` |
| `src/modules/account` | Optional 6-digit email OTP sign-in, quiet reviewer password sign-in, Settings hub, Delete Account & Cloud Data, Reset Local Data, and external legal links | `core/supabase`, `core/paid-gate`, `core/errors`, `modules/parent-gate`, `theme` | `F-11`, `F-13`, `F-14` |
| `site/` | Zero-build static companion website on Cloudflare Pages: landing page, interactive demo, 4 search articles, Privacy Policy, Terms, Support contact, and Web Account Deletion page | None (calls `delete-account` Edge Function) | `F-13`, `F-14` |
| `supabase/functions/` | Server-side Deno Edge Functions keeping all secrets off the APK: `health` (uptime check), `billing-webhook` (`verify_jwt = false`), `sync-entitlement`, and `delete-account` | Supabase Postgres, RevenueCat REST API | `F-12`, `F-13`, `F-14` |

## 5. Request lifecycle
- **Offline morning run (no network):** Thin route (`src/app/`) mounts feature screen → reads local SQLite snapshot via `core/storage` → every second or tap feeds current timestamp + overrides into pure `modules/replan` (<1 ms) → updates UI/TTS/chime → on completion writes Completed Run Log locally and asks `core/entitlements` whether Run #4 triggers the paywall.
- **Authenticated cloud or Edge Function call:** UI behind `modules/parent-gate` → validates input in feature module → checks `core/paid-gate` rate limit (`otp_email` or `cloud_sync`) → attaches `requestId` from `core/logger` → calls `core/supabase` or Edge Function → Edge Function verifies JWT (or webhook shared secret) + validates payload + performs RLS/service query → returns typed result → errors route through `core/errors` (scrubbing PII before Sentry).

## 6. Payments and access flow

```mermaid
sequenceDiagram
  participant P as Parent
  participant App as WigglePace App
  participant Gate as Parent Math Gate
  participant RC as RevenueCat SDK
  participant Play as Google Play Billing
  participant Fn as Edge Function: billing-webhook
  participant DB as Supabase Postgres

  P->>Gate: Taps Run #4 / 2nd Child / Bedtime
  Gate-->>App: Math challenge solved
  App->>RC: Show offering (localized prices)
  P->>RC: Picks Annual (7-day trial) or Monthly
  RC->>Play: Launch Play Billing sheet
  Play-->>RC: Purchase confirmed
  RC->>Fn: POST webhook (shared secret + event_id)
  Fn->>Fn: Verify Authorization header
  Fn->>DB: Insert event_id (ignore duplicate -> 200)
  Fn->>RC: GET subscriber state (authoritative)
  RC-->>Fn: family_pro status + expires_at
  Fn->>DB: Upsert entitlements row (service role)
  App->>DB: Refresh verified entitlement (or sync-entitlement)
  DB-->>App: plan_tier = family_pro
  App-->>P: Unlock 3 kids, unlimited runs & routines
```

## 7. Cross-cutting concerns
- **Authentication & sessions:** Optional 6-digit email OTP (`signInWithOtp` / `verifyOtp`) with `detectSessionInUrl: false`, persisted in `AsyncStorage`, auto-refresh bound to `AppState` active state. One quiet password sign-in exists solely for the Google Play reviewer demo account.
- **Access control:** Every synced Postgres table scopes ownership via `family_id` and RLS policies tied to `owner_user_id`. Clients can never write `entitlements`, `billing_webhook_events`, or `app_config`.
- **Validation:** Env vars validated at startup (`core/config`); step durations, `minMinutes` floors, and nickname length validated in `modules/routines` before persistence; webhook bodies and shared secrets validated strictly in Edge Functions.
- **Error handling & Sentry:** Domain failures use typed `AppError` subclasses (`ValidationError`, `OfflineError`, `GateLockedError`, `EntitlementRequiredError`, `SyncError`, `ExternalServiceError`). Unexpected exceptions go to Sentry (`sendDefaultPii: false`, IP masking enabled in project settings, `beforeSend` scrubbing `event.user`, emails, tokens, and child nicknames). Native Sentry calls are skipped inside Expo Go and stubbed on web (`sentry.web.ts`).
- **Logging & 5-minute customer lookup:** Every cloud call tags a `requestId` (`core/logger`) passed to Supabase logs and Sentry tags. When a parent reports an issue, one saved founder query inspects their `families` row, `entitlements` row, last 10 `billing_webhook_events` (by anonymized/hashed ID or `app_user_id`), and recent `completed_run_logs` counts—answering "what happened" in under 5 minutes.
- **Config validation:** Missing optional cloud keys warn calmly and keep the app working offline; malformed URLs fail loudly in development.
- **Email & rate limiting:** Transactional OTP emails flow through Resend SMTP wired into Supabase Auth; `core/paid-gate` caps OTP requests at **5/hr** and cloud sync writes at **100/day** per account.
- **Background jobs & reminders:** Zero server cron jobs in V1. Weekday start reminders run locally via `expo-notifications`, re-checking `SCHEDULE_EXACT_ALARM` on launch.
- **Offline caching:** Local SQLite is authoritative during morning runs. Sync pushes batched diffs when online and reconciles conflicts via newest `updated_at` wins per routine.

| What arrives from outside | Twice | Late or out of order | Never |
|---|---|---|---|
| **RevenueCat webhook** (`billing-webhook`) | Unique `event_id` insert returns HTTP 200 and skips reprocessing | Authoritative REST fetch overwrites `entitlements` with current truth, ignoring stale event order | Client calls `sync-entitlement` on Purchase/Restore/Settings open; Play Console alerts on billing failures |
| **Cloud sync batch** (`modules/sync`) | Client-generated UUID upserts are idempotent | Newest `updated_at` wins per routine; `deleted_at` soft deletes stay deleted | Local SQLite continues working offline and retries on next foreground online launch |
| **OTP verification email** (`modules/account`) | New OTP safely replaces prior pending code; rate-limited at 5/hr | Expired code returns calm retry message without touching local routines | Local-only mode stays usable without sign-in; parent can retry after cooldown |
| **Minimum-version check** (`modules/sync`) | Public single-row read is safely cacheable | Ignored if older than already-cached config | Offline installs continue running uninterrupted; never locks out a morning run |
| **Account deletion request** (`delete-account`) | Second call returns clean "already deleted" status without leaking rows | Runs cascade transactionally; local reset clears device copy immediately | Companion web deletion page + support email (`hello@wigglepace.app`) cover failed requests |

## 8. Folder structure

```text
replanam/
├── src/
│   ├── app/                  # Thin Expo Router screens (_layout.tsx, index.tsx, future V1 routes)
│   ├── core/                 # Shared infrastructure (cannot import src/modules/*)
│   │   ├── config/           # Startup env validation and typed public config
│   │   ├── logger/           # requestId generator and PII-redacting structured logger
│   │   ├── errors/           # AppError hierarchy + privacy-first Sentry native/web wrapper
│   │   ├── entitlements/     # Single access-decision module (free / family_pro)
│   │   ├── flags/            # Feature flag helper (V2/V3 dark-launch defaults)
│   │   ├── paid-gate/        # Single rate-limit gate for metered services (OTP, sync)
│   │   ├── supabase/         # Lazy React Native Supabase client + AppState refresh helper
│   │   └── storage/          # Local persistence contract (expo-sqlite adapter in Phase 5/7)
│   ├── modules/              # Isolated feature modules (imported only via index.ts)
│   │   ├── routines/         # F-01, F-04: templates, backward leave-time, child profiles
│   │   ├── replan/           # F-02, F-05: pure Bonus-Time auto-replan engine
│   │   ├── runner/           # F-03, F-04, F-06, F-15: visual runner, switcher, celebration
│   │   ├── onboarding/       # F-07: 2-minute setup and 10-min sock-stall preview
│   │   ├── parent-gate/      # F-11: randomized arithmetic Parent Math Gate
│   │   ├── billing/          # F-08, F-12: paywall + RevenueCat native/web provider split
│   │   ├── sync/             # F-09, F-14: offline queue sync and min-version check
│   │   ├── reminders/        # F-10: local weekday reminders + exact-alarm fallback
│   │   └── account/          # F-11, F-13, F-14: OTP auth, reviewer password, delete/reset
│   └── theme/                # F-15: calm light/dark tokens and ≥48dp tap target constants
├── supabase/
│   ├── migrations/           # Empty until Phase 5/7 SQL migrations (never local Docker)
│   └── functions/
│       └── health/           # Uptime Edge Function (handler.ts pure logic + index.ts Deno)
├── site/                     # Zero-build companion static website (Cloudflare Pages)
├── e2e/                      # Playwright smoke, axe a11y (light/dark), marketing shots
├── demand-test/              # Static waitlist page (grows into site/ during launch prep)
├── marketing/                # Post kits and outreach scripts
├── docs/                     # Product, tech, architecture, design, security, build plan
└── memory/                   # Persistent project memory
```

## 9. Extension points for later versions

| Version | What arrives | Where it plugs in | What must not change |
|---|---|---|---|
| **V2 (`V2-01`)** | iPhone & iPad release | New Apple RevenueCat key in `modules/billing` + EAS iOS build profile in `eas.json` | `modules/replan`, `modules/routines`, `core/entitlements` |
| **V2 (`V2-02`)** | Home-screen quick-start widget | New native widget target consuming `modules/replan` pure snapshot output | Core SQLite schema and `modules/runner` |
| **V2 (`V2-03`)** | 2-min Evening Prep (+5 bonus min carryover) | New `modules/evening-prep` gated behind `flags.v2_evening_prep` | Existing morning step math in `modules/replan` |
| **V2 (`V2-04`)** | Custom step photos (local-only) | Nullable `photo_uri` field in `modules/routines` + `flags.v2_custom_photos` | Cloud sync payloads (omits local URIs) and Families data rules |
| **V3 (`V3-01`)** | Multi-device live sync & co-parent invites | New `modules/household` + `family_members` join table + Supabase Realtime behind `flags.v3_multi_device_sync` | `family_id` foreign keys on every owned table (ready from day one) |
| **V3 (`V3-02`)** | Milestone badges & printable certificates | New `modules/rewards` reading cumulative stars from `completed_run_logs` | Non-punitive `total_mornings_completed` counter |
| **V3 (`V3-03`)** | Gentle mascot companions | Optional sprite layer inside `modules/runner` gated by feature flag | Core timer progress ring and accessibility text labels |

### The change test

| Change | Modules and shared files it touches |
|---|---|
| **A new plan at another price** (e.g., Lifetime or Family Plus) | `core/entitlements` (add tier & limits) + `modules/billing` (add product mapping) |
| **V2's first feature** (Evening Prep +5 bonus min) | New `modules/evening-prep/` + 1 line flipping `flags.v2_evening_prep` in `core/flags` |
| **A team instead of one person** (co-parent access) | New `modules/household/` + RLS policy update on `family_id` (`family_id` already exists on every owned row) |
| **Another provider for email or error monitoring** | Resend SMTP swaps in Supabase dashboard (0 app files); error monitoring swaps inside `core/errors` only |

## 10. Decision records
- **ADR-001 — Pure JS replan engine (`modules/replan`) with zero IO:** *Context:* Morning replanning must be deterministic, <100 ms, and shared by runner, onboarding preview, and V2 widgets/iOS. *Alternatives:* Coupling timer math inside React components. *Consequences:* Easy unit tests (20/20 spike at 0.17 ms) and zero UI coupling. *Revisit if:* Never.
- **ADR-002 — ESLint-enforced module barrel borders:** *Context:* Solo + AI builds drift into tangled imports without automatic checks. *Alternatives:* Docs-only rules. *Consequences:* `no-restricted-imports` blocks deep imports and `core -> modules` imports on every lint run. *Revisit if:* Module count exceeds 25 (add Nx/Turborepo only then).
- **ADR-003 — Platform `.web.ts` split for native-only SDKs:** *Context:* Playwright + axe test the static Expo web export, while RevenueCat and native Sentry crash in web or Expo Go. *Alternatives:* Disabling web tests or mocking globally in Jest only. *Consequences:* `sentry.web.ts` and `billing/provider.web.ts` share exact interfaces with native twins; Expo Go checks `ExecutionEnvironment.StoreClient`. *Revisit if:* Expo Go gains native support for those packages.
- **ADR-004 — `family_id` household key from day one:** *Context:* V1 is single shared device; V3 adds co-parent multi-device sync. *Alternatives:* Keying rows directly by `user_id`. *Consequences:* Zero ownership migration needed for V3. *Revisit if:* Never.
- **ADR-005 — Privacy-first Sentry (`sendDefaultPii: false` + `beforeSend` scrubber):** *Context:* User selected Sentry over Play Vitals alone for faster JS crash diagnosis in a Families-listed app. *Alternatives:* Default Sentry config (unacceptable PII risk). *Consequences:* Requires explicit Google Play Data Safety disclosure and M2/M5 APK network audit; zero user emails/nicknames/IPs leave the device. *Revisit if:* Families review objects to Sentry SDK.
- **ADR-006 — Single-door `core/paid-gate` for metered cloud actions:** *Context:* Uncapped OTP or sync loops could spike Resend/Supabase bills. *Alternatives:* Relying solely on third-party dashboards. *Consequences:* Limits (`otp_email`: 5/hr, `cloud_sync`: 100/day) live in one testable module alongside Postgres checks. *Revisit if:* Paid tier limits or pricing change.

## 11. Deployment topology
- **Local / Expo Go:** `expo start --go` on developer's phone + Expo web export served locally via `npx serve dist -s -l <port>` for Playwright/axe tests. Connects to `wigglepace-dev` (Free, `us-east-1`) once created; runs offline gracefully when env keys are empty.
- **Preview / Closed Test:** Expo Build `preview` APK (`channel: preview`) distributed via Google Play Closed Testing (12 testers × 14 consecutive days) using `wigglepace-dev`, Google Play License Testing, and RevenueCat sandbox key.
- **Production:** Expo Build `production` AAB (`channel: production`, `autoIncrement: true`) on Google Play Production pointing to `wigglepace-prod` (Pro `$25/mo`, `us-east-1`, separate org, daily backups). Static `site/` deploys separately to Cloudflare Pages. Expo Update uses `runtimeVersion: { policy: "fingerprint" }` so JS updates never hit incompatible native binaries.
