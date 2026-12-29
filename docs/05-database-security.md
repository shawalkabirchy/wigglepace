# WigglePace: Database and security
> Status: Approved 2026-12-30

## 1. Overview and conventions
WigglePace's cloud database is **Supabase Cloud (Postgres)** — never local Docker, never a database running on this computer. Daily school-morning, afternoon, and bedtime runs execute completely on-device via `expo-sqlite`; Postgres stores optional parent-backed-up data, server-authoritative subscriptions (`entitlements`), webhook idempotency records, rate-limit counters, and the single public minimum-version configuration row.

### Conventions
- **Primary keys:** UUIDs (`gen_random_uuid()`), generated client-side for synced entities so offline retries and upserts stay idempotent.
- **Household ownership (`family_id`):** Every owned row carries `family_id` from day one so V3 multi-device co-parent access slots in by adding `family_members` without rewriting keys.
- **Composite foreign keys:** Child rows reference parent rows by `(parent_id, family_id)` so a buggy or forged request can never attach a step, routine, or run log to another family's record.
- **Timestamps:** All instants are `timestamptz` (UTC). Wall-clock target door/bed time is `time`.
- **Soft deletes & offline conflict rule:** `children`, `routines`, and `routine_steps` use `deleted_at timestamptz` so offline deletes propagate cleanly when a phone reconnects. When two devices disagree on the same routine or child, **newest `updated_at` wins** per record; a newer `deleted_at` stays deleted.
- **Local-only table (not in Postgres):** `active_run_snapshots` stays exclusively inside on-device `expo-sqlite` in V1 so mid-morning ticks never touch the network.
- **Grants beside policies:** Supabase Cloud keeps new tables closed to PostgREST until SQL explicitly grants privileges (`42501` otherwise). Every policy pair includes matching table/column-level `grant` statements.

### Busiest queries (designed before tables)
1. Load active children for my family, sorted by display order (`children` by `family_id, sort_order where deleted_at is null`).
2. Pull routines updated since my phone's last sync (`routines` by `family_id, updated_at desc`).
3. Load active routines for one child (`routines` by `child_id, family_id`).
4. Load ordered active steps for a routine (`routine_steps` by `routine_id, family_id, sort_order where deleted_at is null`).
5. Fetch recent completed run logs for parent history (`completed_run_logs` by `family_id, completed_at desc`).
6. Read my family's current verified subscription entitlement (`entitlements` by `family_id`).
7. Check whether a RevenueCat webhook event was already processed (`billing_webhook_events` unique `event_id`).
8. Read the single public minimum-supported Android version row at app start (`app_config` primary key `id = 1`).

## 2. Entity diagram

```mermaid
erDiagram
  AUTH_USERS ||--o| FAMILIES : "owns (owner_user_id)"
  FAMILIES ||--o{ CHILDREN : "has"
  FAMILIES ||--o{ ROUTINES : "has"
  FAMILIES ||--o{ ROUTINE_STEPS : "scopes"
  FAMILIES ||--o{ COMPLETED_RUN_LOGS : "records"
  FAMILIES ||--o| ENTITLEMENTS : "verified_plan"
  FAMILIES ||--o{ USAGE_COUNTERS : "rate_limits"
  CHILDREN ||--o{ ROUTINES : "scheduled_for"
  CHILDREN ||--o{ COMPLETED_RUN_LOGS : "completed_by"
  ROUTINES ||--o{ ROUTINE_STEPS : "contains"
  ROUTINES ||--o{ COMPLETED_RUN_LOGS : "logged_from"
  BILLING_WEBHOOK_EVENTS }o..o| ENTITLEMENTS : "triggers_refresh"
  APP_CONFIG

  FAMILIES {
    uuid id PK
    uuid owner_user_id UK
    smallint free_replan_runs_used
    int total_mornings_completed
    text timezone
    timestamptz updated_at
  }
  CHILDREN {
    uuid id PK
    uuid family_id FK
    text nickname
    text avatar_key
    text color_token
    timestamptz deleted_at
  }
  ROUTINES {
    uuid id PK
    uuid family_id FK
    uuid child_id FK
    text name
    routine_kind routine_type
    time target_time_local
    smallint days_of_week
    timestamptz deleted_at
  }
  ROUTINE_STEPS {
    uuid id PK
    uuid routine_id FK
    uuid family_id FK
    text title
    step_kind step_kind
    smallint planned_minutes
    smallint min_minutes
    timestamptz deleted_at
  }
  COMPLETED_RUN_LOGS {
    uuid id PK
    uuid family_id FK
    uuid child_id FK
    uuid routine_id FK
    timestamptz completed_at
    smallint bonus_minutes_kept
    jsonb step_outcomes
  }
  ENTITLEMENTS {
    uuid family_id PK
    plan_tier plan_tier
    subscription_status status
    text product_id
    text revenuecat_app_user_id UK
    timestamptz expires_at
  }
  BILLING_WEBHOOK_EVENTS {
    uuid id PK
    text event_id UK
    text event_type
    text app_user_id
    timestamptz received_at
    text processing_status
  }
  USAGE_COUNTERS {
    uuid family_id PK
    text service PK
    timestamptz window_start PK
    int request_count
  }
  APP_CONFIG {
    smallint id PK
    text min_supported_version_android
    text latest_version_android
    text play_store_url
  }
```

## 3. Schema (in migration order)

### 3.1 Extensions and enums
Enables UUID generation (`pgcrypto`) and defines strict domain enums matching `src/core/entitlements/index.ts`.

```sql
create extension if not exists pgcrypto;

create type public.plan_tier as enum ('free', 'family_pro');

create type public.subscription_status as enum (
  'free',
  'trial',
  'active',
  'grace_period',
  'account_hold',
  'cancelled',
  'expired'
);

create type public.routine_kind as enum ('morning', 'afternoon', 'bedtime');

create type public.step_kind as enum ('must_do', 'bonus');

create type public.acquisition_source_kind as enum (
  'google_play_search',
  'reddit',
  'parent_group',
  'friend',
  'article',
  'other'
);
```

