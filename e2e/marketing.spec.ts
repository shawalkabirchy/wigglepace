// e2e/marketing.spec.ts: screenshots for the build-in-public kits (makewebapp, marketing.md).
// Copied into the project in Phase 3. Each kit adds one entry to SHOTS.

import { test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { demoState, HIDE_DEV_NOISE } from './demo-auth';

type Shot = {
  kit: string;
  name?: string;
  path: string;
  signedIn?: boolean;
  mobile?: boolean;
  clock?: string;
  prepare?: (page: Page) => Promise<void>;
};

const SHOTS: Shot[] = [
  // Add entries as user-visible kits land in Phase 7.
];

const SIZES = [
  { key: 'desktop', viewport: { width: 1440, height: 900 }, mobile: false },
  { key: 'mobile', viewport: { width: 390, height: 844 }, mobile: true },
];

const fileFor = (shot: Shot, mobile: boolean) => {
  const name = shot.name ?? 'main';
  const file = mobile ? (name === 'main' ? 'raw-mobile' : `raw-${name}-mobile`) : `raw-${name}`;
  return path.resolve('marketing', shot.kit, 'images', `${file}.png`);
};

for (const shot of SHOTS) {
  for (const size of SIZES.filter((s) => !s.mobile || shot.mobile)) {
    const out = fileFor(shot, size.mobile);
    test(`${shot.kit} ${path.basename(out)}`, { tag: '@shots' }, async ({ browser }) => {
      test.skip(fs.existsSync(out), `${path.relative(process.cwd(), out)} exists; delete it to retake`);
      const context = await browser.newContext({
        viewport: size.viewport,
        deviceScaleFactor: 2,
        isMobile: size.mobile,
        hasTouch: size.mobile,
        storageState: shot.signedIn === false ? undefined : await demoState(browser),
      });
      const page = await context.newPage();
      if (shot.clock) await page.clock.setFixedTime(new Date(shot.clock));
      await page.goto(shot.path);
      await page.addStyleTag({ content: HIDE_DEV_NOISE });
      await page.waitForLoadState('networkidle');
      if (shot.prepare) await shot.prepare(page);
      await page.evaluate(() => document.fonts.ready);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await page.screenshot({ path: out, animations: 'disabled', caret: 'hide' });
      await context.close();
    });
  }
}
