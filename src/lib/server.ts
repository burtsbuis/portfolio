import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

/** Trimmed env values; tolerant of pasted spaces and the /rest/v1 suffix Supabase shows. */
export function env() {
  return {
    supabaseUrl: process.env.SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, ''),
    supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
    smtpUser: process.env.GMAIL_USER?.trim(),
    smtpPass: process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, ''),
  };
}

/** Insert one row into a Supabase table with the server key. Returns true on success. */
export async function supabaseInsert(table: string, row: Record<string, unknown>) {
  const { supabaseUrl, supabaseKey } = env();
  if (!supabaseUrl || !supabaseKey) return false;
  try {
    const r = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: supabaseKey,
        // Legacy service_role keys are JWTs and also go in Authorization; newer sb_secret_ keys must not.
        ...(supabaseKey.startsWith('eyJ') ? { Authorization: `Bearer ${supabaseKey}` } : {}),
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(row),
    });
    if (!r.ok) console.error(`Supabase insert into ${table} failed`, r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error(`Supabase insert into ${table} error`, e);
    return false;
  }
}

/** Send a plain-text email from the site's Gmail account. Returns true on success. */
export async function sendMail(opts: { to: string; subject: string; text: string; replyTo?: string }) {
  const { smtpUser, smtpPass } = env();
  if (!smtpUser || !smtpPass) return false;
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user: smtpUser, pass: smtpPass } });
    await transport.sendMail({ from: `"Kelvin Bui site" <${smtpUser}>`, ...opts });
    return true;
  } catch (e) {
    console.error('Email send error', e);
    return false;
  }
}

// ---- Short-lived download tokens (HMAC-signed expiry; no database needed) ----

function secret() {
  return process.env.DOWNLOAD_SECRET || env().supabaseKey || env().smtpPass || '';
}

export function signToken(ttlSeconds: number) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const sig = createHmac('sha256', secret()).update(String(exp)).digest('base64url');
  return `${exp}.${sig}`;
}

export function verifyToken(token: string | null) {
  if (!token || !secret()) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const want = createHmac('sha256', secret()).update(exp).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}
