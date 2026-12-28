import { logger } from '../logger';

/**
 * Web export stub so Playwright/axe runs cleanly without native Sentry bindings.
 */
export function initErrorMonitoring(): void {
  logger.debug('Error monitoring stub active on web export.');
}

export function captureError(error: unknown, context?: { requestId?: string; area?: string }): void {
  logger.error('Captured error (web stub)', {
    requestId: context?.requestId,
    area: context?.area,
    name: error instanceof Error ? error.name : 'UnknownError',
    message: error instanceof Error ? error.message : String(error),
  });
}
