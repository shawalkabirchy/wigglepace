import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, type AppStateStatus } from 'react-native';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getConfig, isCloudConfigured } from '../config';
import { logger } from '../logger';

let client: SupabaseClient | null = null;
let appStateSubscription: { remove: () => void } | null = null;

/**
 * Lazy Supabase Cloud client; returns null cleanly while running offline or before setup.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (client) return client;
  const config = getConfig();
  if (!isCloudConfigured(config) || !config.supabaseUrl || !config.supabasePublishableKey) {
    logger.debug('Supabase client requested before cloud env vars are configured.');
    return null;
  }

  client = createClient(config.supabaseUrl, config.supabasePublishableKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });

  return client;
}

export function bindAppStateAutoRefresh(supabase: SupabaseClient | null = getSupabaseClient()): () => void {
  if (!supabase) return () => {};
  const detach = () => {
    appStateSubscription?.remove();
    appStateSubscription = null;
  };
  if (appStateSubscription) return detach;

  const onChange = (state: AppStateStatus) => {
    if (state === 'active') {
      void supabase.auth.startAutoRefresh();
    } else {
      void supabase.auth.stopAutoRefresh();
    }
  };

  appStateSubscription = AppState.addEventListener('change', onChange);
  return detach;
}
