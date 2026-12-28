export interface ScrubbableEvent {
  user?: Record<string, unknown>;
  request?: {
    headers?: Record<string, unknown>;
    cookies?: unknown;
    data?: unknown;
  };
  extra?: Record<string, unknown>;
  tags?: Record<string, unknown>;
}

const PII_KEY_PATTERN = /email|nickname|child|token|secret|password|authorization|cookie/i;

/**
 * Privacy-first Sentry beforeSend scrubber required for Google Play Families Policy.
 */
export function scrubSentryEvent<T extends ScrubbableEvent>(event: T): T {
  const scrubbed: T = { ...event };

  // Never send user identity fields (email, IP, username, id).
  if (scrubbed.user) {
    delete scrubbed.user;
  }

  if (scrubbed.request) {
    const nextRequest = { ...scrubbed.request };
    delete nextRequest.headers;
    delete nextRequest.cookies;
    delete nextRequest.data;
    scrubbed.request = nextRequest;
  }

  if (scrubbed.extra) {
    const cleanExtra: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(scrubbed.extra)) {
      if (!PII_KEY_PATTERN.test(key)) {
        cleanExtra[key] = value;
      }
    }
    scrubbed.extra = cleanExtra;
  }

  return scrubbed;
}
