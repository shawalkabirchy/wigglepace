import { test, expect } from '@playwright/test';

test('home page renders WigglePace without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: /wigglepace/i })).toBeVisible();
  await expect(page.getByText(/free plan/i)).toBeVisible();
  await page.getByRole('button', { name: /check local readiness/i }).click();
  await expect(page.getByText(/ready offline/i)).toBeVisible();
  expect(errors, `unexpected console/page errors: ${errors.join('; ')}`).toEqual([]);
});
