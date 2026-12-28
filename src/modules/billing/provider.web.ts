import type { BillingProvider } from './index';

/**
 * Web stub twin so Expo web export and Playwright/axe tests run without Google Play Billing.
 */
export const billingProvider: BillingProvider = {
  isAvailable: false,
  async initialize(): Promise<void> {
    // No store billing on web export.
  },
  async restorePurchases(): Promise<boolean> {
    return false;
  },
};
