export interface BillingProvider {
  readonly isAvailable: boolean;
  initialize(appUserId?: string): Promise<void>;
  restorePurchases(): Promise<boolean>;
}

export { billingProvider } from './provider';
