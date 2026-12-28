# WigglePace: Product requirements
> Status: Approved 2026-12-28

## 1. Summary
WigglePace is an Android-first, shared-screen visual routine timer for parents of ADHD or time-blind kids (ages 5–10) who are tired of yelling every weekday morning to get out the door on time. It solves the moment every existing kids' timer breaks: when a child wakes up late or stalls on shoes.

Its one thing is the **Bonus-Time Bank + Calm Auto-Replan**. Parents set a hard "Out the Door" time and tag steps as *Must-Do* or *Bonus*. If a child stalls, WigglePace calmly shrinks or drops Bonus minutes (like cartoons or play time) first—never turning angry red. If they finish a step early, those minutes flow straight back into the Bonus Bank.

- **The money:** $7.99/month or $49.99/year family plan (65% yearly share assumed, 15% Google Play fee → $3.93/month net per payer). Reaching $1,000/month takes 264 paying families. The likely Year-1 Android case (250 installs/week at 0.98% conversion) reaches **102 payers and $362/month** at month 12—**intentionally a stepping stone toward $1,000/month when iPhone launches in V2**.
- **The moment to pay:** After 3 free Bonus-Time auto-replan mornings (no card upfront), Morning 4—or adding a 2nd child or Bedtime routine—opens a parent-gated 7-day Google Play trial on the $49.99/year plan.
- **Version 1:** 10 core features plus 5 Play Store and Families Policy must-haves. Cuts virtual pet/RPG games, two-device sync, custom photos, home-screen widgets, and evening prep.
- **What decides it:** Whether Android parents will pay $49.99/year for Bonus-Time auto-replanning when $2.99–$7.99 one-time kids' timers sit beside it—tested before building through 5 parent talks and a priced waitlist page.

## 2. Problem
Weekday mornings with ADHD or time-blind kids (ages 5–10) fall apart the moment one step runs long. Parents end up doing rushed backward math in their heads and playing the "bad guy" yelling at every transition. As documented in [00-idea-analysis.md](00-idea-analysis.md), existing Android kids' timers run fixed countdowns that break when a child oversleeps or dawdles, leaving parents to manually pause, skip, or abandon the timer—while heavy RPG chore apps overwhelm morning workflows with setup and game mechanics.

## 3. Target users

### Primary persona
Parents of 1–3 children (at least one ADHD, autistic, or time-blind, ages 5–10) using an Android phone or tablet during weekday school mornings. They have a fixed bus or drop-off deadline, feel guilty about morning yelling, and already pay—or would pay—for calm tools that build child independence without adding screen-time battles.

### Secondary persona
General school-run parents of ages 4–8 who want a gentle visual morning and bedtime routine timer with less nagging.

### Jobs to be done
1. Get children out the door by a hard deadline without yelling or losing track of time.
2. Make remaining time visible to kids who cannot read clocks well, without triggering meltdown panic.
3. Absorb late wake-ups or stalled steps automatically without manual recalculation.
4. Keep afternoons and bedtimes predictable year-round, including school breaks.

## 4. Positioning

### The one thing
*"When my kid stalls on shoes, WigglePace automatically trims their cartoon minutes instead of making me yell—and if they hurry, they win the minutes back."*

**Measured against the 3 closest Android rivals** (live Google Play pages read 2026-12-28) plus the top ADHD-kids subscription rival:

| Product | Price | Backward leave time? | Live auto-replan on stall? | Multi-kid shared run? |
|---|---|---|---|---|
| **Happy Kids Timer** (1M+ Play) | Free / $2.99 one-time | No (fixed countdowns) | No (manual pause only) | No (single child) |
| **LittleWins** (10K+ Play) | Free / $7.99 one-time | No (fixed checklist/timers) | No | Yes |
| **Kids Timer: Routine & Chores** (5K+ Play) | Free / $4.99 one-time | No (fixed countdowns) | No (manual 5-min postpone) | No (single child) |
| **Joon** (6.5K iOS ratings) | $12.99/mo or $89.99/yr | No (RPG quest tracker) | No | Yes (separate devices) |
| **WigglePace (V1)** | **$7.99/mo or $49.99/yr** | **Yes (hard door time)** | **Yes (<100 ms, 0 parent taps)** | **Yes (up to 3 kids, 1 device)** |

