// Shared by the form (client) and the API route (server) so both validate the same way.

export const WORK_TYPES = [
  { value: 'web', label: 'Web' },
  { value: 'photo', label: 'Photo' },
  { value: 'video', label: 'Video' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'coffee', label: 'Coffee' },
  { value: 'other', label: 'Something else' },
] as const;

export type WorkType = (typeof WORK_TYPES)[number]['value'];
export type ContactFields = { name: string; email: string; phone: string; work: string; msg: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const MIN_MESSAGE = 10;

/**
 * Phone numbers: people can type them however they like (spaces, dashes, dots,
 * parentheses, a leading +1). We only look at the digits.
 * Returns { e164, display } for a usable number, or null.
 */
export function parsePhone(v: string) {
  const raw = String(v).trim();
  if (!raw) return null;
  if (/[A-Za-z]/.test(raw.replace(/\b(ext|x)\.?\s*\d+$/i, ''))) return null;
  const intl = raw.startsWith('+');
  const ext = raw.match(/(?:ext|x)\.?\s*(\d+)$/i)?.[1];
  const tail = ext ? ` ext. ${ext}` : '';
  let d = raw.replace(/(ext|x)\.?\s*\d+$/i, '').replace(/\D/g, '');
  if (!intl && d.length === 11 && d[0] === '1') d = d.slice(1);
  if (intl && d.length === 11 && d[0] === '1') d = d.slice(1);
  else if (intl) return d.length >= 8 && d.length <= 15 ? { e164: `+${d}`, display: `+${d}${tail}` } : null;
  if (d.length !== 10) return null;
  return { e164: `+1${d}`, display: `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}${tail}` };
}

/** Tidy a phone number for display once the person leaves the field; leave it as typed if it isn't valid yet. */
export function tidyPhone(v: string) {
  return parsePhone(v)?.display ?? v;
}

const COMMON_DOMAINS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'me.com', 'live.com', 'msn.com', 'comcast.net', 'sbcglobal.net', 'protonmail.com'];

function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

/** "name@gmial.com" -> "name@gmail.com"; null when it looks fine. */
export function suggestEmail(v: string) {
  const m = String(v).trim().toLowerCase().match(/^([^\s@]+)@([^\s@]+)$/);
  if (!m) return null;
  const [, user, domain] = m;
  if (COMMON_DOMAINS.includes(domain)) return null;
  let best: string | null = null;
  let bestD = 3;
  for (const c of COMMON_DOMAINS) {
    const d = distance(domain, c);
    if (d < bestD) {
      best = c;
      bestD = d;
    }
  }
  return best && bestD <= 2 ? `${user}@${best}` : null;
}

export function validate(f: ContactFields): ContactErrors {
  const msgLen = f.msg.trim().length;
  const e: ContactErrors = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  if (!f.email.trim()) e.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email, like name@domain.com.';
  if (f.phone.trim() && !parsePhone(f.phone)) e.phone = 'That number doesn’t look right. Check the digits, or leave it blank.';
  if (!WORK_TYPES.some((w) => w.value === f.work)) e.work = 'Choose the kind of work you need.';
  if (msgLen === 0) e.msg = 'Tell me a little about what you need.';
  else if (msgLen < MIN_MESSAGE) e.msg = 'I’m going to need a little more detail than that.';
  return e;
}

/** Photo and video go to the production inbox; everything else to the main one. */
export function inboxFor(work: string) {
  return work === 'photo' || work === 'video' ? 'media' : 'main';
}
