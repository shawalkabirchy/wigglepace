export type ErrorCode =
  | 'VALIDATION'
  | 'OFFLINE'
  | 'GATE_LOCKED'
  | 'ENTITLEMENT_REQUIRED'
  | 'SYNC_FAILED'
  | 'RATE_LIMITED'
  | 'EXTERNAL_SERVICE'
  | 'UNKNOWN';

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly requestId?: string;
  readonly recoverable: boolean;

  constructor(
    code: ErrorCode,
    message: string,
    options?: { requestId?: string; recoverable?: boolean; cause?: unknown },
  ) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.requestId = options?.requestId;
    this.recoverable = options?.recoverable ?? true;
    if (options?.cause !== undefined) {
      (this as Error & { cause?: unknown }).cause = options.cause;
    }
  }
}

export class ValidationError extends AppError {
  constructor(message: string, requestId?: string) {
    super('VALIDATION', message, { requestId, recoverable: true });
    this.name = 'ValidationError';
  }
}

export class OfflineError extends AppError {
  constructor(message = 'You appear to be offline. Local routines keep working.', requestId?: string) {
    super('OFFLINE', message, { requestId, recoverable: true });
    this.name = 'OfflineError';
  }
}

export class GateLockedError extends AppError {
  constructor(message = 'Ask a grown-up to unlock this action.', requestId?: string) {
    super('GATE_LOCKED', message, { requestId, recoverable: true });
    this.name = 'GateLockedError';
  }
}

export class EntitlementRequiredError extends AppError {
  constructor(message = 'Family Pro unlocks this feature.', requestId?: string) {
    super('ENTITLEMENT_REQUIRED', message, { requestId, recoverable: true });
    this.name = 'EntitlementRequiredError';
  }
}

export class RateLimitError extends AppError {
  constructor(message = 'Please wait a little before trying again.', requestId?: string) {
    super('RATE_LIMITED', message, { requestId, recoverable: true });
    this.name = 'RateLimitError';
  }
}

export class SyncError extends AppError {
  constructor(message = 'Could not sync right now. Your local routines are safe.', requestId?: string) {
    super('SYNC_FAILED', message, { requestId, recoverable: true });
    this.name = 'SyncError';
  }
}

export class ExternalServiceError extends AppError {
  constructor(message: string, requestId?: string) {
    super('EXTERNAL_SERVICE', message, { requestId, recoverable: true });
    this.name = 'ExternalServiceError';
  }
}

export { scrubSentryEvent, type ScrubbableEvent } from './scrub';
export { initErrorMonitoring, captureError } from './sentry';
