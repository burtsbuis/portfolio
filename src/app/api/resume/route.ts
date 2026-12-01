import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE } from '@/content/site';
import { INBOX_MAIN } from '@/lib/inboxes';
import { verifyProof } from '@/lib/altcha';
import { sendMail, signToken, supabaseCountRecent, supabaseInsert, verifyToken } from '@/lib/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/**
 * POST { email } -> { url } : records the request and returns a link that works for 10 minutes.
 * GET ?t=token            -> the PDF, as a download, marked noindex.
 */
export async function POST(req: Request) {
  let body: { email?: string; company?: string; proof?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const email = String(body.email || '').trim().slice(0, 200);
  if (!EMAIL_RE.test(email)) return Response.json({ ok: false, error: 'Enter a valid email, like name@domain.com.' }, { status: 422 });

  // Honeypot: bots get a link that never works.
  if (body.company) return Response.json({ ok: true, url: '/api/resume?t=0.x' });

  if (!process.env.DOWNLOAD_SECRET && !process.env.SUPABASE_SERVICE_ROLE_KEY && !process.env.GMAIL_APP_PASSWORD) {
    console.error('Resume download: no secret configured.');
    return Response.json({ ok: false, error: 'Downloads are unavailable right now.' }, { status: 503 });
  }

  if (!(await verifyProof(body.proof))) {
    return Response.json({ ok: false, error: 'We couldn’t verify that request. Refresh the page and try again.' }, { status: 403 });
  }

  // Rate limits: 5 per email per hour, 30 site-wide per 10 minutes. Fails open if Supabase is down.
  const [mine, recent] = await Promise.all([supabaseCountRecent('resume_requests', 60, { email }), supabaseCountRecent('resume_requests', 10)]);
  if ((mine ?? 0) >= 5 || (recent ?? 0) >= 30) {
    return Response.json({ ok: false, error: 'Too many downloads right now. Please try again in a little while.' }, { status: 429 });
  }

  await Promise.all([
    supabaseInsert('resume_requests', { email }),
    sendMail({ to: INBOX_MAIN, replyTo: email, subject: `[Resume] Downloaded by ${email}`, text: `${email} downloaded your resume from ${SITE.url}/resume.` }),
  ]);

  return Response.json({ ok: true, url: `/api/resume?t=${encodeURIComponent(signToken(600))}` });
}

export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get('t');
  const noindex = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'private, no-store' };
  if (!verifyToken(t)) {
    return new Response('This download link has expired. Head back to the resume page to get a fresh one.', {
      status: 403,
      headers: { ...noindex, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const pdf = await readFile(path.join(process.cwd(), 'private', 'Kelvin_Bui_Resume.pdf'));
  return new Response(new Uint8Array(pdf), {
    headers: {
      ...noindex,
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Kelvin_Bui_Resume.pdf"',
    },
  });
}
