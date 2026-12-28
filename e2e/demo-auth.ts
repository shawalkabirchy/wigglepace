// e2e/demo-auth.ts: a signed-in browser session for the seeded demo account (makewebapp).
// Used by marketing.spec.ts (screenshots) and a11y.spec.ts (accessibility checks), and any
// e2e test that needs a signed-in user. Copied into the project in Phase 3.
//
// ADAPT IN PHASE 7 when sign-in is built: WigglePace uses email OTP for parents plus a quiet
// password sign-in path solely for the seeded reviewer demo account (DEMO_EMAIL / DEMO_PASSWORD).
// For automated tests, either use the reviewer password path or generate a link/OTP via the dev
// project's secret key inside a test-only helper (never inside the app).

import type { Browser, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export const DEMO_STATE = path.resolve('e2e/.auth/demo.json');

export async function signInAsDemo(page: Page): Promise<void> {
  await page.goto('/login');
  await page.getByLabel(/email/i).fill(process.env.DEMO_EMAIL ?? 'demo@example.com');
  await page.getByLabel(/password/i).fill(process.env.DEMO_PASSWORD ?? 'demo-password');
  await page.getByRole('button', { name: /sign in|log in|continue/i }).click();
  await page.waitForURL((url) => !/\/(login|sign-?in)/.test(url.pathname));
}

export async function demoState(browser: Browser, maxAgeMinutes = 30): Promise<string> {
  const fresh = fs.existsSync(DEMO_STATE) && Date.now() - fs.statSync(DEMO_STATE).mtimeMs < maxAgeMinutes * 60_000;
  if (fresh) return DEMO_STATE;
  fs.mkdirSync(path.dirname(DEMO_STATE), { recursive: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await signInAsDemo(page);
  const tmp = `${DEMO_STATE}.${process.pid}.tmp`;
  await context.storageState({ path: tmp });
  await context.close();
  try {
    fs.renameSync(tmp, DEMO_STATE);
  } catch (err) {
    fs.rmSync(tmp, { force: true });
    if (!fs.existsSync(DEMO_STATE)) throw err;
  }
  return DEMO_STATE;
}

export const HIDE_DEV_NOISE = `
  nextjs-portal, [data-nextjs-toast], [data-nextjs-dialog-overlay], #__next-build-watcher,
  vite-error-overlay, #webpack-dev-server-client-overlay, astro-dev-toolbar, #svelte-announcer:empty,
  [data-tanstack-query-devtools], .tsqd-parent-container, #react-query-devtools { display: none !important; }
`;
