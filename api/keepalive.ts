// Keep-alive per Supabase (piano free: il progetto va in pausa dopo ~7 giorni
// di inattivita'). Chiamata da Vercel Cron (vedi "crons" in vercel.json) il
// lunedi' e il giovedi': fa una query reale sul database e un health check
// dell'Auth. Usa solo la anon key pubblica (le stesse env var VITE_* gia'
// configurate su Vercel per il build del frontend).
//
// Risponde 200 se Supabase e' sveglio, 502 altrimenti: cosi' il problema
// compare nei log/alert di Vercel invece di passare inosservato.

const TIMEOUT_MS = 15_000;

async function ping(url: string, headers: Record<string, string>): Promise<number> {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  return response.status;
}

export async function GET(): Promise<Response> {
  const baseUrl = process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!baseUrl || !anonKey) {
    return Response.json({ ok: false, error: 'Supabase env vars mancanti' }, { status: 500 });
  }

  try {
    const [rest, auth] = await Promise.all([
      ping(`${baseUrl}/rest/v1/profiles?select=id&limit=1`, {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      }),
      ping(`${baseUrl}/auth/v1/health`, { apikey: anonKey }),
    ]);
    // 2xx/4xx = progetto sveglio (anche 401/403 per RLS); 5xx = problema.
    const ok = rest < 500 && auth < 500;
    return Response.json({ ok, rest, auth, at: new Date().toISOString() }, { status: ok ? 200 : 502 });
  } catch (error) {
    return Response.json(
      { ok: false, error: error instanceof Error ? error.message : String(error) },
      { status: 502 },
    );
  }
}
