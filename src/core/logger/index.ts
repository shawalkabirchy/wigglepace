export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const REDACTED_KEYS = new Set([
  'email',
  'token',
  'password',
  'secret',
  'key',
  'apikey',
  'authorization',
  'nickname',
  'dsn',
]);

let requestCounter = 0;

export function createRequestId(): string {
  requestCounter += 1;
  const rand = Math.random().toString(36).slice(2, 8);
  return `req_${Date.now().toString(36)}_${requestCounter.toString(36)}_${rand}`;
}

export function redactFields(data: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (!data) return undefined;
  const output: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    const lower = k.toLowerCase();
    const isSensitive =
      REDACTED_KEYS.has(lower) ||
      lower.includes('token') ||
      lower.includes('secret') ||
      lower.includes('password') ||
      lower.includes('email');
    output[k] = isSensitive ? '[REDACTED]' : v;
  }
  return output;
}

function emit(level: LogLevel, message: string, context?: Record<string, unknown>): void {
  const safeContext = redactFields(context);
  const entry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...(safeContext ? { context: safeContext } : {}),
  };

  if (level === 'error') {
    console.error(JSON.stringify(entry));
  } else if (level === 'warn') {
    console.warn(JSON.stringify(entry));
  } else if (typeof __DEV__ === 'undefined' || __DEV__ || level === 'info') {
    console.log(JSON.stringify(entry));
  }
}

export const logger = {
  debug: (message: string, context?: Record<string, unknown>) => emit('debug', message, context),
  info: (message: string, context?: Record<string, unknown>) => emit('info', message, context),
  warn: (message: string, context?: Record<string, unknown>) => emit('warn', message, context),
  error: (message: string, context?: Record<string, unknown>) => emit('error', message, context),
};
