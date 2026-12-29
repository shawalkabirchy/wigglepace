# WigglePace: Design system
> Status: Approved 2026-12-30

## 1. Direction
Chosen look: [chosen.html](design/looks/chosen.html) (**Look C v2 — Sunny Storybook Stage**), chosen on 2026-12-29 after replacing round 1's muted clinical palette with three playful & cozy layouts ([compare.png](design/looks/out/compare.png)).

- **Why Sunny Storybook Stage won:** Warm sunrise peach-cream glow, colorful illustrated icons (school bus, sneaker, golden cartoon TV, friendly lock), an instant 4-pill stepping-stone morning path (`Teeth +2m`, `Shoes`, `Lunch 4m`, `TV 6m`), and a giant aqua-mint focus dial keep ADHD kids ages 5–10 joyful and oriented in one second—while the **10-block Golden Cartoons Bank** sits directly above the chunky 3D **All Done!** button so kids physically *count* minutes they can win back.
- **Three adjectives:** Playful, cozy, encouraging.
- **One sentence:** *A sunny, friendly morning guide on the kitchen counter — joyful to tap, never a nagging alarm clock.*
- **What to avoid:**
  - Muted hospital beige, drab surgical greys, or angry alarm-clock red on kid screens.
  - Stark `#FFFFFF` glare, neon cyberpunk glows, purple-to-blue gradients, or gradient text.
  - Emoji used as UI icons (use unified SVG icons and multi-color `WiggleIllustration` SVGs).
  - Spaced ALL-CAPS micro-labels.
  - Casino coin shops, countdown scarcity, pre-ticked boxes, or guilt-trip copy.
  - Endless idle animations (always honor OS reduced-motion).

## 2. Tokens
All tokens live in `src/theme/tokens.ts` and are exported through `src/theme/index.ts`. Every screen and component reads colors, spacing, radii, typography, and motion from `getTheme(scheme)` / `useTheme()`.

### File map
| File | Purpose |
|---|---|
| `src/theme/tokens.ts` | Sunny Storybook Light & Cozy Twilight Dark palettes, `Nunito` scale, spacing, radii, 3D lip constants, motion, `useTheme` |
| `src/theme/icons.tsx` | Unified outline `WiggleIcon` set **plus** multi-color `WiggleIllustration` SVGs (`bus`, `sneaker`, `tv`, `lock`, `starBurst`) |
| `src/theme/components.tsx` | Base V1 components including `StepTrail`, 10-block `BonusRibbon`, `FocusRing`, `SiblingPill`, and chunky 3D `WiggleButton` |
| `src/theme/index.ts` | Public barrel export (ESLint-enforced module border) |

### Color roles (Sunny Storybook Light & Cozy Twilight Dark)
Every text-on-surface pair meets WCAG 2.2 AA (`≥4.5:1` body text, `≥3:1` UI boundaries).

