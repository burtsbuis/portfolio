import nodemailer from 'nodemailer';
import { inboxFor, validate, WORK_TYPES, type ContactFields } from '@/lib/contact';
import { SITE } from '@/content/site';

/**
 * Contact form endpoint.
 * 1. Validates with the same rules as the form.
 * 2. Saves the message to Supabase (table: contact_messages), so nothing is lost if email fails.
 * 3. Emails it through Gmail: photo/video to the production inbox, everything else to the main one.
 * Either step can be switched off by leaving its environment variables unset, but at least one must be on.
 */
export async function POST(req: Request) {
  let body: Partial<ContactFields> & { company?: string };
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
    phone: String(body.phone || '').slice(0, 20),
    work: String(body.work || ''),
    msg: String(body.msg || '').slice(0, 5000),
  };
  const errors = validate(f);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const inbox = inboxFor(f.work);
  const to = inbox === 'media' ? process.env.CONTACT_TO_MEDIA || SITE.mediaEmail : process.env.CONTACT_TO_MAIN || SITE.email;
  const workLabel = WORK_TYPES.find((w) => w.value === f.work)?.label || f.work;

  // Accept the project URL with or without the /rest/v1 suffix Supabase's Data API page shows.
  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const smtpUser = process.env.GMAIL_USER?.trim();
  // Google shows App Passwords in groups of four; spaces are fine to paste.
  const smtpPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');

  if (!(supabaseUrl && supabaseKey) && !(smtpUser && smtpPass)) {
    console.error('Contact form: no storage or email configured.');
    return Response.json({ ok: false, error: 'Not configured' }, { status: 503 });
  }

  let saved = false;
  let emailed = false;

  if (supabaseUrl && supabaseKey) {
    try {
      const r = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          // Legacy service_role keys are JWTs and also go in Authorization; newer sb_secret_ keys must not.
          ...(supabaseKey.startsWith('eyJ') ? { Authorization: `Bearer ${supabaseKey}` } : {}),
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({ name: f.name, email: f.email, phone: f.phone || null, work: f.work, message: f.msg, inbox }),
      });
      saved = r.ok;
      if (!r.ok) console.error('Supabase insert failed', r.status, await r.text());
    } catch (e) {
      console.error('Supabase insert error', e);
    }
  }

  if (smtpUser && smtpPass) {
    try {
      const transport = nodemailer.createTransport({ service: 'gmail', auth: { user: smtpUser, pass: smtpPass } });
      await transport.sendMail({
        from: `"Kelvin Bui site" <${smtpUser}>`,
        to,
        replyTo: `"${f.name.replace(/"/g, '')}" <${f.email}>`,
        subject: `[${workLabel}] New inquiry from ${f.name}`,
        text: [`Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone || '-'}`, `Work: ${workLabel}`, '', f.msg].join('\n'),
      });
      emailed = true;
    } catch (e) {
      console.error('Email send error', e);
    }
  }

  if (!saved && !emailed) return Response.json({ ok: false, error: 'Could not send' }, { status: 502 });
  if (!emailed) console.warn('Contact form: saved to Supabase but email did not send.');
  return Response.json({ ok: true });
}
