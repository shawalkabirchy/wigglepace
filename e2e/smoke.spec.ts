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

test('main runner preview switches siblings and opens parent gate', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/preview/main');
  await expect(page.getByRole('heading', { name: /put on shoes & coat/i })).toBeVisible();
  await page.getByRole('button', { name: /christopher-james/i }).click();
  await expect(page.getByRole('heading', { name: /pack backpack/i })).toBeVisible();
  await page.getByRole('button', { name: /parent controls/i }).click();
  await expect(page.getByRole('heading', { name: /parents only/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test('offer preview switches annual and monthly CTA copy', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/preview/offer');
  await expect(page.getByRole('button', { name: /start 7-day trial · \$49\.99\/yr/i })).toBeVisible();
  await page.getByRole('radio', { name: /monthly/i }).click();
  await expect(page.getByRole('button', { name: /start monthly · \$7\.99\/mo/i })).toBeVisible();
  expect(errors).toEqual([]);
});
