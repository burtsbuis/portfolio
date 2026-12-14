import { env } from '@/lib/server';

/**
 * Daily heartbeat so the free Supabase project never looks idle and gets paused.
 * Vercel Cron calls this once a day (see vercel.json). It runs one tiny read on the database.
 *
 * Only Vercel's scheduler may call it: when CRON_SECRET is set in Vercel, Vercel sends it as a
 * Bearer token and we require it. Without CRON_SECRET we fall back to Vercel's cron user agent.
 */
export async function GET(req: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  const auth = req.headers.get('authorization');
  const ua = req.headers.get('user-agent') || '';
  const allowed = cronSecret ? auth === `Bearer ${cronSecret}` : ua.includes('vercel-cron');
  if (!allowed) return Response.json({ ok: false }, { status: 401 });

  const { supabaseUrl, supabaseKey } = env();
  if (!supabaseUrl || !supabaseKey) {
    console.error('Keep-alive: Supabase settings are missing.');
    return Response.json({ ok: false, error: 'Supabase not configured' }, { status: 500 });
  }

  try {
    const r = await fetch(`${supabaseUrl}/rest/v1/contact_messages?select=id&limit=1`, {
      headers: {
        apikey: supabaseKey,
        ...(supabaseKey.startsWith('eyJ') ? { Authorization: `Bearer ${supabaseKey}` } : {}),
      },
      cache: 'no-store',
    });
    if (!r.ok) {
      // A 540 or connection error here usually means the project is already paused: restore it in Supabase.
      console.error('Keep-alive: Supabase query failed', r.status, await r.text());
      return Response.json({ ok: false, status: r.status }, { status: 502 });
    }
    return Response.json({ ok: true, at: new Date().toISOString() });
  } catch (e) {
    console.error('Keep-alive: Supabase unreachable', e);
    return Response.json({ ok: false }, { status: 502 });
  }
}
