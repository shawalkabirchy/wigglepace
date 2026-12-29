# Data

Decided in Phase 5 (`docs/05-database-security.md`, 2026-12-30). Verified with `sql-check.mjs` (19/19 SQL blocks, 9 tables, 20 policies, 0 errors, 0 warnings, 8/8 hot queries indexed).

## Entities (Supabase Cloud Postgres)
- `families` (root owner `owner_user_id` → `auth.users`, `free_replan_runs_used` 0..3 monotonic, `total_mornings_completed` monotonic).
- `children` (nickname 1–15 chars + icon/color only — zero child PII; `unique (id, family_id)`).
- `routines` (composite FK `(child_id, family_id)`; `morning`/`afternoon`/`bedtime`, `target_time_local time`, `deleted_at`).
- `routine_steps` (composite FK `(routine_id, family_id)`; `must_do`/`bonus`, `min_minutes <= planned_minutes`, `deleted_at`).
- `completed_run_logs` (immutable client append-only; `step_outcomes` JSONB ≤8 KB).
- `entitlements` (server-authoritative `family_pro` status mirrored from RevenueCat; client `SELECT` only).
- `billing_webhook_events` (server-only audit & idempotency via unique `event_id`).
- `usage_counters` (server-only atomic window caps for `otp_email` 5/hr & `cloud_sync` 100/day).
- `app_config` (single public read-only row `id = 1` holding `min_supported_version_android`).
- Local-only (not synced in V1): `active_run_snapshots` stays strictly inside on-device `expo-sqlite`.

## Access & concurrency model
- Every owned table carries `family_id` (V3 co-parent ready) and composite `(id, family_id)` foreign keys.
- RLS enabled on all 9 tables using `(select auth.uid())`, paired with explicit table/column-level `grant`s.
- Offline sync rule: newest `updated_at` wins per record; newer `deleted_at` stays deleted.
- Concurrency guards: `for update` locks on `families` inside `enforce_child_limit()` (1 Free / 3 Pro) and `enforce_routine_entitlement()` (1 morning Free / unlimited Pro); single atomic `insert ... on conflict do update where request_count < p_max_count` in `consume_rate_limit()`.
- Storage: zero buckets/uploads in V1 (V2 custom photos default to local-only device storage).
