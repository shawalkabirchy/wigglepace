import fs from 'node:fs';
import { defineConfig } from '@playwright/test';

if (fs.existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

const port = Number(process.env.E2E_PORT ?? '3000');
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: 'line',
  use: {
    baseURL,
    viewport: { width: 390, height: 844 },
    trace: 'on-first-retry',
  },
  webServer: {
    command: `npx serve dist -s -l ${port}`,
    url: baseURL,
    timeout: 60_000,
    reuseExistingServer: !process.env.CI,
  },
});
