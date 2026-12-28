import { createClient } from 'jsr:@supabase/supabase-js@2';
import { handleHealthRequest } from './handler.ts';

const APP_VERSION = '0.1.0';

Deno.serve(async () => {
  const url = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? Deno.env.get('SUPABASE_ANON_KEY');

  const result = await handleHealthRequest({
    appVersion: APP_VERSION,
    pingDb: async () => {
      if (!url || !key) return false;
      const client = createClient(url, key, { auth: { persistSession: false } });
      // Lightweight query against public config table once Phase 5/7 creates it;
      // accepts missing-table (42P01/PGRST205) as reachable Postgres during skeleton phase.
      const { error } = await client.from('app_config').select('min_supported_version_android').limit(1);
      if (!error) return true;
      return error.code === '42P01' || error.code === 'PGRST205';
    },
  });

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
});
