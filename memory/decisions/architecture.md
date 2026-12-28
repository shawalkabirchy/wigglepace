# Architecture

Decided in Phase 3 (`docs/03-architecture.md`).

- **Shape:** Offline-first Expo SDK 58 app (`src/app/` thin routes, `src/modules/*` isolated feature modules, `src/core/*` shared infrastructure, `src/theme/` light/dark tokens), companion zero-build static website (`site/`), and Supabase Edge Functions (`supabase/functions/`).
- **Module borders:** Enforced by ESLint `no-restricted-imports` in `eslint.config.js`:
  - Feature modules are imported only through their `index.ts` barrel.
  - `src/core/**` cannot import `src/modules/**`.
- **Feature module slots (9):** `routines`, `replan` (pure zero-IO math engine), `runner`, `onboarding`, `parent-gate`, `billing`, `sync`, `reminders`, `account`.
- **Core layer:** `config` (startup env validation), `logger` (`requestId` + PII redaction), `errors` (`AppError` hierarchy + `scrub.ts` + privacy-first Sentry wrapper), `entitlements` (single access door; returns `free` by default and checks `expiresAt` on `cancelled`), `flags` (V2/V3 dark-launch defaults), `paid-gate` (single rate-limit door: OTP 5/hr, cloud sync 100/day), `supabase` (lazy RN client + `AppState` refresh cleanup), `storage` (typed local persistence contract).
- **Platform splits (`.web.ts`):** Native-only modules provide exact-interface web stubs (`sentry.web.ts`, `billing/provider.web.ts`) so Expo web export and Playwright/axe tests run cleanly without native SDKs or Google Play. Native Sentry and Billing also guard against Expo Go via `ExecutionEnvironment.StoreClient`.
- **Server-side secrets:** All secrets stay in Supabase Edge Functions (`health`, `billing-webhook`, `sync-entitlement`, `delete-account`). Never `EXPO_PUBLIC_`.
- **V2/V3 readiness:** `family_id` on every owned row from day one (V3 co-parent tenancy), pure replan engine (V2 iOS/widgets), nullable `photo_uri` readiness, soft deletes (`deleted_at`), and feature flags defaulting to `false`.
