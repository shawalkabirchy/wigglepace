// e2e/a11y.spec.ts: automatic accessibility checks with axe (makewebapp).
// Runs in light and dark mode at phone viewport (390x844) against WCAG 2.2 A and AA.

import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { demoState, HIDE_DEV_NOISE } from './demo-auth';

type Checked = {
  path: string;
  signedIn?: boolean;
  themes?: Array<'light' | 'dark'>;
  prepare?: (page: Page) => Promise<void>;
};

const PAGES: Checked[] = [
  { path: '/', signedIn: false },
];

for (const p of PAGES) {
  for (const theme of p.themes ?? (['light', 'dark'] as const)) {
    test(`a11y ${p.path} (${theme})`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        colorScheme: theme,
        storageState: p.signedIn === false ? undefined : await demoState(browser),
      });
      const page = await context.newPage();
      await page.goto(p.path);
      await page.addStyleTag({ content: HIDE_DEV_NOISE });
      await page.waitForLoadState('networkidle');
      if (p.prepare) await p.prepare(page);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const problems = results.violations.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.help}. ${v.nodes.length} element(s), e.g. ${v.nodes
            .slice(0, 3)
            .map((n) => n.target.join(' '))
            .join(' | ')}`,
      );
      await context.close();
      expect(problems, `accessibility problems on ${p.path} in ${theme} mode`).toEqual([]);
    });
  }
}