When a child stalls 10 minutes on breakfast, WigglePace recomputes every remaining step and updates the Bonus-Time Bank in under 100 ms with **zero parent taps**. In all three Android rivals, the parent must manually intervene, postpone, or abandon the morning run.

### Against the alternatives
- **Vs. one-time kids' timers ($2.99–$7.99):** They are static countdowns that break on real, messy mornings. WigglePace adapts live and protects mornings, afternoons, and bedtimes in one family plan.
- **Vs. Joon ($89.99/yr):** Joon gamifies chores with a virtual pet RPG across devices, but doesn't pace a live school-run deadline. WigglePace is calmer, nearly half the price, and uses *real-world* bonus minutes instead of virtual coins.
- **Vs. phone alarms:** Alarms only yell at the parent at a fixed minute; they don't show a child *what* to do next or *why* cartoon time shrank.

## 5. Business model and pricing

| Plan | Price (monthly / yearly) | For | Includes | Limits |
|---|---|---|---|---|
| **Free** | $0 | Cautious parents testing one child | 3 full Bonus-Time auto-replan mornings (no card upfront); then 1 basic fixed countdown routine forever | 1 child, 1 routine; live auto-replan, 2nd/3rd child, and Bedtime/Afternoon routines locked after 3 runs |
| **Family Pro** | $7.99/mo or $49.99/yr *(7-day free trial on annual)* | ADHD & school-run families | Unlimited Bonus-Time auto-replan runs, up to 3 kids on one shared device, Morning/Afternoon/Bedtime routines, parent quick-adjust controls, optional cloud backup/restore | Single shared device in V1 (multi-device sync arrives in V3) |

