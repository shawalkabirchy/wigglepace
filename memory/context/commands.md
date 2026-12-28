# Commands

`<skill-dir>` is the makewebapp skill folder in whichever agent is running.

- Memory check: `node <skill-dir>/scripts/memory-check.mjs .`
- Where we are: `node <skill-dir>/scripts/status.mjs .`

## App commands
- Install: `npm install`
- Dev (Expo Go on phone): `npm run dev` (or `npm run dev -- --tunnel` if Windows Firewall blocks LAN)
- Lint (includes module barrel borders): `npm run lint`
- Typecheck: `npm run typecheck` (`expo customize tsconfig.json && tsc --noEmit`)
- Unit tests (Jest / `jest-expo`): `npm test`
- Web build (static export to `dist/`): `npm run build`
- E2E + accessibility (Playwright + axe, light & dark, 390×844): `npm run test:e2e`
- Marketing screenshots (`@shots` tag): `npm run shots`

## Supabase Cloud scripts (never local Docker)
- Push migrations (once `wigglepace-dev` is linked): `npm run db:push`
- Reset dev database: `npm run db:reset`
- Generate TypeScript types: `npm run db:types`

## Database test rule
Parallel lanes share one Supabase Cloud dev project (`wigglepace-dev`). Every DB test must create its own uniquely identified rows, assert only on those rows (never count, truncate, or wipe a whole table), and delete its own rows at the end.
