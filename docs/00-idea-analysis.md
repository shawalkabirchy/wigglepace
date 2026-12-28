# ReplanAM: idea analysis
> Status: Approved 2026-12-28

## Verdict (read this first)
**Rethink. 40 out of 100. How sure I am: high.**
2026-12-28: you chose the other version — Kids' School-Run Routine Timer (53/100), phone app via Expo (Android first).
Consumers pay for all-day ADHD planners, mostly on iPhone, but making $1,000/month on Android with a standalone auto-replanning morning timer looks unlikely. Three free, ad-free Android apps launched in 2026 already do that job and get almost no downloads.

- **Your idea at its strongest:** ADHD and late-running Android commuters who set a hard "leave by" time and get automatic step trims when behind, priced at $4.99/month or $29.99/year.
- **Why:**
  - **Gap already filled for free** (live store/product pages): **OutOnTime**, **Morning Routine: Leave On Time**, and **Unrush** all launched on Google Play in 2026 with backward planning and running-late replanning—free, no ads. **Brili**, **Tiimo**, **Routinery**, **RoutineFlow**, **Structured**, and **Alarmy** own the broader market.
  - **Tiny organic demand** (Google Play): those 2026 Android replanners sit at 0 to 100+ downloads without paid ads or viral video.
  - **Math misses the goal** (Google Play rates): 150 installs/week at 0.91% median conversion reaches $101/month at month 12; even 450 installs/week at double that conversion reaches $719/month.
- **What could sink it:** Charging $29.99/year against free, ad-free Android rivals, plus Play alarm rules and battery killers silencing timers.
- **Money:** Likely case is 57 payers and $101/month at month 12 (good: 314 payers, $719/month). Reaching $1,000/month takes 429 payers (~1,252 installs/week).
- **Name:** ReplanAM (working name) looks clear on both stores, `replanam.com`, `replanam.app`, and web search. Check trademarks yourself (`tmsearch.uspto.gov`, `euipo.europa.eu`).
- **Test before building:** Ship a 1-page Android waitlist, 5 short "woke up 18 min late" demos, and interview 10 late-running Android commuters over 14 days. Pass: 150+ signups and 5+ willing to pre-pay $15/year after seeing OutOnTime and Unrush.
- **What would change my mind:** One organic channel driving 600+ Android installs/week, with buyers paying $30+/year for a clear gap like calendar-synced shifts.
- **Another version to consider:** Kids' School-Run Routine Timer (53/100)—two 2026 Android kids' timers hit 5K–10K+ installs organically, though Play Families rules add work and consumer apps remain a weak fit.

## The idea as given
> Morning routine timer that replans
> Chat 1, idea 180, rivals checked
> Side project | B2C | X #32
> Weak fit
> $139 once: domain, Google Play, Apple developer account
> The best consumer idea. I found no app that replans automatically, but Routinery and Tiimo are strong.

**Your side:** 10 hours/week (`assumed`), $1,000/month income goal by month 12 (`assumed`), must stay a consumer mobile morning routine timer whose core hook is automatic replanning (`assumed`). Per the standing phone-app rule, this analysis assumes **Expo, Android (Google Play) first**, with iPhone as a later version—lowering upfront store cost from $139 to roughly $37 (domain + $25 Google Play developer fee), deferring Apple's $99/year until a later version. Note also your own **Weak fit** tag.

