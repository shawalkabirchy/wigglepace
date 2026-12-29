# Design

Decided in Phase 4 (`docs/04-design-system.md`, rebuilt 2026-12-29 after user feedback).

## Chosen look
- **Look C v2 — Sunny Storybook Stage** ([chosen.html](../../docs/design/looks/chosen.html)), picked over A (Cozy Sunbeam Journey) and B (Playful Time-Block Day) after replacing round 1's muted beige palette with joyful, playful & cozy layouts.
- **Why:** Sunrise peach-cream glow, colorful illustrated icons (school bus, sneaker, golden retro TV, friendly lock), an instant 4-pill stepping-stone morning path (`Teeth +2m`, `Shoes`, `Lunch 4m`, `TV 6m`), and a giant aqua-mint focus dial keep ADHD kids ages 5–10 oriented and happy—while the **10-block Golden Cartoons Bank** sits directly above the chunky 3D **All Done!** button so kids count minutes they can win back.
- **Mood:** Playful, cozy, encouraging — warm daylight in the morning, **Cozy Twilight** dark navy at bedtime (`#141828` bg, `#3DD1BB` teal, `#FCD34D` gold).

## Where everything lives
- Rulebook: `docs/04-design-system.md` (all 12 sections, 10 V1 screens, 4 `money-screens.md` flows).
- Tokens: `src/theme/tokens.ts` (`Nunito` scale, Sunny Storybook Light & Cozy Twilight Dark, 3D lips, `MIN_TOUCH_TARGET_DP = 48`, `PRIMARY_CTA_HEIGHT_DP = 60`, `useTheme()`).
- Icons & art: `src/theme/icons.tsx` (`WiggleIcon` outline set + multi-color `WiggleIllustration` SVGs: `bus`, `sneaker`, `tv`, `lock`, `starBurst`).
- Components: `src/theme/components.tsx` (exported via `src/theme/index.ts`; includes `StepTrail`, 10-block `BonusRibbon`, `FocusRing`, `SiblingPill`, chunky 3D `WiggleButton`, `WiggleSwitchRow`, `WiggleDialog`).
- Store SVG masters: `docs/design/store/` (`icon-512.svg`, `adaptive-monochrome.svg`, `feature-graphic-1024x500.svg`). Splash/adaptive ground in `app.json`: `#FFF9F0`.
- Live previews: `/preview/main`, `/preview/offer`, `/preview/components`.

## Rules every Phase 7 UI task must follow
- Use `useTheme()` tokens only — never hardcode hex values or angry alarm red on child screens.
- Minimum `48dp` touch targets (`60dp` primary 3D CTA); no fixed text heights (200% OS font scaling).
- Never color alone; pair icon/illustration + plain text + progress shape.
- Annual plan shows yearly sum big and monthly small; trial/renewal/cancel lines sit above the CTA before scrolling.
- Use `WiggleDialog` (web fixed `role="dialog"` overlay) and full-row `WiggleSwitchRow` (`role="switch"`, `aria-checked`).
- Verify every UI screen with `e2e/a11y.spec.ts` (light/dark) and `look-check.mjs --phone --dark`.
