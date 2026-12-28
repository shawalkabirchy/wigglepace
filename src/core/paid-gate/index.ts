import { RateLimitError } from '../errors';

export type MeteredService = 'otp_email' | 'cloud_sync';

export interface RateLimitRule {
  maxCount: number;
  windowLabel: string;
}

export const RATE_LIMITS: Record<MeteredService, RateLimitRule> = {
  otp_email: { maxCount: 5, windowLabel: 'hour' },
  cloud_sync: { maxCount: 100, windowLabel: 'day' },
};

/**
 * Single door enforcing metered service caps before any billed cloud call executes.
 */
export function assertWithinRateLimit(
  service: MeteredService,
  currentCount: number,
  requestId?: string,
): void {
  const rule = RATE_LIMITS[service];
  if (currentCount >= rule.maxCount) {
    throw new RateLimitError(
      `Limit reached (${rule.maxCount} per ${rule.windowLabel}). Please try again later.`,
      requestId,
    );
  }
}