| Role | Token | Light | Dark | Purpose |
|---|---|---|---|---|
| Canvas background | `background` | `#FFF9F0` | `#141828` | Warm sunrise cream / cozy twilight navy |
| Header glow band | `glow` | `#FFEFD6` | `#1F253E` | Curved top zone backdrop |
| Header glow border | `glowBorder` | `#F2DEC0` | `#323B5E` | Soft bottom border under top band |
| Card / dock surface | `surface` | `#FFFFFF` | `#1D2238` | Elevated dock, cards, active pills |
| Soft surface tint | `surfaceMuted` | `#F5EFE5` | `#282F4D` | Inactive chips, subtle wells |
| Focus stage halo | `stageHalo` | `#E3F5F0` | `#183436` | Aqua-mint ring halo |
| Ring track | `ringTrack` | `#C8ECE2` | `#254C4C` | Remaining unfilled dial arc |
| Card border | `border` | `#E9DFCF` | `#343D60` | Cozy warm hairline border |
| Primary ink | `ink` | `#1E2540` | `#F8F5EE` | Deep midnight navy / warm ivory (>12:1) |
| Muted ink | `mutedInk` | `#4A5470` | `#BCC4DE` | Readable secondary text (>6.8:1) |
| Brand / on-track | `brand` (`teal`) | `#0F7D6E` | `#3DD1BB` | Active dial, step chip, primary 3D CTA |
| Brand 3D bottom lip | `brandLip` | `#0A594E` | `#1E9987` | Tactile raised button lip |
| Text on brand | `brandInk` (`tealInk`) | `#FFFFFF` | `#0D1C1B` | >5.0:1 light, >8.5:1 dark |
| Soft brand wash | `brandSoft` | `#DCF3EC` | `#193B3B` | Selected plan card, highlight pill |
| Bonus gold text | `warning` (`amber`) | `#8A4700` | `#FCD34D` | Cartoons Bonus headings & count (>6:1) |
| Bonus block fill | `warningFill` | `#F59E0B` | `#F59E0B` | Solid golden Bonus blocks |
| Bonus block lip | `warningLip` | `#B45309` | `#B45309` | Tactile block edge |
| Bonus wash | `warningSoft` | `#FFF4D4` | `#2E2514` | Golden Bonus Bank backdrop |
| Bonus border | `warningBorder` | `#F4C45E` | `#6B501D` | Warm marigold border |
| Empty bonus slot | `barTrack` | `#FFF9E6` | `#231D11` | Dashed earn-back block slot |
| Early win / done | `success` (`sage`) | `#156E40` | `#6EE7B7` | `Teeth +2m`, perk checks (>5.9:1) |
| Success wash | `successSoft` | `#E3F7EC` | `#163529` | Completed step pill |
| Destructive (Parent) | `danger` | `#A6342E` | `#FCA5A5` | **Never used on child runner** |
| Destructive lip | `dangerLip` | `#7B231E` | `#B94A4A` | Tactile edge on delete CTA |
| Info / offline | `info` | `#1D5E8A` | `#7DD3FC` | Calm offline & sync info |
| Info wash | `infoSoft` | `#E4F1FA` | `#162B42` | Offline banner background |
| Sibling avatar A | `avatarCoral` | `#C84E37` | `#C84E37` | Maya avatar circle (white `M` ≥4.6:1) |
| Sibling avatar B | `avatarIndigo` | `#4F46E5` | `#4F46E5` | Christopher-James circle (white `C` ≥6.1:1) |

### Type scale (`Nunito`)
| Role | Size (dp) | Line height (dp) | Weight | Usage |
|---|---:|---:|---|---|
| `display` | 46 | 50 | 900 | Hero dial countdown (`4 min`, `tabular-nums`) |
| `title` | 27 | 32 | 900 | Active step title, paywall headline |
| `heading` | 21 | 27 | 800 | Card headers, modal titles |
| `cta` | 19 | 24 | 900 | Primary 3D dock button (`All Done!`, trial CTA) |
| `body` | 16 | 24 | 500 | Parent copy, descriptions, inputs |
| `label` | 14 | 20 | 800 | Buttons, Bonus header, badges |
| `caption` | 12 | 17 | 700 | Secondary metadata floor (never below 12dp) |

### Spacing (4dp base)
`xs: 4` · `sm: 8` · `md: 12` · `base: 16` · `lg: 20` · `xl: 24` · `xxl: 32`

### Radii (3 core + pill)
`sm: 14` (inputs, chips, small tiles) · `md: 20` (cards, Bonus Bank, 3D buttons) · `lg: 28` (curved header zone, thumb dock, modals) · `pill: 999` (avatars, stepping-stone pills, sibling pills, parent lock)

### Tactile 3D lips & elevation
- Primary `WiggleButton`: `borderBottomWidth: 5` (`brandLip`) for chunky satisfying press feel.
- Secondary `WiggleButton` / `PlanCard`: `borderBottomWidth: 3–4` matching border tone.
- `WiggleDock`: subtle top shadow (`rgba(30, 37, 64, 0.06)`, offset `0,-8`, radius `24`).

### Motion
- `quick`: `140ms` (button tap press, sibling switch)
- `standard`: `220ms` (modal fade, banner reveal, Bonus block update)
- `calm`: `360ms` (step complete celebration ring)
- Always honors `AccessibilityInfo.isReduceMotionEnabled()`.

### Touch targets & breakpoints
- Minimum touch target: **`48dp × 48dp`** (`MIN_TOUCH_TARGET_DP = 48`).
- Primary thumb-dock CTA height: **`60dp`** (`PRIMARY_CTA_HEIGHT_DP = 60`).
- Phone column caps at `430dp` centered on web preview; tablets (`≥600dp`) cap at `560dp` so dials and buttons stay comfortable.

## 3. Typography
- **Single cozy rounded family:** `Nunito` (`500`, `700`, `800`, `900`) bundled offline via `@expo-google-fonts/nunito` so Airplane Mode mornings always render crisp rounded letters. System fallback: `"Segoe UI", system-ui, sans-serif`.
- **Tabular figures:** `fontVariant: ['tabular-nums']` on countdown numbers, Bus time, and prices.
- **200% OS font scaling:** Zero fixed heights on text containers; `minHeight` expands gracefully on buttons and rows.

