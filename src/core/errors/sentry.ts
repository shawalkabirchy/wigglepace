import Constants, { ExecutionEnvironment } from 'expo-constants';
import { getConfig } from '../config';
import { logger } from '../logger';
import { scrubSentryEvent, type ScrubbableEvent } from './scrub';

let initialized = false;
let activeSentry: typeof import('@sentry/react-native') | null = null;

function isExpoGo(): boolean {
  return Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
}

export function initErrorMonitoring(): void {
  if (initialized) return;
  initialized = true;

  const { sentryDsn, isDev } = getConfig();
  if (!sentryDsn) {
    logger.debug('Sentry DSN not configured; error monitoring running locally only.');
    return;
  }

  if (isExpoGo()) {
    logger.info('Skipping native Sentry init inside Expo Go.');
    return;
  }

  try {
    // Lazy require avoids crashing Expo Go or environments without native bindings.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Sentry = require('@sentry/react-native') as typeof import('@sentry/react-native');
    Sentry.init({
      dsn: sentryDsn,
      debug: isDev,
      sendDefaultPii: false,
      enableNativeFramesTracking: false,
      beforeSend(event) {
        return scrubSentryEvent(event as unknown as ScrubbableEvent) as unknown as typeof event;
      },
    });
    activeSentry = Sentry;
    logger.info('Sentry initialized with sendDefaultPii: false');
  } catch (err) {
    logger.warn('Sentry native initialization skipped', {
      reason: err instanceof Error ? err.message : String(err),
    });
  }
}

export function captureError(error: unknown, context?: { requestId?: string; area?: string }): void {
  logger.error('Captured error', {
    requestId: context?.requestId,
    area: context?.area,
    name: error instanceof Error ? error.name : 'UnknownError',
    message: error instanceof Error ? error.message : String(error),
  });

  if (!activeSentry) return;

  activeSentry.withScope((scope) => {
    if (context?.requestId) scope.setTag('requestId', context.requestId);
    if (context?.area) scope.setTag('area', context.area);
    activeSentry?.captureException(error);
  });
}
