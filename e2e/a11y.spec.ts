// e2e/a11y.spec.ts: automatic accessibility checks with axe (makewebapp).
// Runs in light and dark mode at phone viewport (390x844) against WCAG 2.2 A and AA.

import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { demoState, HIDE_DEV_NOISE } from './demo-auth';

type Checked = {
  name?: string;
  path: string;
  signedIn?: boolean;
  themes?: Array<'light' | 'dark'>;
  prepare?: (page: Page) => Promise<void>;
};

const PAGES: Checked[] = [
  { path: '/', signedIn: false },
  { path: '/preview/main', signedIn: false },
  {
    name: '/preview/main (parent dialog)',
    path: '/preview/main',
    signedIn: false,
    prepare: async (page) => {
      await page.getByRole('button', { name: /parent controls/i }).click();
      await expect(page.getByText(/parents only/i)).toBeVisible();
    },
  },
  { path: '/preview/offer', signedIn: false },
  {
    name: '/preview/components (error state)',
    path: '/preview/components',
    signedIn: false,
    prepare: async (page) => {
      await page.getByRole('button', { name: /show error state/i }).click();
      await expect(page.getByText(/enter a name between 1 and 15/i)).toBeVisible();
    },
  },
];

for (const p of PAGES) {
  const label = p.name ?? p.path;
  for (const theme of p.themes ?? (['light', 'dark'] as const)) {
    test(`a11y ${label} (${theme})`, async ({ browser }) => {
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
      expect(problems, `accessibility problems on ${label} in ${theme} mode`).toEqual([]);
    });
  }
}
