import { altchaReady, newChallenge } from '@/lib/altcha';

/** POST -> a fresh signed proof-of-work challenge. POST so it's never cached. */
export async function POST() {
  if (!altchaReady()) return Response.json({ error: 'Not configured' }, { status: 503 });
  return Response.json(await newChallenge(), { headers: { 'Cache-Control': 'no-store' } });
}
