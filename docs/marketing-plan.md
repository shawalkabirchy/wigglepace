# WigglePace: Marketing plan
> Status: Approved 2026-12-28

## 1. Who we reach and what we say
- **Segment:** Parents of 1–3 kids (at least one ADHD, autistic, or time-blind, ages 5–10) using Android phones or tablets for weekday school runs.
- **Promise (in parents' words):** *"End the 7:40 AM shoe meltdown without yelling. When your child stalls, WigglePace calmly trims Bonus cartoon minutes first—never turning angry red—and gives them back when they hurry."*
- **Price:** **$7.99/month or $49.99/year** family plan on Google Play (up to 3 kids, Morning/Afternoon/Bedtime, after 3 free auto-replan mornings + 7-day trial on annual). Founding first 10 families get **$33.99/year** (see [first-ten.md](first-ten.md)).
- **Honest proof today:** Live interactive 10-minute sock-stall preview ([demand-test/index.html](../demand-test/index.html)) and verified Play Store gap—none of the three Android kids' timers checked in Phase 1 (Happy Kids Timer, LittleWins, Kids Timer) offers backward leave-time planning or live auto-replanning. No user counts or testimonials claimed until real families use it.

## 2. The numbers
Working back from PRD §6's Year-1 Android stepping-stone goal (**$350/month** net, midpoint of $300–$400/mo):

| Step | Needed | Rate used | Measured or assumption |
|---|---:|---|---|
| Net monthly income (Month 12, after $35 fixed) | $350/mo | $3.93/mo left per payer (15% Play fee, $0.05 var cost, 65% annual share) | `reach.mjs --phone` (RevenueCat/Play fee rules) |
| Active paying families (Month 12) | 99 payers | Google Play renewal/churn curve (57.6% M1, 49.0% Y1) | Measured (RevenueCat 2026 Play benchmarks) |
| Trial-to-paid conversion | ~305 trial starts | **32.5%** trial → paid | Measured (RevenueCat 2026 Play benchmark) |
| Weekly installs (blended) | **242 installs/wk** | **3.0%** install → trial (**0.98%** install → paid) | `assumption` (Play D35 median is 0.9%) |

**Does it reach the goal?**
Yes — for the Year-1 Android stepping-stone target. Running `reach.mjs --phone` with these channels (`play-aso:180`, `communities:50`, `site-search:40@13`, plus `--hand 10` founding families) returns:
> **REACHES THE GOAL · 106.3 active payers · $381/month net at Month 12 (109% of $350/mo goal).**

The larger **$1,000/month** target (264 active payers) is **not** closed by Android Year 1 alone—as decided in Phase 1 (`docs/01-prd.md` §5 & §7), that gap closes in **V2 when iPhone launches** (~3x higher App Store conversion median per RevenueCat 2026).

## 3. Channels

| Channel | Why these buyers | Your hours/wk | You do each week | Should bring/wk | Change it when |
|---|---|---:|---|---:|---|
| **Google Play Store Listing & ASO** | `morning routine timer for kids` is Google's #1 autocomplete; 2026 entrants LittleWins (10K+) and Kids Timer (5K+) grew organically from Play search | 1.0 hr *(post-launch)* | Tune title, short description, and first 2 screenshots around the Bonus-Time sock-stall demo; reply to every review; watch Search conversion in Play Console | **180 installs/wk** (`assumption`) | Listing conversion stays **<20%** or Search installs stay **<60/wk** after 6 weeks |
| **Parenting / ADHD Communities & Build-in-Public** | Verified buyer discussions on `r/ADHDparenting`, `r/Autism_Parenting`, `r/Parenting`, plus `r/SideProject`, `r/androidapps`, LinkedIn/X/Facebook | 1.5 hrs | Leave 3–5 genuinely helpful comments/week (no link spam) and share feature kits from `marketing/` where rules allow | **50 installs/wk** (`assumption`) | Any community drives **<5 clicks/wk** after 4 weeks—cut it and double down on the top 2 |
| **Companion Site Search Articles (`site/`)** | Captures web searchers looking for kids' visual timers and yell-free school mornings, sending them straight to the Play Store link | 1.0 hr *(1 post / 2 wks)* | Publish the 4 static pages below on `site/` with an interactive sock-stall demo and tagged Play Store link | **40 installs/wk** *(from Week 13, `assumption`)* | Organic search clicks stay **<50/month** at Month 6 |

*Total founder marketing time:* **~3.5 hrs/week pre-launch** (1.0 hr communities/kits + 2.5 hrs first-ten/tester outreach) and **~4.5 hrs/week post-launch** (adds Play ASO + biweekly article maintenance)—fits comfortably inside your **10 hrs/week** budget alongside the build.

## 4. Not now
- **Paid ads (Google App Campaigns / Meta):** Skipped until real Day-35 conversion and Month-2 retention are measured across 30+ paying families. Buying installs before knowing LTV burns cash fast.
- **Daily short-form video (TikTok / Reels / Shorts):** High creative workload against 10 hrs/week and your self-tagged "Weak fit" for consumer content. Revisit only if Play ASO + communities stall below 120 installs/week at Month 3.
- **Referral program:** Wait until 50+ active families and ≥30% Day-14 retention confirm word-of-mouth potential (V2).
- **Apple App Store (iOS):** Deferred to V2 per the Android-first standing rule.

## 5. Calendar
Runs on **milestones**, not calendar dates. The **Google Play closed test (12 testers for 14 consecutive days)** is a hard launch gate for personal accounts created after Nov 13, 2023—so recruit **20 Android families** (buffer for drop-offs) starting now and open the test at the end of **M1**.

| When | Agent prepares | You do | Target |
|---|---|---|---|
| **Now (Demand test)** | `demand-test/index.html`, Kit 00, `talks.md`, `outreach.md` | Publish waitlist page, run 5 parent talks, start 15 outreach messages/wk to seed 20 closed-test families | 5 talks · 40 waitlist signups · 8+ tester commitments |
| **M1: Core loop works** | Preview APK + Google Group closed-test checklist + Email #2 + Kit 01 | **Open Google Play Closed Testing track** with 20 Android families; start 14-day clock; sit beside/screen-share 3 families during a real morning | **≥12 active testers opted in** (14-day clock started) · 3 first results |
| **M2: Billing works** | License Testing setup guide + promo code steps + Kit 02 | Add testers' Gmail addresses to Play License Testing; test trial/cancel flows; keep 15 messages/wk warm | 14-day streak maintained · billing verified on real Android |
| **M3–M4: Polish & onboarding** | First 2 `site/` search articles + Play Store graphics (icon, feature graphic, 5 screenshots) + AlternativeTo draft | Publish articles; submit AlternativeTo free queue; send Email #3 (1 week before open); finish Play Families declaration | 14-day closed test **complete** · apply for Production access |
| **M5: Launch week** | Production checklist + Product Hunt draft + Email #4 + Launch Kit | **Production live Day 1:** email waitlist + Founding 10 codes, launch on Product Hunt, post `r/SideProject` + `r/androidapps` megathread | First real paying families · 100+ launch-week installs |
| **Weeks 1–2 post-launch** | Article #3 (`without yelling`) + first ASO review | Reply to every Play review; run First-Ten Days 5–14 check-ins; track Search vs. referral installs | 150+ installs/wk · ≥3 of first 10 pay |
| **Weeks 3–4 post-launch** | Article #4 (`Happy Kids Timer alternative`) + Week-4 review | Tweak top Play screenshot/short description; double down on top community; review retention & billing grace alerts | **200–250 installs/wk** trend |

## 6. Launch sites
*(Rules checked 2026-12-28.)*

| Site | Why it fits | Rules checked | What it asks for | When |
|---|---|---|---|---|
| **Product Hunt** | Early-adopter parents & ADHD makers, strong launch-week spike + backlink | Personal account ≥7 days old; 12:01 AM–11:59 PM PT window; **never ask for upvotes** (checked 2026-12-28 via web search) | 60-char tagline, 240×240 icon, 1270×760 screenshots, <60s demo video, live Play Store link | M5 Launch week |
| **AlternativeTo** | High-intent switchers searching for Happy Kids Timer / LittleWins / Joon alternatives | Free submission queue (slow, weeks–months) or paid priority; **plain-text body with no inline URLs/UTMs** (checked 2026-12-28) | Android platform tag, 3–5 rival links, square icon, UI screenshots, Play link | M4 (before launch) |
| **r/SideProject & r/androidapps** | Story-led maker feedback + Android early adopters | `r/SideProject`: story-first posts welcome. `r/androidapps`: **strict main-feed promo ban**—use pinned Weekly/Saturday Self-Promo Megathread (checked 2026-12-28) | App name, Play Store link, honest price (**$7.99/mo or $49.99/yr**), "no ads" note | M5 Launch week |
| **BetaList** *(optional)* | Pre-launch waitlist traffic | Requires custom domain landing page (`wigglepace.app`) + **paid submission fee** (refunded if rejected; checked 2026-12-28) | Custom domain, working signup form, mobile mockups | Optional (skip if keeping budget to ~$37) |

## 7. Emails to the waitlist
Waitlists cool fast—founders surveyed by [Lenny Rachitsky](https://www.lennysnewsletter.com/p/what-is-good-waitlist-conversion) saw ~20% pay within a month vs. under 10% after three months. For a small indie app, plan on **2–5% waitlist-to-paid** (`assumption`) and keep people warm with 4 short emails:

| # | When | Purpose | Subject idea |
|---|---|---|---|
| 1 | Immediately on signup | Confirm spot + ask the second-ask question | "You're on the WigglePace beta list — quick 1-line question" |
| 2 | End of M1 | Invite 20 Android families to Play Closed Testing (Google Group link) | "Android beta is open: help test WigglePace for 14 mornings" |
| 3 | M4 (1 week pre-launch) | Share what beta parents changed + Founding 10 price heads-up | "What parents fixed in WigglePace (and opening day next week)" |
| 4 | M5 Launch Day | Live Google Play link + Founding 10 offer ($33.99/yr) | "WigglePace is live on Google Play (+ Founding Family link)" |

## 8. The first ten customers
Runs from today until 10 families pay—documented in full in [first-ten.md](first-ten.md) with ready-to-send messages in [outreach.md](../marketing/outreach.md).
- **Who qualifies:** Android parent of a 5–10 year old (ADHD/time-blind priority) with ≥2 rushed school mornings in the last 2 weeks.
- **Volume:** **15 parents written to/week** (~2.5 hrs/week at ~10 min each). Closed-test families go first; real payments open on Production Launch Day 1 via Google Play promo/intro offer (closed-test license testers use test cards).

## 9. Articles
Static HTML pages added inside `site/` (no build step). *Search volumes are `unverified`; phrases come from `market-scan.mjs` Google Autocomplete (2026-12-28).*

| Search phrase | Evidence people search it | What the page gives them | When |
|---|---|---|---|
| `morning routine timer for kids` | #1 Google Autocomplete suggestion on `morning routine timer` | Interactive Bonus-Time Bank calculator + Play Store CTA | M3 |
| `adhd morning routine for kids` | Google Autocomplete + `r/ADHDparenting` pain threads | Must-Do vs. Bonus morning template for ages 5–10 | M4 |
| `how to get kids ready for school without yelling` | Core parent pain from Phase 0/1 research | The "let the clock be the bad guy" guide + printable morning steps | Week 2 post-launch |
| `happy kids timer alternative` | High-intent switcher query against 1M+ Play incumbent | Honest table: fixed countdowns vs. live Bonus-Time auto-replanning | Week 4 post-launch |

## 10. Tracking
- **Zero third-party ad/tracking SDKs** inside the app (required for Google Play Families Policy compliance).
- **Tagged Google Play campaign URLs** (`utm_source`, `utm_medium`, `utm_campaign`) on `site/`, launch sites, and emails—read natively in **Google Play Console → Grow → Store performance → Acquisition reports**.
- **Optional 1-tap question** inside parent-gated onboarding/Settings: *"How did you hear about WigglePace?"* (Play Search / Reddit / Friend / Blog / Other), saved anonymously under the parent record.
- Counted weekly in `memory/business/metrics.md` after launch.