## 4. Color
- **Warm daylight, cozy twilight:** Morning cream (`#FFF9F0`) + sunrise peach glow (`#FFEFD6`) feel inviting at 7:00 AM. Dark mode switches to **Cozy Twilight** (`#141828` deep storybook navy + glowing `#3DD1BB` teal + golden `#FCD34D` stars) so Bedtime routines feel calm and magical.
- **Semantic discipline:** Teal (`brand`) = active step & action; Marigold (`warning`) = Bonus minutes (never scary red); Meadow green (`success`) = early-finish win; Rose-terracotta (`danger`) = parent delete/error actions only.
- **Never color alone:** Always pair icon/illustration + plain text + progress shape (e.g., 6 solid blocks + 4 dashed empty slots + `"6 of 10 min"`).

## 5. Layout and grid
- **Curved header + calm center + cozy thumb dock:** Three unmistakable vertical zones guide young eyes top-to-bottom without card soup.
- **One-hand thumb reach:** Main actions live inside `WiggleDock` at the bottom edge.
- **Edge-to-edge & safe areas:** `SafeAreaView` keeps content clear of Android status bar and gesture bar.
- **System back gesture:** Closes dialogs first, returns cleanly across pushed screens.

## 6. Iconography, illustrations & Play Store graphics
- **Outline icons (`WiggleIcon`):** Crisp 24×24 rounded-stroke SVGs for utility controls (`check`, `arrowRight`, `bell`, `wifiOff`, `trash`, `refresh`, `plus`, `sparkles`, `chevronLeft`, `alertCircle`).
- **Multi-color illustrations (`WiggleIllustration`):** Playful, chunky vector art with cozy `#1E2540` outlines:
  - `bus` — bright yellow school bus with blue windows & round wheels
  - `sneaker` — teal sneaker with white sole & marigold laces
  - `tv` — sunny golden retro TV with antennas, glowing blue screen, and play button
  - `lock` — friendly golden padlock for the Parent gate
  - `starBurst` — cheerful golden reward star with soft halo
- **Play Store SVG masters (`docs/design/store/`):**
  - App icon (`512×512`): [icon-512.svg](design/store/icon-512.svg)
  - Adaptive monochrome layer (`108×108`): [adaptive-monochrome.svg](design/store/adaptive-monochrome.svg)
  - Feature graphic (`1024×500`): [feature-graphic-1024x500.svg](design/store/feature-graphic-1024x500.svg)
  - Splash screen (`app.json`): `#FFF9F0` warm cream ground with centered icon.

## 7. Components (V1 only)
| Component | Purpose | Variants & States | Do / Don't |
|---|---|---|---|
| `WiggleButton` | Chunky 3D tactile CTAs | `primary` (60dp teal + lip), `secondary` (48dp surface + lip), `ghost` (48dp text), `danger` (48dp rose + lip); default/pressed/disabled/loading | Do write short verbs (*"All Done!"*). Don't nest pressables inside. |
| `StepTrail` | 4-pill morning progress strip | `win` (mint), `now` (teal), `next` (white), `bonus` (marigold) | Do keep labels 1–2 short words (`Teeth +2m`, `Shoes`, `TV 6m`). |
| `FocusRing` | Hero 240dp aqua-mint dial | `brand` / `warning` arc + white badge holding `WiggleIllustration` + `tabular-nums` minutes | Do celebrate early wins with green check swap. Don't flash red. |
| `BonusRibbon` | 10-block Golden Cartoon Bank | `ahead` (mint/sage) or `trimmed` (marigold solid + dashed earn-back slots) | Do let kids count blocks directly. Don't use shaming words. |
| `SiblingPill` | Avatar pill for switching kids | coral (`M`) / indigo (`C`) circles; `shrink={false}` on short name so Maya never clips | Do keep ≥48dp tall. |
| `PlanCard` | Cozy subscription selector | selected (`brandSoft` + 2px teal + crisp `"Best pick"` pill), unselected (`surface`) | Do show annual total BIG, monthly small. |
| `WiggleInput` | Parent forms | default, error (`danger` border + icon + alert text) | Do provide visible label. |
| `WiggleSwitchRow` | Full-row ≥48dp toggle | `role="switch"`, `aria-checked`, chunky custom track/thumb | Do use over tiny raw HTML checkbox/switch. |
| `WiggleDock` | Rounded-top bottom thumb zone | holds `BonusRibbon`/terms directly above primary CTA | Do keep action + consequence together. |
| `WiggleCard` | Bordered cozy container | `surface` or `glow` tint | Don't nest extra cards inside the runner stage. |
| `WiggleBadge` | Status pill | `brand`, `warning`, `success`, `neutral` | Don't use *"New ✨"*. |
| `WiggleBanner` | Calm offline / billing / preview note | `info`, `warning`, `success` + optional 1 action | Never block an active morning run. |
| `WiggleDialog` | Accessible modal | web fixed `role="dialog"` + native `<Modal>` with back-key close | Avoid RNW `ModalContent` `role: null` bug. |
| `EmptyState` | Friendly blank slate | illustrated icon + title + 1-line guide + starter button | Always offer 1 tap to start. |

