export interface AppConfig {
  supabaseUrl: string | null;
  supabasePublishableKey: string | null;
  revenueCatAndroidKey: string | null;
  sentryDsn: string | null;
  appVersion: string;
  isDev: boolean;
}

const APP_VERSION = '0.1.0';

function parseOptionalUrl(raw: string | undefined, name: string, isDev: boolean): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      throw new Error(`${name} must use http or https protocol`);
    }
    return trimmed;
  } catch (err) {
    const message = `Invalid URL in ${name}: ${err instanceof Error ? err.message : String(err)}`;
    if (isDev) {
      throw new Error(message);
    }
    return null;
  }
}

export function loadConfig(
  env: Record<string, string | undefined> = process.env,
  isDev: boolean = typeof __DEV__ !== 'undefined' ? __DEV__ : env.NODE_ENV !== 'production',
): AppConfig {
  return {
    supabaseUrl: parseOptionalUrl(env.EXPO_PUBLIC_SUPABASE_URL, 'EXPO_PUBLIC_SUPABASE_URL', isDev),
    supabasePublishableKey: env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() || null,
    revenueCatAndroidKey: env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY?.trim() || null,
    sentryDsn: parseOptionalUrl(env.EXPO_PUBLIC_SENTRY_DSN, 'EXPO_PUBLIC_SENTRY_DSN', isDev),
    appVersion: APP_VERSION,
    isDev,
  };
}

let cachedConfig: AppConfig | null = null;

export function getConfig(): AppConfig {
  if (!cachedConfig) {
    cachedConfig = loadConfig();
  }
  return cachedConfig;
}

export function resetConfigCacheForTests(): void {
  cachedConfig = null;
}

export function isCloudConfigured(config: AppConfig = getConfig()): boolean {
  return Boolean(config.supabaseUrl && config.supabasePublishableKey);
}