## Your idea at its strongest
- **Buyer:** ADHD or chronically time-blind Android commuters and rotating-shift workers (nurses, hospitality, retail, grad students) who face a hard out-the-door deadline every morning.
- **One job:** Set a fixed "leave by" time (or pull tomorrow's first calendar shift), tag steps as *essential* or *flexible*, and when you snooze or overrun a step, the timer automatically compresses or drops flexible steps so you still walk out on time with zero mental math.
- **Wedge:** Reliable Android-native execution (fixing the battery-sleep and freeze bugs Android users complain about in Routinery, Brili, and Tiimo) paired with variable shift/calendar-anchored replanning.
- **Price:** $4.99/month or $29.99/year (7-day trial on the annual plan).
- **What has to be true:** Enough Android users must pay $29.99/year for reliability and calendar/shift replanning despite three free, ad-free Android replanners already existing—*and* a solo founder working 10 hours/week must sustain 600–1,250 installs/week.

## The problem and who has it
Morning routines rarely break during Sunday-night planning; they break in the 30 minutes after a late alarm or an overrun shower. Two mechanisms drive the pain: the planning fallacy (underestimating routine durations) and ADHD time blindness. Static checklists and fixed-start timers leave users doing stressed backward math in their heads—or abandoning the routine altogether out of guilt.

However, reading **590 low-star (2- and 3-star) Google Play reviews** across the five biggest Android routine/ADHD timers tells a sobering story about *how badly* users prioritize missing auto-replanning relative to other complaints:

| App & Rating | Reviews read | Paywall / pricing | Bugs / alarms / notifications | Rigid / flexibility | Exact late / replan / shift |
|---|---:|---:|---:|---:|---:|
| Routinery (2★) | 150 | 63 (42%) | 69 (46%) | 27 (18%) | 4 (2.7%) |
| Routinery (3★) | 150 | 53 (35%) | 64 (43%) | 26 (17%) | 2 (1.3%) |
| RoutineFlow (2★) | 150 | 72 (48%) | 38 (25%) | 27 (18%) | 2 (1.3%) |
| Structured (2★) | 105 | 43 (41%) | 32 (30%) | 15 (14%) | 2 (1.9%) |
| Brili Adult (2★) | 19 | 9 (47%) | 3 (16%) | 2 (11%) | 2 (10.5%) |
| Tiimo (2★) | 16 | 4 (25%) | 6 (38%) | 2 (13%) | 0 (0%) |
| **Total** | **590** | **244 (41%)** | **212 (36%)** | **99 (17%)** | **12 (2.0%)** |

People do complain about slipping schedules in Reddit ADHD communities, and the pain is real. But in the Play Store, **paywall frustration (41%) and reliability/notification bugs (36%) outnumber explicit replanning requests (2.0%) by roughly 20 to 1**.

## In their own words

**The pain (backward math & slipping mornings)**
- Reddit, `r/AutisticWithADHD` ([thread](https://www.reddit.com/r/AutisticWithADHD/comments/y75wfd/seeking_a_tool_for_rigid_schedules_but_adjustable/)): *"if I don't start it until 8 I want my 730 thing to move to 830 (but not my appointments)."*
- Reddit, `r/adhdwomen` ([thread](https://www.reddit.com/r/adhdwomen/comments/147ziag/app_for_calculating_time_to_leave_in_order_to_be/)): *"I feel like I'm running these different calculations in my head multiple times every day (backwards time calculating is not my friend!!) and since I tend to chronically underestimate how long things take... it leaves me often running late and/or rushing and just down to the wire."*
- Reddit, `r/ADHD_Programmers` ([thread](https://www.reddit.com/r/ADHD_Programmers/comments/1diyi07/i_know_this_is_a_subreddit_for_programmers_not/)): *"Now ordinary reminder app, will just make you ignore a task or give useless 'remind me in 15 mins' that you need to squash every 15 mins."*

**How they cope today**
- Reddit, `r/adhdwomen` ([thread](https://www.reddit.com/r/adhdwomen/comments/147ziag/app_for_calculating_time_to_leave_in_order_to_be/)): *"I just asked ChatGPT and it was a big help! ... What time should I start putting my shoes on?"*
- Reddit, `r/adhdwomen` ([thread](https://www.reddit.com/r/adhdwomen/comments/147ziag/app_for_calculating_time_to_leave_in_order_to_be/)): *"An app called Brili will do this. It has a monthly subscription fee but it's a game changer for me... set it to finish at a certain time and it will calculate backwards based on the time you've allocated to each task."*

**What they hate about current tools (Android bugs, rigidity, shift schedules)**
- Google Play review of Routinery ([Play listing](https://play.google.com/store/apps/details?id=com.alt.goodmorning), Oct 2026): *"the app goes to sleep(despite all the settings like battery etc being unrestricted) and sometimes doesn't alert me that the task is done and then when I remember I have the app running it's too late"*
- Google Play review of Brili Adult ([Play listing](https://play.google.com/store/apps/details?id=com.briliadult&hl=en_US), Oct 2025): *"unless you launch it directly from the Google play store, it bugs out and won't show you more than the Brili logo screen."*
- Google Play review of Tiimo ([Play listing](https://play.google.com/store/apps/details?id=com.tiimo.androidappreactnative), Sep 2026): *"I had high expectations because of it being endorsed for neurodivergent minds. Unfortunately it did not live up to it on my android phone."*
- Google Play review of Routinery ([Play listing](https://play.google.com/store/apps/details?id=com.alt.goodmorning), Jul 2024): *"Does not appear to have any option to build variable routines. E.g if work/class starts at 2pm then they are likely to have more time in the morning"*

**What they pay or refuse to pay**
- Google Play review of Structured ([Play listing](https://play.google.com/store/apps/details?id=io.unorderly.structured), Dec 2026): *"You need to input everything manually every single day as the repeat is locked behind a paywall."*
- Google Play review of Routinery ([Play listing](https://play.google.com/store/apps/details?id=com.alt.goodmorning), Dec 2026): *"The only app that works for me...but I don't have money....the price is too high for my country"*

## Segments: who feels it most and can pay
1. **ADHD / neurodivergent adults on Android:** Strongest emotional pain and proven payers for all-day planners (~55% of Tiimo's users identify as neurodivergent, per RevenueCat's case study). High novelty drop-off and higher price sensitivity on Google Play.
2. **Rotating-shift workers (nurses, retail, hospitality, grad students):** Wake-up and leave times vary daily, breaking fixed-start routines in Routinery and Brili. Clear hook for calendar-driven replanning, though harder to target with a single Play Store keyword.
3. **Parents running school mornings with kids:** Highest organic Play Store search demand—`morning routine timer for kids` is Google's top autocomplete suggestion—and two 2026 newcomers reached 5K–10K+ installs organically. Requires Google Play Families Policy compliance.
4. **General commuters / knowledge workers:** Largest group, lowest urgency. Most cope with Google Clock, calendar alerts, or mentally skipping a step.

## The market in numbers
Scanned with `market-scan.mjs` on **2026-12-28** (US stores; `notRead: []`—all queries read cleanly):

| Search term | Google Play (first page, 10 opened) | Apple App Store (cap ~200) | Notable Google Play apps |
|---|---|---|---|
| `"morning routine timer"` | 8/10 match, 4 new in 2026, 0 abandoned | 67/194 match (10 ≥100 ratings, 26 none, 40 new, 6 abandoned) | Happy Kids Timer (1M+), Routinery (1M+), RoutineFlow (500K+), Time Timer (100K+), LittleWins Kids (10K+, Apr 2026), Kids Timer (5K+, Jun 2026), Unrush (100+, Oct 2026), Routine Timer Pro (100+, Mar 2026) |
| `"routine timer"` | 8/10 match, 3 new in 2026, 0 abandoned | 77/193 match (27 ≥100 ratings, 23 none, 28 new, 11 abandoned) | Same top 4 + FlowStack (10K+, Mar 2025), Rutimo (100+, Nov 2026) |
| `"adhd routine app"` | 7/10 match, 3 new in 2026, 0 abandoned | 116/197 match (39 ≥100 ratings, 28 none, 50 new, 10 abandoned) | Structured (1M+), RoutineFlow (500K+), Super Planner (100K+), Tiimo (100K+, relaunched Apr 2026), Unique (100K+) |
| `"daily routine planner"` | 8/10 match, 0 new in 2026, 0 abandoned | 105/193 match (45 ≥100 ratings, 19 none, 26 new, 21 abandoned) | Me+ (10M+), Todoery (10M+), Fabulous (10M+), HabitNow (5M+), Structured (1M+), Routinery (1M+) |
| `"morning routine app"` | 7/10 match, 0 new in 2026, 0 abandoned | 147/193 match (35 ≥100 ratings, 47 none, 82 new, 26 abandoned) | Me+ (10M+), Fabulous (10M+), Dear Me (1M+), Routinery (1M+), Morning Habits (500K+) |

**What people type into Google:** Heavy modifiers for `"free"`, `"for kids"`, and `"for adhd"`—e.g., `morning routine timer for kids`, `morning routine timer app`, `adhd routine app free`, `adhd routine app reddit`, `daily routine app for android`.

**What I read into it:** A classic barbell market. Multi-million-install incumbents lock down broad terms, while 2026 brought a wave of 40–82 new routine apps per search on iOS alone (and several on Android). Almost every new *adult* morning timer on Google Play is stuck at 0–100+ downloads—the lone organic breakout segment in 2026 is **kids' routine timers** (5K–10K+ installs in 6–8 months).

**Name check (`ReplanAM`, working name):** **LOOKS CLEAR** across Google Play, Apple App Store, `replanam.com` (free), `replanam.app` (free), and web search (closest web result is unrelated planner `Replan Now` / `replannow.com`). Trademarks are yours to check by hand at `tmsearch.uspto.gov` and `euipo.europa.eu`.

## Competitors and substitutes

| Product | Who it's for | Price | Loved for | Hated for |
|---|---|---|---|---|
| **OutOnTime** (Android beta, 2026) | Android adults wanting deadline-anchored routines | **Free forever, no ads** ([outontime.app](https://outontime.app)) | Backward planning, live buffer, auto re-pacing when behind, Wear OS cues, local-first | Open beta, tiny userbase (`unverified` review volume) |
| **Morning Routine: Leave On Time** (Android, Dec 2026) | Android commuters wanting calm wake-to-door flow | **Free, no ads, no account** ([morningroutine.app](https://morningroutine.app)) | Visual sun dial, marks Essential steps, skips non-essentials when you wake late | Brand new, very few installs |
| **Unrush** (Android Oct 2026, iOS Dec 2026) | ADHD/time-blind morning routines | **Core planner & running-late mode free forever**; optional tips $1–$999 ([Play](https://play.google.com/store/apps/details?id=com.resonancelogic.unrush)) | Shorter plan when late, no red screens/guilt, evening prep, alarms | Only 100+ Android installs |
| **ReadyPip** (Android, Dec 2026) | Commuters checking "time for coffee?" | Free (3 routines + catch-up tools); Pro IAP (exact tier price `unverified`) ([Play](https://play.google.com/store/apps/details?id=app.readypip.mobile)) | Offline, packing list, buffer check, shorten/skip flexible steps | 0+ downloads |
| **Brili Routines (Adult)** (Android 50K+, iOS) | ADHD adults wanting structured playlists | 10-day trial; **$7.99/mo, $34.99/6-mo, $49.99/yr** ([Play](https://play.google.com/store/apps/details?id=com.briliadult&hl=en_US)) | End-time scheduling, dynamic ETA pacing with visual clock | Android logo-screen freeze bug, no free tier, price |
| **Routinery** (Android 1M+, iOS 18K ratings; est. ~$106K MRR per [Scrolled](https://scrolled.app/apps/e06wzffw4hw)) | Step-by-step morning/evening habit timers | Free (2 routines, 10 steps, ads); Play IAP $0.99–$72.00 (~$6.99/mo, ~$24.99–$49.99/yr by promo/region) | Voice cues, live "Ends at" readout, simple focus flow | No backward leave-time/auto-compress, Android battery-sleep misses, paywall limits |
| **Tiimo** (Android 100K+ Apr 2026, iOS 23K ratings; Apple App of the Year 2025; est. ~$433K MRR per [Scrolled](https://scrolled.app/apps/er4jpexp3e8)) | Neurodivergent visual day planners | Free basic; Play IAP $4.99–$29.99 (up to ~$54/yr on iOS/regional) ([FAQ](https://www.tiimoapp.com/faq)) | Calm UI, AI Co-Planner reshuffles day when late, subtask timers (Sep 2026) | Android sync/AI bugs, backlash over routine UI changes |
| **RoutineFlow** (Android 500K+, iOS 2.4K ratings) | ADHD timed routine chains | Free (1 routine); Play IAP $3.99–$59.99 ($4.99/mo, $24.99/yr, $59.99 lifetime on iOS) | Clean sequential timers, emoji steps, 365-day analytics | Restrictive free tier (dark mode paywalled), unscheduling/deleted-step bugs |
| **Structured** (Android 1M+, iOS 170K ratings) | Visual timeline day-planners | Free timeline; Pro ~$6.99/mo, **~$19.99–$29.99/yr**, ~$99.99 lifetime (Play IAP $8.99–$129.99) | Clean timeline, manual "Replan" rollover tool | Recurring routines paywalled, Apple-centric Android support |
| **AM Routine / Morrow** (iOS only, Nov–Dec 2026) | iPhone backward-planned mornings | AM Routine: **$1.99/mo, $9.99/yr, $24.99 lifetime**; Morrow: **$9.99/mo, $39.99/yr** (14-day trial) ([Morrow](https://www.morrow-schedule.com/)) | Duration learning from past runs, calendar leave-time, Lock Screen pacing | iOS-only, <5 ratings |
| **Alarmy** (Android 50M+, 2.23M reviews) | Heavy sleepers who need to get out of bed | Free with ads; Pro subscription (~$40+/yr reported in reviews) ([Play](https://play.google.com/store/apps/details?id=droom.sleepIfUCan&hl=en_US)) | Owns the wake-up moment with photo/math missions and loud alarms | Battery-kill alarm misses, legacy features paywalled |
| **Substitutes:** Google Clock, Samsung Modes & Routines / Now Brief, ChatGPT, phone alarms | Everyone else | **$0 pre-installed** | Privileged OS alarm reliability, zero setup or new app needed | No step-by-step auto-compressing visual timer |

## Who tried and stopped
- **Routinist** (launched 2015, 1,187 iOS ratings, $4.99/mo): the original "Go Time" backward leave-time morning timer. Last App Store update was **August 2, 2020**; its developer website now opens an unrelated site, and no Android version exists ([Routinery analysis](https://www.routinery.app/blog/routinist-hasn-t-been-updated-since-2020-routine-timer-that-still-get-updates-alternatives)).
- **Rotinely: ADHD Routine Timer** (`id6757370762`, launched 2026): removed from the Apple App Store on **October 17, 2026** ([Chrome-Stats](https://chrome-stats.com/d/id6757370762)).
- **Loopily: ADHD Routine Timer**: TestFlight beta listed as no longer available ([Departures.to](https://departures.to/apps/23027?ref=related_apps)).
- **Tiimo's original Android app**: hit heavy reliability backlash ("Tiimo Unusable on Android", Feb 2025) and was discontinued before Tiimo rebuilt and relaunched in React Native on April 30, 2026—showing how costly Android parity is even for an 11-person team.

**Lesson:** Routine timers are easy to prototype and hard to retain or distribute. Solo apps without a durable channel stall out or get abandoned when OS alarm/notification rules shift underneath them.

## Gaps we can own
Be direct: the core gap you identified (**"no app replans automatically"**) is **closed on Android**. Three 2026 Google Play apps—OutOnTime, Morning Routine: Leave On Time, and Unrush—already do backward leave-time planning and running-late adjustments for free with no ads.

Only two narrow gaps remain relatively uncrowded on Android:
1. **Calendar/shift-schedule driven morning replanning:** pulling variable work/class start times (plus travel buffer) automatically so shift workers don't maintain four separate morning routines.
2. **Kids' school-run visual replanning:** backward-planned, parent-managed timers where running late calmly trims bonus steps instead of triggering arguments.

Neither gap has a strong moat against Routinery, Tiimo, or free indie clones.

## Price and business model
- **Anchors:** All-day ADHD planners charge **$19.99–$54/year** across stores; iOS morning-only replanners span **$9.99/year** (AM Routine) to **$39.99/year** (Morrow); direct Android morning-only replanners are **$0 free**.
- **Best fit if built:** **$4.99/month or $29.99/year** (7-day trial on the annual plan, plus optional $39.99–$49.99 lifetime unlock) via Google Play Billing + RevenueCat. Free tier covers 1 basic routine; Pro unlocks auto-replan rules, calendar/shift sync, and duration learning.
- **Why other models fail here:** Ads frustrate ADHD users and earn pennies at low daily usage; one-time-only pricing caps lifetime value without solving acquisition; pure tip jars (like Unrush) won't reach $1,000/month on small install counts.

## Web app or phone app
**Phone app (Expo, Android / Google Play first; iPhone later).** A morning routine timer lives on the nightstand and lock screen, needs offline execution, wake/step alerts, notification action buttons, and a home-screen widget—things mobile browsers drop once the screen locks.

**Trade-off to know:** Android-first matches your standing rule and trims upfront store cost to $25 Google Play + domain (vs. $139 with Apple). But Android converts nearly 3x worse than iOS (0.9% vs. 2.6% median Day-35 download-to-paid) and suffers severe OEM background-kill fragmentation.

## Money in three cases
Modeled with `reach.mjs --phone` for a 12-month horizon at **$4.99/month or $29.99/year** (60% yearly share, 15% Google Play fee, $0.05/user/month variable cost → **$2.41/month net per payer**; **$35/month** fixed costs; Google Play renewal/churn curve). Reaching **$1,000/month** requires **429 paying users**.

| Metric | Bad (`assumption`) | Likely (Play median rate) | Good (`assumption`, top-quartile) |
|---|---:|---:|---:|
| Weekly installs (+ hand outreach) | 60 (+5) | 150 (+10) | 450 (+20) |
| Install → trial → paid | 2.0% → 25% (**0.50%**) | 2.8% → 32.5% (**0.91%**) | 5.0% → 36% (**1.80%**) |
| Active payers at Month 12 | 14 | **57** | 314 |
| Net monthly income (after $35 fixed) | **-$1** | **$101** | **$719** |
| Share of $1,000/mo goal | 0% | **10%** | **72%** |
| When it hits $1,000/mo | Never (caps at 23 payers) | Never (caps at 103 payers) | Month 28 |

*Weekly installs needed to hit $1,000/month in Month 12 at the Likely rate (0.91%): **1,252/week** (~65,000 installs/year).*

**Price sensitivity:** Raising to **$6.99/month or $49.99/year** ($3.88 net/payer, 268 payers needed) still leaves the Likely case at **$184/month** (57 payers), though the Good case clears the goal at **$1,176/month**—at the cost of harsher resistance against free Android rivals.

**Store benchmark basis:** RevenueCat's *State of Subscription Apps 2026* (115,000+ apps, $16B revenue): **0.9%** median Day-35 Play download-to-paid vs. 2.6% iOS; **32.5%** Play trial-to-paid vs. 32.6% iOS; **57.6%** Android 1st monthly renewal and **49.0%** 1st annual renewal; **31%** of Google Play cancellations are involuntary billing failures (vs. 14% iOS).

## Distribution: how to reach the first 100 paying users
At Google Play's 0.91% median conversion, acquiring 100 paying users takes roughly **11,000 installs** (and sustaining 100 active payers through churn takes ~250–300 installs/week).

Channels seen working for similar apps:
- **Short-form video (TikTok / Reels / Shorts):** Demoing "I overslept 20 minutes—watch my morning replan itself." Scrolled tracks creator-style TikToks for Routinery and Tiimo.
- **Google Play ASO & search intent:** Tiimo's [RevenueCat growth case study](https://www.revenuecat.com/blog/growth/tiimo-app-of-the-year) shows Search/ASO intent converted ~2x better than Browse traffic. Target long-tail terms (`leave on time timer`, `adhd morning timer`, `shift worker morning routine`).
- **Targeted communities:** `r/ADHD`, `r/adhdwomen`, `r/androidapps`, and shift-worker communities (strict anti-self-promo rules—requires genuine problem-solving posts and DMs).

**Capacity reality check:** At 10 hours/week and a self-tagged **Weak fit**, maintaining 3–5 short-form videos/week for months without loving the consumer productivity niche is a high burnout risk.

## Risks and how to reduce them
- **Free, ad-free direct Android competitors:** OutOnTime, Morning Routine: Leave On Time, and Unrush undercut any morning-only subscription. *Mitigation:* validate a clear paid wedge (calendar/shift sync or families) before coding.
- **Google Play exact-alarm & full-screen policies:** Google restricts `USE_EXACT_ALARM` to strict clock/timer/calendar apps and (since Jan 22, 2025) `USE_FULL_SCREEN_INTENT` to alarm/calling apps; general routine trackers risk rejection. `SCHEDULE_EXACT_ALARM` is denied by default on Android 14+. *Mitigation:* strip `USE_FULL_SCREEN_INTENT`, use `SCHEDULE_EXACT_ALARM` with a clear onboarding prompt and graceful fallback to inexact alerts/heads-up notifications.
- **Android OEM battery killers & Expo limitations:** Samsung, Xiaomi, OnePlus, and Huawei aggressively kill background timers ([dontkillmyapp.com](https://dontkillmyapp.com)). Standard Expo notifications cannot guarantee killed-app wake alarms without native `AlarmManager.setAlarmClock()` modules plus OEM battery-exemption prompts.
- **Google Play 12-testers / 14-days closed testing gate:** Personal developer accounts created after Nov 13, 2023 must keep 12 testers opted in for 14 consecutive days before Production unlocks.
- **Involuntary billing churn (31% of Play cancellations):** Enable Play grace periods, account hold, and RevenueCat billing-issue banners from day one.
- **OS encroachment:** Free pre-installed Google Clock (with Assistant/Gemini routines) and Samsung Modes & Routines / Now Brief hold privileged OS alarm access.
- **Founder fit risk:** Your own "Weak fit" note is a real handicap in a B2C category powered by constant content marketing.

## Why now
ADHD awareness and visual-planner adoption peaked in 2024–2026 (Tiimo won Apple iPhone App of the Year 2025 and relaunched on Android in April 2026). **The catch:** "why now" cuts both ways—AI coding tools shrank the build time of a routine timer to a weekend, producing 40–82 new routine apps on iOS alone in 2026 and three free Android auto-replanners.

## What the verdict rests on

| Claim | Proof | Kind | Second look |
|---|---|---|---|
| Free/low-cost Android apps already offer backward leave-time planning and running-late replanning | Live pages for OutOnTime, Morning Routine: Leave On Time, Unrush, ReadyPip, Brili | Paid | **Changed (weaker on Brili/ReadyPip/AM Routine specifics, stronger overall):** Brili uses dynamic ETA with manual skip/postpone, and ReadyPip/AM Routine compression wasn't independently confirmed—but the check surfaced two *free, ad-free 2026 Android auto-compressors* (OutOnTime, Morning Routine: Leave On Time), verified directly via fetch. |
| Consumers pay $20–$54/yr for routine/ADHD planners, not proven for morning-only Android timers | Live Play/App Store pricing, Scrolled MRR est., Tiimo case study | Paid | **Changed (weaker):** Structured ($19.99–$29.99/yr) and Routinery ($24.99–$29.99/yr) sit below $30/yr, and all five are all-day/ADHD planners rather than morning-only timers. Adjusted range and lowered Score Q2. |
| Low-star Play reviews complain far more about paywalls (41%) and bugs/notifications (36%) than missing auto-replanning (2%) | 590 Play Store 2–3★ reviews (DataForSEO) + Reddit threads | Complained | **Unknown** (helper HTTP was blocked from Play HTML, though secondary sources confirmed both Android notification complaints and Reddit late-running threads). Own 590-review pull stands at Complained proof. |
| Standalone 2026 Android morning-routine replanners stay at 0–100+ downloads without external marketing | Live Play download badges (Unrush 100+, ReadyPip 0+, Routine Timer Pro 100+) | Paid | **Holds** — checked 2026 backward-planning timers including OutOnTime and Morning Routine: Leave On Time; no organic breakout found. |
| Play median Day-35 conversion is 0.9% (vs. 2.6% iOS) and 31% of Play cancellations are involuntary billing failures | RevenueCat *State of Subscription Apps 2026* | Paid | **Holds** — verified both figures; nuance noted that trial-to-paid matches iOS (32.5% vs. 32.6%) and North America RPI exceeds global median. |
| Play alarm policies plus OEM battery killers make reliable wake/step timers risky in Expo | Play policy docs, Android 14+ rules, dontkillmyapp.com | Paid | **Changed (weaker than assumed):** caught Jan 22, 2025 `USE_FULL_SCREEN_INTENT` restriction, Expo's lack of killed-app `setAlarmClock()` out of the box, and Alarmy / Google Clock / Samsung Modes & Routines as major rivals/stoppers. Verified and updated Risks and Score Q5. |

## Score

| Question | Out of | ReplanAM | Kids' School-Run Timer | Why |
|---|---:|---:|---:|---|
| Does the problem hurt, often enough to act on? | 20 | 13 | 16 | Daily ADHD pain, yet ~2% of low-star Play reviews ask for auto-replanning; parents feel acute daily school-run stress and actively search for kids' timers. |
| Do people already pay to fix it? | 25 | 12 | 15 | Paid proof is for all-day ADHD planners ($20–$54/yr), not morning-only Android timers where 3 rivals are free; kids' timers monetize ($4.99–$7.99 IAP / subs). |
| Is there room to win against what exists? | 20 | 3 | 9 | Adult Android auto-replanning already has 3 free 2026 apps + big incumbents; kids' timer search still lets 2026 entrants hit 5K–10K+ installs. |
| Can this founder reach the buyers, in their hours? | 20 | 4 | 7 | Adult B2C needs ~65K installs/yr via short-form video/ASO at 10 hrs/wk with Weak fit; kids' Play search intent is stronger, though still B2C-heavy. |
| Can this founder build and run it, with nothing blocking? | 15 | 8 | 6 | Expo handles UI easily ($25 Play fits budget), but alarm policies + OEM kills + 12-tester gate add friction; kids' apps add Families Policy review. |
| **Total** | **100** | **40** | **53** | **ReplanAM: Rethink** · Kids' School-Run Timer: Go with changes |

*(All points stay within what their strongest proof allows: Q1 is capped by Complained/Paid mix; Q2 is capped by Paid proof on adjacent all-day apps rather than morning-only Android replanners.)*

## The riskiest guess, and the cheapest test
- **Riskiest guess:** That Android commuters will pay **$29.99/year** for ReplanAM instead of using free, ad-free Android replanners (**OutOnTime**, **Morning Routine: Leave On Time**, **Unrush**) or manually skipping steps in Routinery / Google Clock.
- **Cheapest test (no app built):** Build a 1-page landing page (`replanam.com` or a free host) with an interactive 30-second "woke up 18 min late" mockup and a non-charging $15/year founding-member intent button + email capture. Post 5 short screen-recorded demos in ADHD, Android, and shift-worker communities / short-form video, and DM/interview 10 Android users—explicitly showing them OutOnTime and Unrush and asking what they'd still pay $30/year for.
- **Who, how many, how long, cost:** 10 late-running Android commuters interviewed + public organic posts, **14 days (~10–15 hours)**, **$0–$12**.
- **Pass mark:** **150+ Android waitlist signups** from organic posts **and** at least **5 of 10** interviewees naming a concrete paid gap over OutOnTime/Unrush and clicking/committing to a $15–$30/year preorder.
- **Stop mark:** Under **30 signups**, or **0–1** users willing to pay after seeing the free Android alternatives.
- **In between:** Pivot strictly to the concrete paid gap interviewees named (e.g., rotating-shift Google Calendar sync), or drop this idea for a stronger-fit B2B/prosumer product.

## Another version to consider
**Kids' School-Run Routine Timer — 53 out of 100 (Go with changes).** A parent-managed Android visual timer for ages 5–10 that plans backward from the school bus or drop-off time and calmly adjusts or trims *bonus* steps (tablet time, picking a toy) when mornings slip—turning "hurry up!" nagging into a visual game.

- **Price:** $4.99–$7.99 one-time unlock or $19.99/year family pass (anchored by `LittleWins` at $7.99 and `Kids Timer` at $4.99 on Google Play).
- **Why it is stronger:** `morning routine timer for kids` is Google's #1 autocomplete suggestion for this category, and two 2026 Android newcomers ([LittleWins](https://play.google.com/store/apps/details?id=com.ansu.littlewins), [Kids Timer](https://play.google.com/store/apps/details?id=dev.bird.kidtimer)) reached **10K+** and **5K+** installs organically within 6–8 months—50x to 100x the downloads of 2026 adult morning timers.
- **What you give up:** Strict compliance with **Google Play's Families Policy** (no behavioral ads, tighter SDK and privacy rules, extra review scrutiny), lower revenue per buyer than adult SaaS, and it remains a consumer B2C app tagged Weak fit.

### Phase 1 update (2026-12-28)
- **Settled real name:** **WigglePace** (`wigglepace.com` and `wigglepace.app` free; `LOOKS CLEAR` on Google Play, Apple App Store, and web search; project folder stays `replanam`; trademarks still yours to check at `tmsearch.uspto.gov` and `euipo.europa.eu`).
- **Live Phase 1 kids' rival check:** **Happy Kids Timer** (1M+ Play, $2.99 one-time), **LittleWins** (10K+ Play, $7.99 one-time), **Kids Timer** (5K+ Play, $4.99 one-time), and **Joon** (6.5K iOS ratings, $12.99/mo or $89.99/yr). None of the three Android visual timers plans backward from a hard door/bed time or auto-replans when a child stalls—opening the **Bonus-Time Bank + Calm Auto-Replan** hook.
- **Settled buyer, pricing & Year-1 goal:** Parents of ADHD/time-blind kids (ages 5–10) on Android, shared-screen Morning/Afternoon/Bedtime routines, **$7.99/mo or $49.99/yr family plan** (3 free auto-replan mornings → 7-day trial on annual), targeting **$300–$400/mo on Android in Year 1** (`reach.mjs --phone`: 102 payers = **$362/mo** at 250 installs/wk) as a stepping stone to **$1,000/mo** when iPhone launches in V2.

## Sources

**App Store & Google Play listings**
- Routinery (Play): https://play.google.com/store/apps/details?id=com.alt.goodmorning
- RoutineFlow (Play): https://play.google.com/store/apps/details?id=app.routineflow.routineflow
- Tiimo (Play): https://play.google.com/store/apps/details?id=com.tiimo.androidappreactnative
- Structured (Play): https://play.google.com/store/apps/details?id=io.unorderly.structured
- Brili Routines Adult (Play): https://play.google.com/store/apps/details?id=com.briliadult&hl=en_US
- Unrush (Play / App Store): https://play.google.com/store/apps/details?id=com.resonancelogic.unrush · https://apps.apple.com/us/app/unrush-morning-routine-timer/id6821789715
- ReadyPip (Play): https://play.google.com/store/apps/details?id=app.readypip.mobile
- Morning Routine: Leave On Time (Play): https://play.google.com/store/apps/details?id=app.morningroutine.morning&hl=en_US
- AM Routine (App Store): https://apps.apple.com/us/app/am-routine-morning-timer/id6776069313
- Morrow (App Store): https://apps.apple.com/us/app/morning-routine-timer-morrow/id6824169059
- Alarmy (Play): https://play.google.com/store/apps/details?id=droom.sleepIfUCan&hl=en_US
- Kids timers (Play): https://play.google.com/store/apps/details?id=com.evoprox.morningroutines · https://play.google.com/store/apps/details?id=com.ansu.littlewins · https://play.google.com/store/apps/details?id=dev.bird.kidtimer
- Routinist (App Store): https://apps.apple.com/us/app/routinist-schedule-planner/id1066084424
- Routine Timer Pro (Play): https://play.google.com/store/apps/details?id=com.mhappsdev.routine_timer
- Google Clock (Play): https://play.google.com/store/apps/details?id=com.google.android.deskclock

**Competitor sites, comparisons & shutdown trackers**
- OutOnTime: https://outontime.app
- Morning Routine: Leave On Time: https://morningroutine.app
- Morrow: https://www.morrow-schedule.com/
- Tiimo FAQ: https://www.tiimoapp.com/faq
- Routinery 2026 comparison: https://www.routinery.app/blog/best-routine-app-2026-how-current-versions-tiimo-routineflow-me-compare
- Routinery on Routinist (2020 stop): https://www.routinery.app/blog/routinist-hasn-t-been-updated-since-2020-routine-timer-that-still-get-updates-alternatives
- Android Police RoutineFlow review (Sep 2026): https://www.androidpolice.com/routineflow-morning-schedule-planner-app/
- Focus Dividend comparison: https://focus-dividend.com/morning-routine-apps-comparison/
- Rotinely removal: https://chrome-stats.com/d/id6757370762
- Loopily beta ended: https://departures.to/apps/23027?ref=related_apps

**Community & Reddit threads**
- `r/AutisticWithADHD` adjustable start time: https://www.reddit.com/r/AutisticWithADHD/comments/y75wfd/seeking_a_tool_for_rigid_schedules_but_adjustable/
- `r/adhdwomen` time-to-leave calculation: https://www.reddit.com/r/adhdwomen/comments/147ziag/app_for_calculating_time_to_leave_in_order_to_be/
- `r/ADHD_Programmers` dynamic schedule reminders: https://www.reddit.com/r/ADHD_Programmers/comments/1diyi07/i_know_this_is_a_subreddit_for_programmers_not/
- `r/ADHD` Brili review: https://www.reddit.com/r/ADHD/comments/19dbq88/routine_app_brili/
- `r/ProductivityApps` Structured vs Tiimo: https://www.reddit.com/r/ProductivityApps/comments/1wtviio/structured_vs_tiimo/
- `r/TiimoApp` Android issues: https://www.reddit.com/r/TiimoApp/comments/1iwuhvr/tiimo_unusable_on_android/

**Benchmarks & growth studies**
- Tiimo App of the Year growth study (RevenueCat, Dec 2026): https://www.revenuecat.com/blog/growth/tiimo-app-of-the-year
- RevenueCat *State of Subscription Apps 2026* (0.9% Play vs 2.6% iOS D35 conversion; 32.5% vs 32.6% trial-to-paid; 57.6% monthly / 49.0% annual 1st renewal; 31% Play involuntary billing churn vs 14% iOS) — via web search summaries on `revenuecat.com`
- Scrolled MRR estimates: Routinery https://scrolled.app/apps/e06wzffw4hw · Tiimo https://scrolled.app/apps/er4jpexp3e8

**Policies & technical constraints**
- Google Play Sensitive Permissions Help: https://support.google.com/googleplay/android-developer/answer/16558241
- Google Play `USE_EXACT_ALARM`, `SCHEDULE_EXACT_ALARM`, `USE_FULL_SCREEN_INTENT` (Jan 22, 2025) & 12-testers/14-days closed testing policies — via web search summaries on `support.google.com` & `developer.android.com`
- OEM background killers: https://dontkillmyapp.com

**Unread / unavailable pages**
- `https://play.google.com/store/apps/details?id=co.brili.routines&hl=en_US` — 404
- `https://routinery.app/pricing` — 404
- Reddit comments for `1diyi07` and `1wtviio` — 404 via `sft`
- Second Look helper had outbound HTTP blocked (403); its competitor and policy links were verified directly through Monid TinyFish fetch and web search.

**Research tool tally**
- `market-scan.mjs`: 5 search terms across US Google Play & Apple App Store + name check (`notRead: []`).
- Monid: 12 searches (`tinyfish /free/search`, $0), 17 pages fetched (`tinyfish /free/fetch`, $0; 19 requested, 2 returned 404), 8 Reddit post/comment pulls (`sft /free/reddit`, $0; 10 calls, 2 returned 404), and 6 Google Play review pulls covering 590 reviews (`dataforseo /google-play/app-reviews`, **$0.009**). **Total Monid cost: $0.009** (within the $0.012 agreed).