## 8. Patterns (including `money-screens.md`)

### A. From sign-up to first result (**4 steps, under 90 seconds, zero account**)
1. **Tap "Set up morning" (Step 1 of 3):** Pick child nickname + starter template (*School Morning 5–7*, *8–10*, or *Calm Bedtime*).
2. **Pick "Out the Door" time (Step 2 of 3):** Default `7:50 AM`; backward math displays exact Start Time immediately.
3. **Pick 1 Bonus step (Step 3 of 3):** Default *Cartoons (10 min)*.
4. **First result — live sock-stall preview:** One tap **"Try a 10-min sock stall"** visibly trims the 10 golden blocks down to 0 and restores them on tap—zero account required.
- Returning users always open directly on today's ready/active routine.

### B. Pre-permission prompt (Reminders)
> **Want a gentle nudge at 7:15 AM?**
> WigglePace can ring softly when it's time to start so you don't watch the clock. No ads or spam.
> Primary: **Turn on reminders** · Secondary: **Not now**

### C. The Offer / Parent-Gated Paywall (exact 6-step order)
Triggered **only** after 3 free Bonus-Time mornings (or 2nd child / Bedtime), always behind the Parent Math Gate:
1. **Outcome in their words:** *"Keep calm mornings going — unlimited auto-replan for up to 3 kids, plus Bedtime and Afternoon routines."*
2. **Price & period (yearly total BIG per Google Play policy):**
   - **Annual (Best pick):** **`$49.99 / year`** (`About $4.17/mo · 7-day free trial included`)
   - **Monthly:** **`$7.99 / month`** (`Billed monthly · No free trial`)
3. **What happens next (above button, zero scrolling on 390×844):** *"Free for 7 days, then $49.99/year on Google Play. Charges start on day 8 unless you cancel."*
4. **How to cancel (one line):** *"Cancel anytime in Google Play → Subscriptions."*
5. **Clear single-line button:** **`Start 7-day trial · $49.99/yr`** (Monthly: **`Start Monthly · $7.99/mo`**).
6. **Easy no + restore:** **`Keep Free`** (1 basic fixed timer) and **`Restore purchases`**.
- Zero countdowns, zero scarcity tricks, zero guilt copy.

### D. Failed payment (grace period / account hold)
Calm amber `WiggleBanner` inside Settings/Home (never scares the child):
> **Payment couldn't go through.** Your routines are safe. Update your card in Google Play to keep Family Pro. · **Fix in Google Play**

### E. The Way Out (Cancel in 2 taps + Account Deletion)
1. Behind Parent Math Gate → **Manage Subscription** → optional skippable 1-question prompt (*"What made you decide?"*) → **Open Google Play Subscriptions** always visible beside it.
2. Clear guarantee: *"Works until the end of your paid period. Your saved routines stay on this phone, and you fall back to 1 basic timer."*
3. Separate in-app **Delete Account & Cloud Data** (calls `delete-account` Edge Function) and **Reset Local Data** for offline-only parents.

### F. Utility states
- **Offline:** Calm `info` banner (*"Offline — routines still work on this phone."*).
- **Errors:** Friendly icon + `danger` border + clear fix (*"Enter a name between 1 and 15 letters."*).