### The moment to pay
On Sunday night, a parent finishes a 2-minute setup (Bus at 7:50 AM, 4 Must-Do steps, 10-min "Cartoons" Bonus step) and tries the interactive 10-minute sock-stall preview. Monday through Wednesday run free with zero card required: the child sees their Bonus bar dip when they stall on shoes, races to finish, and wins 4 cartoon minutes back—without the parent yelling. On **Thursday morning (Run #4)**—or sooner if the parent adds a second child or sets up Bedtime—a parent-gated screen celebrates the 3 completed mornings and offers a **7-day free trial on $49.99/year** (or $7.99/month). Checking the primary persona's normal week: every active family reaches the limit by Day 4.

About 97–99% of Android installers will stay free or lapse; because routines run locally on-device with zero AI or per-run server cost, carrying free users costs effectively $0/month.

### Prices compared
Modeled with `reach.mjs --phone` (15% Google Play fee, $0.05/user/mo variable cost, $35/mo fixed costs, 65% annual share, Google Play churn curve) at a realistic Year-1 Android organic pace of **250 installs/week** (~0.98% install-to-paid):

| Price & model | Who buys it | Left per payer/mo | Payers for $1K/mo | Installs/wk for $1K/mo | Likely Month 12 (250/wk) |
|---|---|---:|---:|---:|---|
| $3.99/mo or $19.99/yr | General parents | $1.63 | 635 | 1,654/wk | 102 payers · **$130/mo** |
| $5.99/mo or $39.99/yr | Budget ADHD parents | $3.08 | 336 | 866/wk | 102 payers · **$277/mo** |
| **$7.99/mo or $49.99/yr (Chosen)** | **ADHD / time-blind school-run parents** | **$3.93** | **264** | **677/wk** *(466/wk at 1.4%)* | **102 payers · $362/mo** |

**Why $7.99/mo or $49.99/yr:** It matches what ADHD-family buyers already anchor against (nearly half of Joon's $89.99/yr) while making Year-1 Android realistic as a **$300–$400/month stepping stone**. Crossing **$1,000/month** is planned for V2 when iPhone launches (~3x higher App Store conversion median per RevenueCat 2026).

All purchases go through **Google Play Billing** (no Paddle inside the app). Annual plans include a 7-day free trial; monthly plans charge immediately. Parents cancel or change plans directly in Google Play Subscriptions (linked inside Settings). Refunds follow Google Play's standard policy.

## 6. Success metrics
- **North star:** Completed on-time routines per week (finished at or before the target door/bed time).
- **Activation:** Parent completes setup **and** finishes 1 full routine with auto-replan within 48 hours of install (target **≥40%**, `assumption`).
- **Conversion targets (Google Play):** Install → trial **≥3.0%** (`assumption`, vs. ~2.8% median implied); trial → paid **≥32.5%** (RevenueCat 2026 Play benchmark); Day-14 retention **≥30%** (`assumption`).
- **Monthly churn target:** Match or beat Google Play subscription renewal curve (1st monthly renewal ≥57.6%, 1st annual renewal ≥49.0%; involuntary billing failures mitigated via grace period/account hold).
- **Revenue goals:**
  - V1 Android Year-1 stepping stone: **$300–$400/month** (~85–110 active payers at ~250 installs/week, 15% Play fee, $35/mo fixed).
  - V2 combined Android + iPhone: **$1,000/month** (264 active payers at $3.93 net/payer).

## 7. Versions overview

| Version | Goal | Headline features | Opens when |
|---|---|---|---|
| **V1: Paid Android MVP** | First paying families on Google Play; prove Bonus-Time auto-replan earns $49.99/yr | Backward leave-time editor, Bonus-Time auto-replan engine, shared-screen kid runner (up to 3 kids), Morning/Afternoon/Bedtime, 3 free runs + Play Billing, Families Policy guardrails, companion site | Immediately after demand test passes (planning continues meanwhile) |
| **V2: iPhone + Retention** | Cross $1,000/month via iOS (~3x conversion) & cut churn | iPhone launch (requires $99/yr Apple dev + test iPhone), home-screen quick-start widget, 2-min Evening Prep ("pack tonight = +5 bonus min"), custom step photos | **50+ paying Android families** and **≥30% Day-14 retention** |
| **V3: Multi-Device Family** | Increase family LTV & reduce churn for older kids | Two-device live sync (parent phone + child tablet), co-parent sharing, optional printable reward certificates / gentle streak badges | **$1,000+ MRR**, **≤8% monthly churn**, and repeated parent requests |

Three versions keep V1 tight for 10 hours/week while separating platform expansion (iPhone in V2 per the Android-first rule) from complex real-time sync (V3).

## 8. Version 1: Paid MVP (detailed)

### Goal and exit criteria
V1 ships on Google Play (after passing the 12-testers / 14-days closed testing gate and Google Play Families Policy review), processes live monthly/annual subscriptions via Google Play Billing, runs completely offline for daily mornings, and completes real-device verification of Bonus-Time auto-replanning with zero harsh/red meltdown states.

### Features

#### F-01 Backward Leave-Time & Must-Do/Bonus Routine Editor · must · earns: pays
As a parent, I want to set a hard "Out the Door" (or "Lights Out") time and build a routine of Must-Do and Bonus steps so WigglePace calculates when we need to start.
- Supports 3 starter templates: *School Morning (5–7)*, *School Morning (8–10)*, and *Calm Bedtime*.
- Each step has: name (1–30 chars), built-in friendly icon, type (**Must-Do** or **Bonus**), `plannedMinutes` (integer ≥1), and for Must-Do steps an optional `minMinutes` floor (integer ≥1 and ≤ `plannedMinutes`, default = `plannedMinutes`).
- Computes `startTime = targetTime - sum(plannedMinutes)` immediately on every edit and displays a non-blocking banner if `startTime` is already in the past.
- Supports drag/arrow reordering, editing, deleting, and tagging routine type (`Morning`, `Afternoon`, `Bedtime`).

#### F-02 Bonus-Time Bank & Calm Auto-Replan Engine · must · earns: pays
As a parent, I want the timer to automatically shrink Bonus minutes when we run behind—and add saved minutes back when my child finishes early—so I stop doing mental math or yelling.
- Deterministic calculation on every tick (1 s) and within **100 ms** of any user action (`Done`, `+2 min`, `+5 min`, `Skip`, `Start now`, `Change leave time`):
  - `available = targetTime - now` (seconds).
  - `mustPlanned = sum(remaining Must-Do plannedMinutes * 60)` (excluding the active step's already-elapsed time or using remaining planned duration consistently).
  - `bonusPlanned = sum(remaining Bonus plannedMinutes * 60)`.
  - `slack = available - mustPlanned`.
- **Ahead / On time (`slack >= bonusPlanned`):** Must-Do and Bonus steps keep full planned duration; any extra `slack - bonusPlanned` displays as surplus banked minutes in the Bonus Bank.
- **Behind inside Bonus buffer (`0 <= slack < bonusPlanned`):** Must-Do steps stay untouched. Bonus steps shrink or drop in **reverse order (last Bonus step to first, down to 0 min)** so total remaining duration fits `targetTime`, with a calm message (e.g., *"Cartoons trimmed by 4 min — finish early to earn it back!"*).
- **Behind past all Bonus (`slack < 0`):** Bonus Bank calmly shows `0 min` with an amber/neutral state (*"Bonus paused — catch up to earn it back"*, **never angry red**). Remaining Must-Do steps shrink proportionally down to their `minMinutes` floors. If even `sum(minMinutes)` exceeds `available`, the runner displays a calm projected finish time (`+X min past target`) without blocking completion.
- Pure, deterministic scheduling logic covered by automated unit tests for late start, mid-step overrun, early finish recovery, zero-bonus routine, and past-target overflow.

#### F-03 Kid-Friendly Shared-Screen Visual Runner · must · earns: stays
As a child (ages 5–10), I want one giant, calm visual step at a time with a shrinking time shape and Bonus Bank bar so I know what to do without reading small numbers.
- Displays only the current step's large icon and short title, a smooth shrinking progress ring/bar (with calm teal → warm amber transition; never red), the live **Bonus Minutes** bar, an "Up Next" preview chip, and a single **48dp+ "All Done!"** button.
- Keeps the screen awake while a routine is actively running.
- Offers an optional toggleable gentle chime (soft bell, no harsh alarm buzzer) and on-device text-to-speech announcing step transitions (e.g., *"Time for shoes! 4 minutes"*).
- Supports offline operation with zero network calls during a run.

#### F-04 Multi-Kid Sibling Switcher & Shared Lanes · must · earns: pays
As a parent of multiple kids, I want up to 3 child profiles running on one shared kitchen-counter device so siblings can pace themselves side by side.
- Free plan allows **1 child**; Family Pro allows **up to 3 children**, each with a first name/nickname (1–15 chars), built-in avatar icon, and calming color accent.
- When 2+ kids have active routines, a top sibling switcher bar displays each child's avatar, active step icon, and live Bonus Minutes badge so taps switch views in <150 ms without resetting either child's timer.
- Completing a step for Kid A never alters Kid B's elapsed time or Bonus Bank.

#### F-05 Mid-Morning Parent Quick-Adjust Controls · must · earns: stays
As a parent, I want quick parent-gated adjustments mid-run when real life happens (late wake-up, spilled milk) without overwriting tomorrow's saved template.
- Accessible via a discreet parent icon protected by the Math Gate (`F-11`).
- Provides four one-tap actions: **Woke up late — replan from now**, **+2 min / +5 min on current step**, **Skip step for today only**, and **Change today's leave time**.
- All adjustments mutate only today's active run snapshot; the saved routine template remains unchanged.

#### F-06 Calm Finish Celebration & On-Time Summary · must · earns: stays
As a parent and child, we want a calm celebration at the end of a routine and an honest summary of where time went—with zero streak shame for bad mornings.
- When the final step finishes, shows a friendly completion animation/card, total Bonus Minutes kept, and whether the routine finished on time or `+X min` past target.
- Parent summary (expandable or behind gate) lists planned vs. actual minutes per step for the completed run so parents spot chronic bottlenecks (e.g., *"Shoes took 7 min vs. 3 min planned"*).
- Tracks cumulative **Total Mornings / Stars Earned** that never reset to 0 after a skipped day.

#### F-07 First-Run 2-Minute Parent Onboarding · must · earns: brings
As a first-time parent, I want to set up my child's school morning and *see* auto-replanning work in under 2 minutes before tomorrow morning begins.
- 3 quick steps: (1) pick a template & child nickname, (2) set weekday "Out the Door" time, (3) choose 1 Bonus step (default *Cartoons / Free Play, 10 min*).
- Ends with a 1-tap interactive **"Try a 10-min sock stall"** preview that visibly trims Bonus minutes in real time, then returns the plan to normal—no account sign-up required.
- Completing onboarding lands the parent straight on the ready routine card for tomorrow.

#### F-08 3 Free Auto-Replan Mornings & Parent-Gated Paywall · must · earns: pays
As the founder, I want parents to experience 3 real Bonus-Time mornings free and then see a clear, honest Family Pro offer inside the app.
- Counts completed Bonus-Time auto-replan runs locally (persisted across app restarts; max 3 free runs per install/account).
- Attempting to start Run #4, add a 2nd child, or create a 2nd/Bedtime/Afternoon routine opens the Math Gate (`F-11`) followed by the Family Pro paywall.
- Paywall displays exact localized Google Play price ($7.99/mo or $49.99/yr), 7-day free trial terms on annual, explicit renewal & cancellation instructions, and **Restore Purchases**.
- If a parent declines or cancels after trial, the app falls back cleanly to **1 child + 1 basic fixed countdown routine** (no live auto-replan) with all saved data preserved.

#### F-09 Offline-First Local Storage & Optional Parent Account Sync · must · earns: stays
As a parent, I want routines to work reliably offline with no sign-up, and optionally sign in to back up my routines and restore my subscription on a new phone.
- Full create, edit, run, and history flows succeed in Airplane Mode with zero account required.
- Behind the Math Gate (`F-11`), Settings offers optional parent email sign-in via a **6-digit email verification code** (no magic links to break on Android).
- Includes a quiet *"Sign in with password"* link on the sign-in screen solely for the single Google Play reviewer demo account.
- If two devices edit the same routine later, newest `updatedAt` timestamp wins per routine (documented for sync predictability).

#### F-10 Gentle Routine-Start Reminder Notification · should · earns: stays
As a parent, I want an optional weekday morning reminder when it is time to start the routine, without breaking Google Play alarm policy.
- Defaults to off until enabled during or after onboarding via a clear pre-permission primer explaining why notifications help.
- Uses standard `SCHEDULE_EXACT_ALARM` (if the user grants it in system settings) with graceful fallback to standard inexact notification scheduling when denied or revoked on Android 14+.
- Explicitly **must NOT** declare `USE_EXACT_ALARM` or `USE_FULL_SCREEN_INTENT` in the Android manifest, preventing Play policy rejections.

#### F-11 Parent Math Gate & Google Play Families Guardrails · must · earns: required
As a parent and Play Store reviewer, I want child-safe guardrails around every purchase, external link, and account action.
- Randomized simple math challenge (e.g., `7 × 4 = ?` or `14 + 9 = ?`) blocks access to: paywall/purchases, routine editor, settings, account sign-in/deletion, and external links (Privacy, Terms, Play Subscriptions).
- **Zero ads**, **zero behavioral/ad tracking SDKs**, and **zero child PII** sent to servers (child profiles hold first name/nickname + built-in avatar only; no birthdate, photo, school name, or location).
- Passes Google Play's Families Policy self-declaration with Teacher-Approved-compatible defaults.

#### F-12 Google Play Billing & Server-Verified Entitlements · must · earns: required
As a paying parent, I want purchases, trials, renewals, and restorations to work accurately via Google Play.
- Offers monthly (`$7.99/mo`) and annual (`$49.99/yr` with 7-day free trial) auto-renewing subscriptions exclusively through Google Play Billing.
- Server verifies and mirrors subscription status from store webhooks (idempotent event handling); Pro access is determined from verified server/cached entitlement state—never client-trusted flags alone.
- Supports **Restore Purchases**, Play grace-period / account-hold billing prompts (mitigating the 31% Android involuntary churn), and a direct link to Google Play Subscriptions for cancellation or plan changes.

#### F-13 In-App & Web Account Deletion · must · earns: required
As a parent, I want to permanently delete my account and cloud data either inside the app or from the web, matching Google Play policy.
- Settings (behind Math Gate) includes **"Delete Account & Cloud Data"** with clear confirmation showing what will be removed (parent login, synced routines, run history).
- Companion website (`site/`) includes a matching web deletion request page reachable without installing the app.
- Deletion removes the parent account and all associated cloud rows in one operation; local-only users can also tap **"Reset Local Data"** to wipe device storage.

#### F-14 Minimum-Version Check & Companion Website (`site/`) · must · earns: required
As the founder, I need to retire unsafe old versions remotely and provide the public URLs Google Play requires.
- At startup (when online), the app checks one public minimum-version value; if below it, shows a calm *"Please update WigglePace"* screen with a Play Store link. Offline installs continue running uninterrupted.
- Static companion website (`site/`, no build step) ships: landing page (grows from the demand-test page), Families-compliant Privacy Policy, Terms of Service, Support contact email, and Account Deletion page.

#### F-15 Accessibility & Calm Visual Standards · must · earns: required
As a parent or neurodivergent child, I want the app to be readable, calm, and usable one-handed on any Android phone or tablet.
- All interactive targets are **≥48dp × 48dp** with main actions inside thumb reach.
- Layouts remain intact without clipping or overlapping text at **200% system font scale**.
- Both light and dark calm themes meet readable contrast ratios; Android system back gesture works consistently on every screen.
- State changes (on track, Bonus trimmed, Bonus paused) always pair **icon + plain text + progress shape**, never color alone.

### Monetization in V1
Google Play auto-renewing subscriptions only (`$7.99/mo` or `$49.99/yr` with 7-day trial on annual), unlocked after 3 free auto-replan mornings. No ads, no loot boxes, no virtual currency, no lifetime tier at launch (kept simple for clean price testing).

### Out of scope for V1
| Left out | Why not now | Version |
|---|---|---|
| Virtual pet / RPG game & coin shop | Adds 4–6 weeks of art/economy work; real-world Bonus Bank is the reward | V3 |
| Two-device real-time sync (parent phone ↔ child tablet) | Adds sync conflicts and push bugs; 1 shared counter device works for V1 | V3 |
| Custom step photos & camera/storage permissions | Extra Play Families review scrutiny; built-in icons are fast and clean | V2 |
| Home-screen quick-start widget | Native Android widget overhead slows V1 launch | V2 |
| 2-minute Evening Prep checklist (+5 bonus min tomorrow) | Good retention hook, not needed to prove parents pay for mornings | V2 |
| iPhone / iPad app | Android-first standing rule (no Mac here; deferred until Android proves out) | V2 |
| Printable reward certificates | PDF/share-sheet scope that doesn't affect Week-1 purchase decisions | V3 |

## 9. Version 2 (outline)
**Goal:** Cross **$1,000/month** by launching on iPhone (capturing ~3x higher App Store conversion) and lift long-term retention past school breaks.
- `V2-01` iPhone & iPad release (requires Apple Developer $99/yr and a physical iPhone to test; no Mac-only workflows).
- `V2-02` Home-screen quick-start countdown widget.
- `V2-03` 2-minute Evening Prep mode ("pack bag tonight = +5 Bonus min tomorrow").
- `V2-04` Optional custom step photos stored locally on-device.
**Opens when:** **50+ paying Android families** and **≥30% Day-14 retention**.

## 10. Version 3 (outline)
**Goal:** Grow family lifetime value and cut churn as kids get older.
- `V3-01` Live multi-device family sync (parent phone monitors child's tablet across rooms) and co-parent invites.
- `V3-02` Non-punitive milestone badges / printable certificates.
- `V3-03` Optional gentle mascot companions (only if V1/V2 feedback shows kids lose interest without one).
**Opens when:** **$1,000+ MRR**, **≤8% monthly churn**, and repeated requests from paying families.

## 11. Non-goals and anti-goals
- **Non-goals:** Full-day adult calendar planner, RPG video game, social/community feed, ad-supported free product, medical/clinical ADHD treatment tool.
- **Anti-goals (failures even if code works):**
  - Harsh red screens, loud buzzers, or broken-streak resets that trigger child meltdowns.
  - Google Play Families Policy rejection (ads, tracking SDKs, un-gated purchases, or child PII).
  - Day-1 paywall backlash generating 1-star Play Store reviews.
  - Losing an active morning run or failing to start when offline.

## 12. Risks, assumptions, open questions
- **Riskiest guess (test first):** Android parents will pay **$49.99/year** for WigglePace's Bonus-Time auto-replan rather than buying a $2.99–$7.99 one-time kids' timer (`Happy Kids Timer`, `LittleWins`, `Kids Timer`). Tested pre-build via 5 parent talks and a priced waitlist page.
- **Google Play Families Policy review:** Child-facing apps face stricter review of SDKs, disclosures, parent gates, and privacy policy. *Mitigation:* zero ads, zero tracking SDKs, math gate on all parent actions, local-first child nicknames only.
- **12-testers / 14-days closed testing gate:** Personal Google Play accounts created after Nov 13, 2023 must keep 12 testers opted in for 14 straight days before Production unlocks. *Mitigation:* recruit 20 families during the demand test and marketing plan.
- **Android involuntary billing churn (31% of Play cancellations):** *Mitigation:* Play grace periods, account hold, and calm billing-issue banners in Settings.
- **Summer-break seasonality:** School-only routines drop off June–August. *Mitigation:* Bedtime & Afternoon routines are included in V1 Pro.
- **Founder fit ("Weak fit" noted in Phase 0):** B2C requires steady parent-facing content and ASO iteration. *Mitigation:* small, focused V1 on 10 hrs/week; revisit continuation honestly at the demand-test stop.
- **Key assumptions:** 10 hrs/week founder time; ~250 organic Android installs/week Year-1 pace; 65% annual plan share; trademark check (`tmsearch.uspto.gov`, `euipo.europa.eu`) still to be done by you before launching or buying domains.
- **User calls:** Pivoted from adult ReplanAM (40/100 Rethink) to Kids' School-Run Timer (53/100) and accepted Year-1 Android ($300–$400/mo) as a stepping stone to $1,000/mo with V2 iPhone.

## 13. Screens in V1
1. **First-Run Onboarding (3 steps + interactive stall preview)** — fast setup and live Bonus-Time demo.
2. **Home / Today's Routines** — sibling cards, next scheduled target time, Start button, locked Bedtime/Afternoon indicators for free users.
3. **Active Kid Visual Runner** — current giant step, shrinking timer ring, Bonus Bank bar, Up Next chip, sibling switcher (Pro), 48dp+ "All Done!" button.
4. **Calm Finish Celebration & Summary** — Bonus Minutes kept, total stars earned, optional parent planned-vs-actual breakdown.
5. **Parent Math Gate Modal** — blocks editor, billing, settings, account, and external links.
6. **Routine & Step Editor** — target leave/bed time, computed start time, Must-Do/Bonus step list with durations & min floors, reorder/delete.
7. **Mid-Morning Parent Quick-Adjust Sheet** — replan from now, +2/+5 min, skip today, change today's leave time.
8. **Parent-Gated Paywall / Trial Offer** — $7.99/mo vs. $49.99/yr (7-day trial), benefits, cancellation terms, Restore Purchases.
9. **Settings** — optional parent email OTP sign-in (+ quiet reviewer password link), reminder permission primer & toggle, Restore Purchases, Manage Subscription (Play link), Privacy/Terms/Support links, Delete Account & Reset Local Data.
10. **System States** — Empty (no routines), Offline notice (reassures local works), Force-Update prompt.

## 14. Brand feel
**Warm storybook calm.** Soft morning-paper background (no harsh stark white or dark-neon anxiety), chunky friendly built-in icons, soothing teal (on track), warm amber (Bonus trimmed/paused), and soft sage (completed)—**never angry alarm-clock red**. Giant, rounded one-tap kid buttons, generous breathing room, gentle soft-bell audio, zero clutter, zero gamified casino pop-ups.
