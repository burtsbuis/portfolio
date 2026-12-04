import { inboxFor, validate, WORK_TYPES, type ContactFields, parsePhone } from '@/lib/contact';
import { INBOX_MAIN, INBOX_MEDIA } from '@/lib/inboxes';
import { verifyProof } from '@/lib/altcha';
import { env, sendMail, supabaseCountRecent, supabaseInsert } from '@/lib/server';

/**
 * Contact form endpoint.
 * 1. Validates with the same rules as the form.
 * 2. Saves the message to Supabase (table: contact_messages), so nothing is lost if email fails.
 * 3. Emails it through Gmail: photo/video to the production inbox, everything else to the main one.
 * Either step can be switched off by leaving its environment variables unset, but at least one must be on.
 */
export async function POST(req: Request) {
  let body: Partial<ContactFields> & { company?: string; proof?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Bad request' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (body.company) return Response.json({ ok: true });

  const f: ContactFields = {
    name: String(body.name || '').slice(0, 200),
    email: String(body.email || '').slice(0, 200),
    phone: String(body.phone || '').slice(0, 40),
    work: String(body.work || ''),
    msg: String(body.msg || '').slice(0, 5000),
  };
  const errors = validate(f);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });
  // Store phone numbers in one consistent format, however they were typed.
  f.phone = parsePhone(f.phone)?.display ?? '';

  // Proof-of-work: stops scripted submissions.
  if (!(await verifyProof(body.proof))) {
    return Response.json({ ok: false, error: 'We couldn’t verify that request. Refresh the page and try again.' }, { status: 403 });
  }

  // Rate limits: 3 messages per email per hour, 20 site-wide per 10 minutes. Fails open if Supabase is down.
  const [mine, recent] = await Promise.all([
    supabaseCountRecent('contact_messages', 60, { email: f.email.trim() }),
    supabaseCountRecent('contact_messages', 10),
  ]);
  if ((mine ?? 0) >= 3 || (recent ?? 0) >= 20) {
    return Response.json({ ok: false, error: 'You’ve sent a few messages already. Please try again in a little while.' }, { status: 429 });
  }

  const inbox = inboxFor(f.work);
  const to = inbox === 'media' ? INBOX_MEDIA : INBOX_MAIN;
  const workLabel = WORK_TYPES.find((w) => w.value === f.work)?.label || f.work;

  const { supabaseUrl, supabaseKey, smtpUser, smtpPass } = env();

  if (!(supabaseUrl && supabaseKey) && !(smtpUser && smtpPass)) {
    console.error('Contact form: no storage or email configured.');
    return Response.json({ ok: false, error: 'Not configured' }, { status: 503 });
  }

  const [saved, emailed] = await Promise.all([
    supabaseInsert('contact_messages', { name: f.name, email: f.email, phone: f.phone || null, work: f.work, message: f.msg, inbox }),
    sendMail({
      to,
      replyTo: `"${f.name.replace(/"/g, '')}" <${f.email}>`,
      subject: `[${workLabel}] New inquiry from ${f.name}`,
      text: [`Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone || '-'}`, `Work: ${workLabel}`, '', f.msg].join('\n'),
    }),
  ]);

  if (!saved && !emailed) return Response.json({ ok: false, error: 'Could not send' }, { status: 502 });
  if (!emailed) console.warn('Contact form: saved to Supabase but email did not send.');
  return Response.json({ ok: true });
}