## 9. Key screens (V1)
| # | Screen | Wireframe (abbreviated) | Primary action | Empty / edge state |
|---|---|---|---|---|
| 1 | **First-Run Onboarding** *(4 steps / <90s)* | `glow` header → `1/3` nickname/template → leave time → Bonus step → live sock-stall `BonusRibbon` demo | `Start tomorrow ready` | Defaults pre-filled |
| 2 | **Home / Today's Routines** | `glow` header + `bus` → sibling routine cards → locked `Bedtime`/`Afternoon` chips → `WiggleDock` (`Start Morning`) | `Start Morning` | `EmptyState` + template CTA |
| 3 | **Active Kid Visual Runner** *(Look C v2)* | `glow` header (`SiblingPill`s + `lock` + 4-pill `StepTrail`) → `bus` line → giant `FocusRing` (`sneaker`, `4 min`) → `Next:` line → `WiggleDock` (10-block `BonusRibbon` + 3D `All Done!`) | `All Done!` | Past-target shows calm `+3m past target` |
| 4 | **Calm Finish Celebration** | `starBurst` halo → *"All done for today!"* → Bonus kept + Total Mornings → optional parent summary | `Back to Home` | `0m` bonus celebrates Must-Dos warmly |
| 5 | **Parent Math Gate Modal** | `WiggleDialog` (`lock` + *"Parents only"* + `7 × 4 = ?` + input) | `Unlock` | Gentle retry message |
| 6 | **Routine & Step Editor** | `TopBar` → tag + target time → *"Start at 7:15 AM"* banner → reorderable Must-Do/Bonus list | `Save routine` | Past start time warning, non-blocking |
| 7 | **Mid-Morning Quick-Adjust Sheet** | Bottom `WiggleDialog`: *Woke up late*, `+2m`, `+5m`, *Skip today*, *Change leave time* | Chosen adjust | Never alters saved template |
| 8 | **Parent-Gated Paywall (Offer)** | `glow` header (`Back` + `3 calm mornings done` + `starBurst`) → 3-perk check strip → Annual/Monthly `PlanCard`s → `WiggleDock` (terms + 3D single-line CTA + `Keep Free` + `Restore purchases`) | `Start 7-day trial · $49.99/yr` | Confirming/offline stays calm |
| 9 | **Settings** | `TopBar` → Email OTP (+ quiet reviewer password) → Reminders primer → Sound/Voice `WiggleSwitchRow`s → Billing → Legal → `Reset Local Data` · `Delete Account` | Row action | Billing grace banner if needed |
| 10 | **System States** | Empty · Offline banner · Force-Update screen | `Update on Google Play` | Offline skips version check |

## 10. Marketing pages (`site/`)
Static zero-build HTML matching Sunny Storybook Light & Cozy Twilight Dark (`#FFF9F0` / `#141828`, `#0F7D6E` / `#3DD1BB`, `#F59E0B`). Grade ≤7.
- **Headline:** *Stop yelling every school morning.*
- **Subhead:** *When your kid stalls on shoes, WigglePace trims cartoon minutes for you. Finish early, win them back.*
- **Visual:** Real Sunny Storybook Stage runner screenshot.
- **CTA:** *Get it on Google Play* *(pre-launch: Join the free waitlist)*.
- **Price line:** *3 mornings free, no card. Then $49.99/year or $7.99/month for up to 3 kids.*
- Required pages: Privacy Policy (Play Families Policy), Terms of Service, Support (`hello@wigglepace.app`), Web Account Deletion page.

## 11. Voice and microcopy
Warm, upbeat, plain, grade ≤7.
| Moment | Say this (Do) | Never say (Don't) |
|---|---|---|
| Bonus trimmed | *"Breakfast ran 4m long — finish early to earn 4m back!"* | *"LATE! You lost 4 minutes!"* |
| Early win | *"Teeth +2m"* / *"Nice work — 1 bonus block earned back!"* | *"+500 XP Streak!"* |
| Primary CTA | *"All Done!"* | *"Complete Task"* |
| Decline paywall | *"Keep Free"* | *"No thanks, I like yelling"* |
| Offline notice | *"Offline — routines still work on this phone."* | *"Network error 503"* |

## 12. Accessibility rules
- WCAG 2.2 AA checked automatically via axe in light **and** dark modes (`e2e/a11y.spec.ts`).
- Touch targets ≥`48dp`; primary 3D CTA ≥`60dp`.
- Full-row `WiggleSwitchRow` (`role="switch"`, `aria-checked`) for effortless thumb toggling.
- `Nunito` tabular numerals, zero fixed heights on text containers (200% font scale safe).
- Clear TalkBack roles/labels; decorative SVGs hidden from screen readers.
- Reduced motion respected; system back gesture closes dialogs and pops routes cleanly.