### 3.2 Tables

Household root owned by one parent auth user; holds free-run count, cumulative stars, and optional attribution answer.

```sql
create table public.families (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null unique references auth.users (id) on delete cascade,
  free_replan_runs_used smallint not null default 0 check (free_replan_runs_used between 0 and 3),
  total_mornings_completed integer not null default 0 check (total_mornings_completed >= 0),
  acquisition_source public.acquisition_source_kind,
  timezone text not null default 'UTC' check (char_length(timezone) between 1 and 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Child profiles (nickname + built-in icon/color only — zero child PII such as birthdate, school, last name, or photo).

```sql
create table public.children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 15),
  avatar_key text not null default 'star' check (char_length(avatar_key) between 1 and 32),
  color_token text not null default 'coral' check (color_token in ('coral', 'indigo', 'teal', 'gold', 'sage')),
  sort_order smallint not null default 0 check (sort_order between 0 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (id, family_id)
);
```

Routine schedules linked to one child inside the same family via composite foreign key.

```sql
create table public.routines (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  child_id uuid not null,
  name text not null check (char_length(btrim(name)) between 1 and 40),
  routine_type public.routine_kind not null default 'morning',
  target_time_local time not null,
  days_of_week smallint not null default 31 check (days_of_week between 0 and 127),
  reminder_enabled boolean not null default false,
  reminder_lead_minutes smallint not null default 0 check (reminder_lead_minutes between 0 and 60),
  is_starter_template boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (id, family_id),
  foreign key (child_id, family_id) references public.children (id, family_id) on delete cascade
);
```

Ordered Must-Do and Bonus steps belonging to one routine inside the same family.

```sql
create table public.routine_steps (
  id uuid primary key default gen_random_uuid(),
  routine_id uuid not null,
  family_id uuid not null references public.families (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 30),
  icon_key text not null default 'shoe' check (char_length(icon_key) between 1 and 32),
  step_kind public.step_kind not null default 'must_do',
  planned_minutes smallint not null check (planned_minutes between 1 and 120),
  min_minutes smallint not null check (min_minutes >= 1 and min_minutes <= planned_minutes),
  sort_order smallint not null default 0 check (sort_order between 0 and 50),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (routine_id, family_id) references public.routines (id, family_id) on delete cascade
);
```

Immutable completed run history used for parent planned-vs-actual summaries and anonymized activation counts.

```sql
create table public.completed_run_logs (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  child_id uuid not null,
  routine_id uuid not null,
  routine_type public.routine_kind not null,
  started_at timestamptz not null,
  completed_at timestamptz not null check (completed_at >= started_at),
  target_timestamp timestamptz not null,
  bonus_minutes_kept smallint not null default 0 check (bonus_minutes_kept between 0 and 180),
  minutes_past_target smallint not null default 0 check (minutes_past_target between 0 and 240),
  used_auto_replan boolean not null default true,
  step_outcomes jsonb not null default '[]'::jsonb
    check (jsonb_typeof(step_outcomes) = 'array' and pg_column_size(step_outcomes) <= 8192),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (child_id, family_id) references public.children (id, family_id) on delete cascade,
  foreign key (routine_id, family_id) references public.routines (id, family_id) on delete cascade
);
```

Server-authoritative subscription entitlement mirrored from RevenueCat REST verification (read-only to clients).

```sql
create table public.entitlements (
  family_id uuid primary key references public.families (id) on delete cascade,
  plan_tier public.plan_tier not null default 'free',
  status public.subscription_status not null default 'free',
  product_id text check (
    product_id is null or product_id in ('wigglepace_pro_monthly', 'wigglepace_pro_annual')
  ),
  store text not null default 'google_play' check (store in ('google_play', 'app_store', 'test_store')),
  revenuecat_app_user_id text not null unique check (char_length(revenuecat_app_user_id) between 1 and 128),
  expires_at timestamptz,
  cancel_at_period_end boolean not null default false,
  last_event_at timestamptz,
  last_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Server-only RevenueCat webhook log guaranteeing idempotent processing by unique `event_id` and dispute debugging.

```sql
create table public.billing_webhook_events (
  id uuid primary key default gen_random_uuid(),
  event_id text not null unique check (char_length(event_id) between 1 and 128),
  event_type text not null check (char_length(event_type) between 1 and 64),
  app_user_id text not null check (char_length(app_user_id) between 1 and 128),
  event_timestamp timestamptz,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_status text not null default 'received'
    check (processing_status in ('received', 'processed', 'ignored', 'failed')),
  payload jsonb not null default '{}'::jsonb
    check (jsonb_typeof(payload) = 'object' and pg_column_size(payload) <= 32768)
);
```

Server-only per-family metered usage window counter backing atomic rate limits (`otp_email`: 5/hr, `cloud_sync`: 100/day).

```sql
create table public.usage_counters (
  family_id uuid not null references public.families (id) on delete cascade,
  service text not null check (service in ('otp_email', 'cloud_sync')),
  window_start timestamptz not null,
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (family_id, service, window_start)
);
```

Public single-row configuration read at startup for minimum supported Android version checks (no secrets or user data).

```sql
create table public.app_config (
  id smallint primary key default 1 check (id = 1),
  min_supported_version_android text not null default '0.1.0',
  latest_version_android text not null default '0.1.0',
  play_store_url text not null default 'https://play.google.com/store/apps/details?id=com.wigglepace.app',
  maintenance_note text,
  updated_at timestamptz not null default now()
);

comment on table public.app_config is 'public: read-only minimum supported version check at startup (no user data or secrets)';
```

### 3.3 Indexes

Every foreign key and hot query path gets an explicit named index.

```sql
-- Query 1: active children for a family ordered for display (also backs family_id FK)
create index idx_children_family_sort
  on public.children (family_id, sort_order);

-- Query 2: routines updated since last phone sync
create index idx_routines_family_updated
  on public.routines (family_id, updated_at desc);

-- Query 3: routines belonging to one child within a family (also backs composite FK)
create index idx_routines_child_family
  on public.routines (child_id, family_id);

-- Query 4: ordered steps for one routine within a family (also backs composite FK)
create index idx_routine_steps_routine_family_sort
  on public.routine_steps (routine_id, family_id, sort_order);

-- Step sync delta query
create index idx_routine_steps_family_updated
  on public.routine_steps (family_id, updated_at desc);

-- Query 5: parent history of completed runs, newest first
create index idx_completed_run_logs_family_completed
  on public.completed_run_logs (family_id, completed_at desc);

-- Per-child run history and composite FK index
create index idx_completed_run_logs_child_family_completed
  on public.completed_run_logs (child_id, family_id, completed_at desc);

-- Composite FK index for routine deletions/lookups
create index idx_completed_run_logs_routine_family
  on public.completed_run_logs (routine_id, family_id);

-- Support lookup: last 10 webhook events for a user (5-minute customer lookup)
create index idx_billing_webhook_events_app_user_received
  on public.billing_webhook_events (app_user_id, received_at desc);
```

Hot queries checked against the indexes above:

```sql
-- sql-check: hot
-- active_children_for_family
select id, nickname, avatar_key, color_token, sort_order
from public.children
where family_id = $1 and deleted_at is null
order by sort_order asc;

-- routines_updated_for_sync
select id, child_id, name, routine_type, target_time_local, days_of_week, updated_at, deleted_at
from public.routines
where family_id = $1
order by updated_at desc
limit 50;

-- routines_for_child
select id, name, routine_type, target_time_local
from public.routines
where child_id = $1 and family_id = $2;

-- active_steps_for_routine
select id, title, icon_key, step_kind, planned_minutes, min_minutes, sort_order
from public.routine_steps
where routine_id = $1 and family_id = $2 and deleted_at is null
order by sort_order asc;

-- recent_completed_runs_for_family
select id, child_id, routine_id, routine_type, completed_at, bonus_minutes_kept, minutes_past_target
from public.completed_run_logs
where family_id = $1
order by completed_at desc
limit 30;

-- entitlement_by_family
select plan_tier, status, product_id, expires_at, last_verified_at
from public.entitlements
where family_id = $1;

-- webhook_idempotency_lookup
select id, processing_status
from public.billing_webhook_events
where event_id = $1;

-- app_config_startup_read
select min_supported_version_android, latest_version_android, play_store_url, maintenance_note
from public.app_config
where id = 1;
```

### 3.4 Functions and triggers

Every writing function explicitly answers **"what if this runs twice or ten times at the same moment?"**: row locks (`for update`), monotonic checks, or single atomic `insert ... on conflict` statements prevent races and replay bugs.

Maintains `updated_at` on every update without external privileges (`security invoker`, pinned `search_path`). Running twice simply writes the current transaction timestamp.

```sql
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

create trigger trg_families_updated_at before update on public.families
  for each row execute function public.set_updated_at();
create trigger trg_children_updated_at before update on public.children
  for each row execute function public.set_updated_at();
create trigger trg_routines_updated_at before update on public.routines
  for each row execute function public.set_updated_at();
create trigger trg_routine_steps_updated_at before update on public.routine_steps
  for each row execute function public.set_updated_at();
create trigger trg_completed_run_logs_updated_at before update on public.completed_run_logs
  for each row execute function public.set_updated_at();
create trigger trg_entitlements_updated_at before update on public.entitlements
  for each row execute function public.set_updated_at();
create trigger trg_usage_counters_updated_at before update on public.usage_counters
  for each row execute function public.set_updated_at();
create trigger trg_app_config_updated_at before update on public.app_config
  for each row execute function public.set_updated_at();
```

Read-only helper returning whether a family currently has active Family Pro access. Restricted to owner (`auth.uid()`) or `service_role`; revoked from `public` and `anon`.

```sql
create or replace function public.is_family_pro_active(p_family_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.entitlements e
    join public.families f on f.id = e.family_id
    where e.family_id = p_family_id
      and (
        f.owner_user_id = (select auth.uid())
        or coalesce(pg_catalog.current_setting('role', true), 'none') in ('service_role', 'postgres', 'none')
      )
      and e.plan_tier = 'family_pro'
      and (
        e.status in ('active', 'trial', 'grace_period')
        or (e.status = 'cancelled' and e.expires_at is not null and e.expires_at > pg_catalog.now())
      )
  );
$$;

revoke execute on function public.is_family_pro_active(uuid) from public, anon;
grant execute on function public.is_family_pro_active(uuid) to authenticated, service_role;
```

Prevents clients from decrementing `free_replan_runs_used` or `total_mornings_completed` on `families` (concurrent updates are serialized by Postgres row locks on the `families` row).

```sql
create or replace function public.guard_family_counters()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.free_replan_runs_used < old.free_replan_runs_used then
    raise exception 'free_replan_runs_used cannot decrease';
  end if;
  if new.total_mornings_completed < old.total_mornings_completed then
    raise exception 'total_mornings_completed cannot decrease';
  end if;
  return new;
end;
$$;

create trigger trg_families_guard_counters
  before update on public.families
  for each row execute function public.guard_family_counters();
```

Enforces max **1 active child on Free** and **3 active children on Family Pro** under concurrency: locks the owning `families` row `for update` so 10 simultaneous inserts serialize and cannot slip past the cap.

```sql
create or replace function public.enforce_child_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
  v_is_pro boolean;
  v_active_count integer;
  v_limit integer;
begin
  select f.owner_user_id
    into v_owner
  from public.families f
  where f.id = new.family_id
  for update;

  if v_owner is null then
    raise exception 'Family not found';
  end if;

  if coalesce(pg_catalog.current_setting('role', true), 'none') not in ('service_role', 'postgres', 'none')
     and v_owner <> (select auth.uid()) then
    raise exception 'Not authorized for family';
  end if;

  if new.deleted_at is not null then
    return new;
  end if;

  v_is_pro := public.is_family_pro_active(new.family_id);
  v_limit := case when v_is_pro then 3 else 1 end;

  select count(*)
    into v_active_count
  from public.children c
  where c.family_id = new.family_id
    and c.deleted_at is null
    and c.id <> new.id;

  if v_active_count >= v_limit then
    raise exception 'Child profile limit reached (% for current plan)', v_limit;
  end if;

  return new;
end;
$$;

revoke execute on function public.enforce_child_limit() from public, anon, authenticated;

create trigger trg_children_enforce_limit
  before insert or update on public.children
  for each row execute function public.enforce_child_limit();
```

Enforces **Free = max 1 active routine and `morning` only** (Family Pro unlocks unlimited Afternoon/Bedtime routines). Locks `families` row `for update` so 10 simultaneous inserts serialize cleanly.

```sql
create or replace function public.enforce_routine_entitlement()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
  v_is_pro boolean;
  v_active_count integer;
begin
  select f.owner_user_id
    into v_owner
  from public.families f
  where f.id = new.family_id
  for update;

  if v_owner is null then
    raise exception 'Family not found';
  end if;

  if coalesce(pg_catalog.current_setting('role', true), 'none') not in ('service_role', 'postgres', 'none')
     and v_owner <> (select auth.uid()) then
    raise exception 'Not authorized for family';
  end if;

  if new.deleted_at is not null then
    return new;
  end if;

  v_is_pro := public.is_family_pro_active(new.family_id);
  if v_is_pro then
    return new;
  end if;

  if new.routine_type <> 'morning' then
    raise exception 'Afternoon and Bedtime routines require Family Pro';
  end if;

  select count(*)
    into v_active_count
  from public.routines r
  where r.family_id = new.family_id
    and r.deleted_at is null
    and r.id <> new.id;

  if v_active_count >= 1 then
    raise exception 'Free plan allows 1 active morning routine';
  end if;

  return new;
end;
$$;

revoke execute on function public.enforce_routine_entitlement() from public, anon, authenticated;

create trigger trg_routines_enforce_entitlement
  before insert or update on public.routines
  for each row execute function public.enforce_routine_entitlement();
```

Atomic single-statement rate-limit increment and check (`service_role` only). Ten simultaneous requests contend on the `(family_id, service, window_start)` unique key — Postgres updates sequentially and returns zero rows once `request_count >= p_max_count`, preventing burst bypasses.

```sql
create or replace function public.consume_rate_limit(
  p_family_id uuid,
  p_service text,
  p_window_start timestamptz,
  p_max_count integer
)
returns integer
language sql
security definer
set search_path = ''
as $$
  insert into public.usage_counters as uc (family_id, service, window_start, request_count, updated_at)
  values (p_family_id, p_service, p_window_start, 1, pg_catalog.now())
  on conflict (family_id, service, window_start) do update
    set request_count = uc.request_count + 1,
        updated_at = pg_catalog.now()
    where uc.request_count < p_max_count
  returning request_count;
$$;

revoke execute on function public.consume_rate_limit(uuid, text, timestamptz, integer) from public, anon, authenticated;
grant execute on function public.consume_rate_limit(uuid, text, timestamptz, integer) to service_role;
```

### 3.5 Access rules (RLS policies and grants)

Row-level security is enabled on all 9 tables. Every user-scoped policy uses `(select auth.uid())` so Postgres evaluates it once per statement, paired with explicit table and column grants.

```sql
alter table public.families enable row level security;
alter table public.children enable row level security;
alter table public.routines enable row level security;
alter table public.routine_steps enable row level security;
alter table public.completed_run_logs enable row level security;
alter table public.entitlements enable row level security;
alter table public.billing_webhook_events enable row level security;
alter table public.usage_counters enable row level security;
alter table public.app_config enable row level security;

-- Revoke broad default privileges before granting least privilege
revoke all on public.families, public.children, public.routines, public.routine_steps,
  public.completed_run_logs, public.entitlements, public.billing_webhook_events,
  public.usage_counters, public.app_config from public, anon, authenticated;

-- Service role (Edge Functions) gets explicit full access
grant select, insert, update, delete on public.families, public.children, public.routines,
  public.routine_steps, public.completed_run_logs, public.entitlements,
  public.billing_webhook_events, public.usage_counters, public.app_config to service_role;

-- 1. families: owner reads/creates/updates safe columns only (cannot reassign owner_user_id)
grant select, delete on public.families to authenticated;
grant insert (id, owner_user_id, free_replan_runs_used, total_mornings_completed, acquisition_source, timezone)
  on public.families to authenticated;
grant update (free_replan_runs_used, total_mornings_completed, acquisition_source, timezone)
  on public.families to authenticated;

create policy families_select_own on public.families for select to authenticated
  using (owner_user_id = (select auth.uid()));
create policy families_insert_own on public.families for insert to authenticated
  with check (owner_user_id = (select auth.uid()));
create policy families_update_own on public.families for update to authenticated
  using (owner_user_id = (select auth.uid()))
  with check (owner_user_id = (select auth.uid()));
create policy families_delete_own on public.families for delete to authenticated
  using (owner_user_id = (select auth.uid()));

-- 2. children: owner manages children inside own family (cannot mutate id or family_id)
grant select, delete on public.children to authenticated;
grant insert (id, family_id, nickname, avatar_key, color_token, sort_order, updated_at, deleted_at)
  on public.children to authenticated;
grant update (nickname, avatar_key, color_token, sort_order, updated_at, deleted_at)
  on public.children to authenticated;

create policy children_select_own on public.children for select to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = children.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy children_insert_own on public.children for insert to authenticated
  with check (exists (
    select 1 from public.families f
    where f.id = children.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy children_update_own on public.children for update to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = children.family_id and f.owner_user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.families f
    where f.id = children.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy children_delete_own on public.children for delete to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = children.family_id and f.owner_user_id = (select auth.uid())
  ));

-- 3. routines: owner manages routines inside own family (cannot reassign id or family_id)
grant select, delete on public.routines to authenticated;
grant insert (id, family_id, child_id, name, routine_type, target_time_local, days_of_week,
  reminder_enabled, reminder_lead_minutes, is_starter_template, updated_at, deleted_at)
  on public.routines to authenticated;
grant update (child_id, name, routine_type, target_time_local, days_of_week,
  reminder_enabled, reminder_lead_minutes, is_starter_template, updated_at, deleted_at)
  on public.routines to authenticated;

create policy routines_select_own on public.routines for select to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routines.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routines_insert_own on public.routines for insert to authenticated
  with check (exists (
    select 1 from public.families f
    where f.id = routines.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routines_update_own on public.routines for update to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routines.family_id and f.owner_user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.families f
    where f.id = routines.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routines_delete_own on public.routines for delete to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routines.family_id and f.owner_user_id = (select auth.uid())
  ));

-- 4. routine_steps: owner manages steps inside own family
grant select, delete on public.routine_steps to authenticated;
grant insert (id, routine_id, family_id, title, icon_key, step_kind,
  planned_minutes, min_minutes, sort_order, updated_at, deleted_at)
  on public.routine_steps to authenticated;
grant update (title, icon_key, step_kind, planned_minutes, min_minutes, sort_order, updated_at, deleted_at)
  on public.routine_steps to authenticated;

create policy routine_steps_select_own on public.routine_steps for select to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routine_steps.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routine_steps_insert_own on public.routine_steps for insert to authenticated
  with check (exists (
    select 1 from public.families f
    where f.id = routine_steps.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routine_steps_update_own on public.routine_steps for update to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routine_steps.family_id and f.owner_user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.families f
    where f.id = routine_steps.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy routine_steps_delete_own on public.routine_steps for delete to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = routine_steps.family_id and f.owner_user_id = (select auth.uid())
  ));

-- 5. completed_run_logs: owner reads and appends completed runs (immutable once recorded)
grant select on public.completed_run_logs to authenticated;
grant insert (id, family_id, child_id, routine_id, routine_type, started_at, completed_at,
  target_timestamp, bonus_minutes_kept, minutes_past_target, used_auto_replan, step_outcomes, updated_at)
  on public.completed_run_logs to authenticated;

create policy run_logs_select_own on public.completed_run_logs for select to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = completed_run_logs.family_id and f.owner_user_id = (select auth.uid())
  ));
create policy run_logs_insert_own on public.completed_run_logs for insert to authenticated
  with check (exists (
    select 1 from public.families f
    where f.id = completed_run_logs.family_id and f.owner_user_id = (select auth.uid())
  ));

-- 6. entitlements: owner reads only; written exclusively by service_role Edge Functions
grant select on public.entitlements to authenticated;

create policy entitlements_select_own on public.entitlements for select to authenticated
  using (exists (
    select 1 from public.families f
    where f.id = entitlements.family_id and f.owner_user_id = (select auth.uid())
  ));

-- 7. billing_webhook_events: closed to all client roles (service_role only)
-- 8. usage_counters: closed to all client roles (service_role only)

-- 9. app_config: intentionally public read-only version gate (zero writes for clients)
grant select on public.app_config to anon, authenticated;

create policy app_config_select_public on public.app_config for select to anon, authenticated
  using (true);
```

### 3.6 Storage rules
**None in V1.** WigglePace V1 stores zero user-uploaded files or custom photos — built-in vector illustrations (`src/theme/icons.tsx`) keep the app offline-first, fast, and free of Android storage/camera permissions and extra Google Play Families review risk.

*V2 readiness note:* If V2 adds optional custom step photos, they default to **local-only device storage** (never uploaded to Supabase Storage). Should cloud sync ever be added, create a private bucket `step-photos` with paths prefixed `{family_id}/{step_id}.webp`, 2 MB size cap, `image/webp|image/jpeg|image/png` allowlist, and matching RLS policies. Remember: **Supabase Storage files are not included in Postgres database backups**, so losing a bucket object would simply fall back to the step's built-in icon.

### 3.7 Seed data (development only)
Seeds two separate parent accounts — **Parent A (Free, 1 child Maya, 1 morning routine)** and **Parent B (Family Pro, 2 children Leo & Sam, morning + bedtime routines)** — so `sql-check.mjs` verifies cross-account isolation across every writable table.

```sql
insert into auth.users (id, email)
values
  ('11111111-1111-4111-8111-111111111111', 'parent.a@example.com'),
  ('22222222-2222-4222-8222-222222222222', 'parent.b@example.com')
on conflict (id) do nothing;

insert into public.families (id, owner_user_id, free_replan_runs_used, total_mornings_completed, timezone)
values
  ('aaaaaaaa-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111', 2, 2, 'America/Chicago'),
  ('bbbbbbbb-0000-4000-8000-000000000001', '22222222-2222-4222-8222-222222222222', 3, 14, 'America/New_York')
on conflict (id) do nothing;

-- Seed entitlements BEFORE inserting multiple children / bedtime routine for Family B
insert into public.entitlements (
  family_id, plan_tier, status, product_id, store, revenuecat_app_user_id, expires_at, last_verified_at
)
values
  (
    'aaaaaaaa-0000-4000-8000-000000000001', 'free', 'free', null, 'google_play',
    '11111111-1111-4111-8111-111111111111', null, now()
  ),
  (
    'bbbbbbbb-0000-4000-8000-000000000001', 'family_pro', 'active', 'wigglepace_pro_annual', 'google_play',
    '22222222-2222-4222-8222-222222222222', now() + interval '365 days', now()
  )
on conflict (family_id) do nothing;

insert into public.children (id, family_id, nickname, avatar_key, color_token, sort_order)
values
  ('aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'Maya', 'star', 'coral', 0),
  ('bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'Leo', 'rocket', 'indigo', 0),
  ('bbbbbbbb-1000-4000-8000-000000000002', 'bbbbbbbb-0000-4000-8000-000000000001', 'Sam', 'bus', 'teal', 1)
on conflict (id) do nothing;

insert into public.routines (id, family_id, child_id, name, routine_type, target_time_local, days_of_week)
values
  ('aaaaaaaa-2000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'School Morning', 'morning', '07:50:00', 31),
  ('bbbbbbbb-2000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', 'School Morning', 'morning', '07:45:00', 31),
  ('bbbbbbbb-2000-4000-8000-000000000002', 'bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000002', 'Calm Bedtime', 'bedtime', '20:15:00', 127)
on conflict (id) do nothing;

insert into public.routine_steps (id, routine_id, family_id, title, icon_key, step_kind, planned_minutes, min_minutes, sort_order)
values
  ('aaaaaaaa-3000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'Put on Shoes & Coat', 'shoe', 'must_do', 6, 3, 0),
  ('aaaaaaaa-3000-4000-8000-000000000002', 'aaaaaaaa-2000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'Cartoons', 'tv', 'bonus', 10, 1, 1),
  ('bbbbbbbb-3000-4000-8000-000000000001', 'bbbbbbbb-2000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'Brush Teeth', 'sparkles', 'must_do', 3, 2, 0),
  ('bbbbbbbb-3000-4000-8000-000000000002', 'bbbbbbbb-2000-4000-8000-000000000002', 'bbbbbbbb-0000-4000-8000-000000000001', 'Story Time', 'star', 'bonus', 10, 1, 0)
on conflict (id) do nothing;

insert into public.completed_run_logs (
  id, family_id, child_id, routine_id, routine_type, started_at, completed_at,
  target_timestamp, bonus_minutes_kept, minutes_past_target, used_auto_replan, step_outcomes
)
values
  (
    'aaaaaaaa-4000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001',
    'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'morning',
    now() - interval '1 day 35 minutes', now() - interval '1 day 10 minutes',
    now() - interval '1 day', 6, 0, true, '[{"step":"shoes","plannedSec":360,"actualSec":240}]'::jsonb
  ),
  (
    'bbbbbbbb-4000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001',
    'bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-2000-4000-8000-000000000001', 'morning',
    now() - interval '1 day 30 minutes', now() - interval '1 day 5 minutes',
    now() - interval '1 day', 10, 0, true, '[{"step":"teeth","plannedSec":180,"actualSec":150}]'::jsonb
  )
on conflict (id) do nothing;

insert into public.billing_webhook_events (event_id, event_type, app_user_id, event_timestamp, processing_status)
values ('rc_evt_seed_001', 'INITIAL_PURCHASE', '22222222-2222-4222-8222-222222222222', now() - interval '14 days', 'processed')
on conflict (event_id) do nothing;

insert into public.usage_counters (family_id, service, window_start, request_count)
values ('aaaaaaaa-0000-4000-8000-000000000001', 'cloud_sync', date_trunc('day', now()), 2)
on conflict (family_id, service, window_start) do nothing;

insert into public.app_config (id, min_supported_version_android, latest_version_android)
values (1, '0.1.0', '0.1.0')
on conflict (id) do nothing;
```

## 4. Access rules matrix

| Table | `anon` | signed-in owner | other signed-in user | server (`service_role`) |
|---|---|---|---|---|
| `families` | None | SELECT, INSERT, UPDATE (safe cols only), DELETE | None | Full |
| `children` | None | SELECT, INSERT (limit trigger), UPDATE (safe cols), DELETE | None | Full |
| `routines` | None | SELECT, INSERT (plan trigger), UPDATE (safe cols), DELETE | None | Full |
| `routine_steps` | None | SELECT, INSERT, UPDATE (safe cols), DELETE | None | Full |
| `completed_run_logs` | None | SELECT, INSERT (immutable once stored) | None | Full |
| `entitlements` | None | SELECT only | None | Full (Edge Functions only) |
| `billing_webhook_events` | None | None | None | Full (Edge Functions only) |
| `usage_counters` | None | None | None | Full (`consume_rate_limit`) |
| `app_config` | SELECT (`public` by design) | SELECT | SELECT | Full |

*Notes on deliberate closed/open items:* `app_config` is intentionally readable by `anon` and `authenticated` (commented `public:`) so offline/logged-out devices can check whether an outdated version must update from Google Play. `completed_run_logs` omits client `UPDATE` and `DELETE` grants intentionally so historical run logs cannot be rewritten to fake metrics (account deletion cascades cleanly via `service_role`). `billing_webhook_events` and `usage_counters` have RLS enabled with zero client policies on purpose (default-deny).

## 5. Security model

### 5.1 Assets and threats
| Asset | Threats (spoofing, tampering, exposure, abuse, DoS) | Primary defense |
|---|---|---|
| Subscription state (`entitlements`) | Tampering (forging Pro client-side), replay/spoofed webhooks, resetting 3-run Free counter | Client cannot write `entitlements`; webhooks verify shared secret + re-fetch RevenueCat REST API; DB trigger blocks counter decrement |
| Family & child records | Cross-family data leak (IDOR), attaching rows to stranger's `family_id`, Play Families PII rejection | RLS `(select auth.uid())`, composite `(id, family_id)` FKs, nickname + built-in icon only, zero ad/tracking SDKs |
| Parent email & OTP flow | Email bombing/spam via Resend, brute-force 6-digit OTP guessing | `otp_email` rate limit (5/hr via atomic `consume_rate_limit`), Supabase Auth cooldowns, short code expiry |
| Cloud sync & Edge Functions | Runaway loop inflating Supabase/Resend costs | `cloud_sync` cap (100/day atomic counter), payload size `CHECK`s (8 KB outcomes, 32 KB webhook payload) |
| Account deletion (`delete-account`) | Deleting another user's account or leaving orphan billing identifiers | Requires verified JWT (app or web OTP flow), anonymizes `billing_webhook_events.app_user_id` before deleting `auth.users` |

### 5.2 Authentication
- **Method:** Optional passwordless **6-digit email OTP** (`signInWithOtp` → `verifyOtp` with `type: 'email'`). Magic links are deliberately unused because Android mail scanners and intent handlers break them reliably.
- **Email templates (configured in Supabase Dashboard with Resend SMTP):** Update **Magic link or OTP** and **Confirm sign up** to include the 6-digit `{{ .Token }}` code cleanly.
- **Session storage & refresh:** `AsyncStorage` (`detectSessionInUrl: false`) with `supabase.auth.startAutoRefresh()` bound strictly to `AppState === 'active'` and `stopAutoRefresh()` when backgrounded.
- **Reviewer demo account:** Quiet *"Sign in with password"* link on the sign-in screen solely for the single Google Play reviewer demo account created manually in the Supabase dashboard (never hardcoded in source).
- **Parent Math Gate (`F-11`):** Randomized arithmetic challenge gates sign-in, paywall, routine editor, quick-adjust, account deletion, and external links so children cannot trigger purchases or email requests.

### 5.3 Authorization
- Database RLS policies isolate every row by `owner_user_id = (select auth.uid())`.
- Column-level `grant update (...)` prevents mutating `id`, `owner_user_id`, or `family_id`.
- Database triggers (`enforce_child_limit`, `enforce_routine_entitlement`, `guard_family_counters`) enforce plan caps and counter monotonicity server-side even against crafted REST calls.
- Paid feature access is derived strictly from server-verified `entitlements` (never client flags alone).

### 5.4 Input validation
- Postgres `CHECK` constraints validate lengths (nickname 1–15, step title 1–30, routine name 1–40), ranges (`planned_minutes` 1–120, `min_minutes <= planned_minutes`, `days_of_week` 0–127), enum values, and JSON sizes (`step_outcomes <= 8192`, `payload <= 32768`).
- Client modules validate inputs before local persistence; Edge Functions validate JSON body shapes, required headers, and allowed product IDs (`wigglepace_pro_monthly`, `wigglepace_pro_annual`).
- Zero file uploads in V1.

### 5.5 Output and browser (`site/`)
- Companion static site (`site/` on Cloudflare Pages) uses plain static HTML/text (never renders untrusted user input as raw HTML).
- Response headers configured via `site/_headers`:
  - `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://*.supabase.co; frame-ancestors 'none'; base-uri 'none';`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- Deep links (`wigglepace://...`) allowlist internal routes only; external URLs open strictly behind the Parent Math Gate.

### 5.6 Payments (Google Play Billing via RevenueCat)
- `billing-webhook` Edge Function runs with `verify_jwt = false` (`supabase/config.jsonc`) and compares the `Authorization` header against `REVENUECAT_WEBHOOK_AUTH` using constant-time byte comparison.
- Inserts `event_id` into `billing_webhook_events` with `on conflict (event_id) do nothing`; duplicates return HTTP `200` immediately without reprocessing.
- Fetches authoritative subscriber state from RevenueCat's REST API using `REVENUECAT_API_KEY` and writes `entitlements` via `service_role` (ignoring stale events where `event_timestamp < last_event_at`).
- Allowlists product IDs (`wigglepace_pro_monthly`, `wigglepace_pro_annual`). `BILLING_ISSUE` maps to `grace_period` (keeps Pro while Play retries) or `account_hold` (calm parent banner).
- `sync-entitlement` Edge Function (JWT required) lets the app refresh its own verified state after purchase or Restore Purchases if a webhook is delayed.

### 5.7 Secrets
- **Public (safe inside `EXPO_PUBLIC_*` and APK):** `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` (Test Store key inside Expo Go), `EXPO_PUBLIC_SENTRY_DSN`.
- **Server-only (`supabase secrets set`, NEVER in git/APK/docs):** `SUPABASE_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH`, `REVENUECAT_API_KEY`.
- **Rotation:** Rotate `REVENUECAT_WEBHOOK_AUTH` simultaneously in RevenueCat dashboard and Supabase secrets; rotate `SUPABASE_SECRET_KEY` and `REVENUECAT_API_KEY` immediately on suspected leak and redeploy affected Edge Functions.

### 5.8 Abuse and limits
- `core/paid-gate` mirrors server limits for calm UX messaging; Postgres enforces them authoritatively via `consume_rate_limit(family_id, service, window_start, max_count)`:
  - `otp_email`: **5 requests / hour** per family/email.
  - `cloud_sync`: **100 sync writes / day** per family.
- Supabase Auth rate limits prevent brute-forcing 6-digit OTPs or reviewer passwords.

### 5.9 Privacy and account deletion
- **Google Play Families Policy:** Zero ads, zero `AD_ID` (stripped in `app.json`), zero third-party analytics SDKs, zero behavioral profiling. Child profiles store first name/nickname + built-in avatar icon only.
- **Error monitoring (Sentry):** `sendDefaultPii: false`, IP masking enabled in Sentry project settings, and `beforeSend` scrubs emails, tokens, and child nicknames. Disclosed cleanly in Google Play's Data Safety form.
- **What is kept / removed on account deletion (`delete-account` Edge Function, shared by in-app button behind Math Gate and `site/` web deletion page after OTP sign-in):**
  1. Anonymize `billing_webhook_events.app_user_id` → `'deleted-' || left(encode(digest(old_uid, 'sha256'), 'hex'), 16)` (preserves billing audit uniqueness without personal identifiers or foreign-key link).
  2. Delete the parent user via `supabaseAdmin.auth.admin.deleteUser(uid)`, which cascades deletion of `families`, `children`, `routines`, `routine_steps`, `completed_run_logs`, `entitlements`, and `usage_counters` (no Storage objects exist in V1).
  3. On-device **Reset Local Data** wipes `expo-sqlite` and `AsyncStorage` immediately for offline-only parents.
- **Data retention & export:** Active cloud data stays until deletion. Local-first export/share isn't required in V1; billing receipts live inside Google Play.

### 5.10 Dependencies and operations
- Locked `package-lock.json` committed; periodic `npm audit` and `npx expo-doctor` runs before each release build.
- **Backups:** Production (`wigglepace-prod`, Supabase Pro) runs daily automated backups; run one restore drill onto a scratch project before launch. Dev (`wigglepace-dev`, Free) holds synthetic seed data only.
- **Version retirement:** `app_config.min_supported_version_android` lets us calmly prompt outdated binaries to update via Google Play without locking out offline morning runs.

## 6. OWASP Top 10 check
- **A01 Broken Access Control:** RLS enabled on all 9 tables, composite `(id, family_id)` FKs, column-level update grants, and zero client write access to `entitlements`/`billing_webhook_events`/`usage_counters`.
- **A02 Cryptographic Failures:** TLS everywhere (Supabase Cloud, RevenueCat, Cloudflare Pages), constant-time webhook secret check, `SUPABASE_SECRET_KEY` and API keys kept exclusively in Edge Function secrets, zero plaintext passwords stored.
- **A03 Injection:** Parameterized Supabase queries/SDK calls and typed Deno/TS handlers; zero raw SQL string concatenation anywhere.
- **A04 Insecure Design:** Offline-first morning engine isolates kids from network errors; server-authoritative entitlements, monotonic free-run counters, and Math Gate before sensitive parent actions.
- **A05 Security Misconfiguration:** Explicit `revoke all` followed by least-privilege `grant`s, `verify_jwt = true` by default (only `billing-webhook` sets `false` with shared secret), Cloudflare Pages CSP/HSTS headers, `AD_ID`/`USE_EXACT_ALARM`/`USE_FULL_SCREEN_INTENT` blocked in `app.json`.
- **A06 Vulnerable and Outdated Components:** `package-lock.json`, `npx expo-doctor` (20/20), `npm audit` checked pre-release, minimal SDK footprint (no ad/analytics SDKs).
- **A07 Identification and Authentication Failures:** 6-digit email OTP with Resend SMTP + rate limits, `detectSessionInUrl: false`, `AppState`-bound auto-refresh, reviewer password restricted to one demo account.
- **A08 Software and Data Integrity Failures:** RevenueCat webhooks verified by shared secret + unique `event_id` + authoritative REST fetch; Expo Update pinned by `runtimeVersion: { policy: "fingerprint" }`.
- **A09 Security Logging and Monitoring Failures:** Structured `requestId` logs (`core/logger`) redact emails/tokens/nicknames; Sentry scrubs PII (`sendDefaultPii: false`) paired with Google Play Android Vitals.
- **A10 Server-Side Request Forgery (SSRF):** Edge Functions call only hardcoded official Supabase and RevenueCat HTTPS origins — never user-supplied URLs.

## 7. Security tests for Phase 7
Run against `wigglepace-dev` (creating unique test rows and cleaning them up at the end):
- [ ] **Cross-account isolation (every table):** Parent A cannot `SELECT`, `INSERT`, `UPDATE`, or `DELETE` Parent B's rows in `families`, `children`, `routines`, `routine_steps`, `completed_run_logs`, or `entitlements`; `anon` gets zero rows everywhere except `app_config`.
- [ ] **Cross-family FK attack:** Parent A inserting a `routine` with `child_id = Maya` fails if `family_id = Family B` (and fails with `child_id = Leo`, `family_id = Family A`).
- [ ] **Self-upgrade blocked:** Signed-in client attempting `UPDATE entitlements SET plan_tier = 'family_pro'` or `INSERT INTO entitlements` fails with `42501`.
- [ ] **Counter rollback blocked:** Signed-in Free parent attempting `UPDATE families SET free_replan_runs_used = 0` raises trigger exception.
- [ ] **Plan-limit bypass blocked:** Free parent attempting to insert a 2nd active child or a `bedtime`/`afternoon` routine fails cleanly inside DB triggers.
- [ ] **Forged webhook rejected:** `POST /billing-webhook` with missing or wrong `Authorization` header returns HTTP `401` and writes zero rows.
- [ ] **Replayed webhook idempotent:** Sending the same `event_id` twice returns HTTP `200` both times and inserts exactly **1** row in `billing_webhook_events`.
- [ ] **Out-of-order webhook safe:** Authoritative REST fetch overwrites stale event order cleanly without downgrading an active subscriber.
- [ ] **Account deletion cascade:** Calling `delete-account` removes auth user + all family rows while anonymizing `billing_webhook_events.app_user_id`; calling a second time returns clean "already deleted" status.
- [ ] **Ten at once (`Promise.all`) concurrency tests:**
  1. 10 concurrent `children` inserts for a Free family → exactly **1** succeeds.
  2. 10 concurrent `routines` inserts for a Free family → exactly **1** succeeds.
  3. 10 concurrent `consume_rate_limit(..., max_count = 5)` calls → exactly **5** return a row, **5** return empty.
  4. 10 concurrent identical `billing-webhook` deliveries → exactly **1** event row inserted, all return HTTP `200`.

## 8. Migration notes for later versions
- **Never edit an applied migration.** Every schema change ships as a new timestamped file under `supabase/migrations/` tested first with `sql-check.mjs`, then pushed to `wigglepace-dev` via `npm run db:push` and audited with `npx supabase db advisors --remote --fail-on warn`.
- **V2 (iPhone + Evening Prep + optional local photos):** Additive only — `store` already allows `'app_store'`. Evening Prep adds a nullable flag or new `evening_prep_items` table with `(routine_id, family_id)` FK; optional local `photo_uri` stays on-device and never alters existing V1 cloud sync payloads.
- **V3 (Multi-device co-parent sync):** Add `public.family_members (family_id, user_id, role)` and widen RLS helper policies from `owner_user_id = (select auth.uid())` to `exists (select 1 from public.family_members ...)` — backfilling existing owners in one transaction with zero changes to primary keys or mobile table names.
