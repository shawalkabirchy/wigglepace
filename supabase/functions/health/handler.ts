export interface HealthDeps {
  appVersion: string;
  pingDb: () => Promise<boolean>;
  now?: () => string;
}

export interface HealthResponse {
  status: number;
  body: {
    ok: boolean;
    version: string;
    database: 'ok' | 'unavailable';
    timestamp: string;
  };
}

/**
 * Pure health handler so unit tests can verify uptime responses without Deno.
 */
export async function handleHealthRequest(deps: HealthDeps): Promise<HealthResponse> {
  const timestamp = (deps.now ?? (() => new Date().toISOString()))();
  try {
    const dbOk = await deps.pingDb();
    return {
      status: dbOk ? 200 : 503,
      body: {
        ok: dbOk,
        version: deps.appVersion,
        database: dbOk ? 'ok' : 'unavailable',
        timestamp,
      },
    };
  } catch {
    return {
      status: 503,
      body: {
        ok: false,
        version: deps.appVersion,
        database: 'unavailable',
        timestamp,
      },
    };
  }
}
