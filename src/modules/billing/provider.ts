import Constants, { ExecutionEnvironment } from 'expo-constants';
import type { BillingProvider } from './index';

const isExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/**
 * Native RevenueCat adapter slot (wired in M2 billing task; guarded safely inside Expo Go).
 */
export const billingProvider: BillingProvider = {
  isAvailable: !isExpoGo,
  async initialize(): Promise<void> {
    // Wired to react-native-purchases in M2 (Test Store key in Expo Go, Play key in builds).
  },
  async restorePurchases(): Promise<boolean> {
    return false;
  },
};
