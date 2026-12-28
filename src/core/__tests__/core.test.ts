import { loadConfig, isCloudConfigured } from '../config';
import {
  AppError,
  ValidationError,
  RateLimitError,
  scrubSentryEvent,
} from '../errors';
import { createRequestId, redactFields } from '../logger';
import {
  getDefaultEntitlement,
  canStartAutoReplan,
  canAddChild,
  canUseRoutineType,
  type EntitlementSnapshot,
} from '../entitlements';
import { isFlagEnabled } from '../flags';
import { assertWithinRateLimit, RATE_LIMITS } from '../paid-gate';
import { handleHealthRequest } from '../../../supabase/functions/health/handler';

describe('core/config', () => {
  it('allows unset optional cloud keys for offline-first use', () => {
    const cfg = loadConfig({}, true);
    expect(cfg.supabaseUrl).toBeNull();
    expect(cfg.supabasePublishableKey).toBeNull();
    expect(cfg.sentryDsn).toBeNull();
    expect(isCloudConfigured(cfg)).toBe(false);
  });

  it('rejects malformed URLs in dev', () => {
    expect(() =>
      loadConfig({ EXPO_PUBLIC_SUPABASE_URL: 'not-a-url' }, true),
    ).toThrow(/EXPO_PUBLIC_SUPABASE_URL/);
  });

  it('treats malformed URLs as null in production instead of crashing startup', () => {
    const cfg = loadConfig({ EXPO_PUBLIC_SENTRY_DSN: 'ftp://bad.example' }, false);
    expect(cfg.sentryDsn).toBeNull();
  });

  it('detects when Supabase cloud is configured', () => {
    const cfg = loadConfig(
      {
        EXPO_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
        EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
      },
      true,
    );
    expect(isCloudConfigured(cfg)).toBe(true);
  });
});

describe('core/errors & scrubSentryEvent', () => {
  it('constructs typed AppError subclasses', () => {
    const err = new ValidationError('Invalid step duration', 'req_1');
    expect(err).toBeInstanceOf(AppError);
    expect(err.code).toBe('VALIDATION');
    expect(err.requestId).toBe('req_1');
    expect(err.recoverable).toBe(true);
  });

  it('scrubs user, request headers/cookies/data, and PII extras before sending to Sentry', () => {
    const scrubbed = scrubSentryEvent({
      user: { email: 'parent@example.com', id: 'user_123' },
      request: {
        headers: { Authorization: 'Bearer secret' },
        cookies: 'session=abc',
        data: { nickname: 'Sam' },
      },
      extra: {
        childNickname: 'Sam',
        parentEmail: 'parent@example.com',
        authToken: 'tok_123',
        stepCount: 5,
      },
      tags: { requestId: 'req_42' },
    });

    expect(scrubbed.user).toBeUndefined();
    expect(scrubbed.request?.headers).toBeUndefined();
    expect(scrubbed.request?.cookies).toBeUndefined();
    expect(scrubbed.request?.data).toBeUndefined();
    expect(scrubbed.extra).toEqual({ stepCount: 5 });
    expect(scrubbed.tags).toEqual({ requestId: 'req_42' });
  });
});

describe('core/logger', () => {
  it('generates unique request IDs', () => {
    const a = createRequestId();
    const b = createRequestId();
    expect(a).toMatch(/^req_/);
    expect(a).not.toBe(b);
  });

  it('redacts sensitive fields', () => {
    expect(
      redactFields({
        email: 'parent@example.com',
        apiToken: 'secret',
        nickname: 'Milo',
        stepIndex: 2,
      }),
    ).toEqual({
      email: '[REDACTED]',
      apiToken: '[REDACTED]',
      nickname: '[REDACTED]',
      stepIndex: 2,
    });
  });
});

describe('core/entitlements', () => {
  const free = getDefaultEntitlement();
  const pro: EntitlementSnapshot = {
    tier: 'family_pro',
    status: 'active',
    expiresAt: '2027-12-28T00:00:00Z',
    productId: 'wigglepace_pro_annual',
    lastVerifiedAt: '2026-12-28T00:00:00Z',
  };

  it('enforces Free limits (3 auto-replan runs, 1 child, morning only)', () => {
    expect(free.tier).toBe('free');
    expect(canStartAutoReplan(free, 2)).toBe(true);
    expect(canStartAutoReplan(free, 3)).toBe(false);
    expect(canAddChild(free, 0)).toBe(true);
    expect(canAddChild(free, 1)).toBe(false);
    expect(canUseRoutineType(free, 'morning')).toBe(true);
    expect(canUseRoutineType(free, 'bedtime')).toBe(false);
  });

  it('unlocks Family Pro limits (unlimited runs, up to 3 kids, all routine types)', () => {
    expect(canStartAutoReplan(pro, 25)).toBe(true);
    expect(canAddChild(pro, 2)).toBe(true);
    expect(canAddChild(pro, 3)).toBe(false);
    expect(canUseRoutineType(pro, 'bedtime')).toBe(true);
    expect(canUseRoutineType(pro, 'afternoon')).toBe(true);
  });

  it('falls back to Free when a cancelled Pro subscription passes expiresAt', () => {
    const expiredCancelled: EntitlementSnapshot = {
      ...pro,
      status: 'cancelled',
      expiresAt: '2025-01-01T00:00:00Z',
    };
    expect(canStartAutoReplan(expiredCancelled, 3)).toBe(false);
    expect(canAddChild(expiredCancelled, 1)).toBe(false);
    expect(canUseRoutineType(expiredCancelled, 'bedtime')).toBe(false);
  });
});

describe('core/flags', () => {
  it('defaults future version flags to false', () => {
    expect(isFlagEnabled('v2_evening_prep')).toBe(false);
    expect(isFlagEnabled('v2_custom_photos')).toBe(false);
    expect(isFlagEnabled('v3_multi_device_sync')).toBe(false);
    expect(isFlagEnabled('v2_evening_prep', { v2_evening_prep: true })).toBe(true);
  });
});

describe('core/paid-gate', () => {
  it('allows calls below limit and throws RateLimitError at or past cap', () => {
    expect(() => assertWithinRateLimit('otp_email', RATE_LIMITS.otp_email.maxCount - 1)).not.toThrow();
    expect(() => assertWithinRateLimit('otp_email', RATE_LIMITS.otp_email.maxCount, 'req_lim')).toThrow(
      RateLimitError,
    );
    expect(() => assertWithinRateLimit('cloud_sync', RATE_LIMITS.cloud_sync.maxCount)).toThrow(RateLimitError);
  });
});

describe('supabase/functions/health/handler', () => {
  it('returns 200 when database ping succeeds', async () => {
    const res = await handleHealthRequest({
      appVersion: '0.1.0',
      pingDb: async () => true,
      now: () => '2026-12-28T00:00:00.000Z',
    });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      version: '0.1.0',
      database: 'ok',
      timestamp: '2026-12-28T00:00:00.000Z',
    });
  });

  it('returns 503 when database ping fails or throws', async () => {
    const unavailable = await handleHealthRequest({
      appVersion: '0.1.0',
      pingDb: async () => false,
    });
    expect(unavailable.status).toBe(503);
    expect(unavailable.body.ok).toBe(false);

    const threw = await handleHealthRequest({
      appVersion: '0.1.0',
      pingDb: async () => {
        throw new Error('connection refused');
      },
    });
    expect(threw.status).toBe(503);
    expect(threw.body.database).toBe('unavailable');
  });
});
