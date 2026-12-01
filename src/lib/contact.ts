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

export function formatPhone(v: string) {
  let d = String(v).replace(/\D/g, '');
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
}

export function validate(f: ContactFields): ContactErrors {
  const msgLen = f.msg.trim().length;
  const e: ContactErrors = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  if (!f.email.trim()) e.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email, like name@domain.com.';
  if (f.phone && f.phone.replace(/\D/g, '').length !== 10) e.phone = 'Enter a 10-digit phone number, or leave it blank.';
  if (!WORK_TYPES.some((w) => w.value === f.work)) e.work = 'Choose the kind of work you need.';
  if (msgLen === 0) e.msg = 'Tell me a little about what you need.';
  else if (msgLen < MIN_MESSAGE) e.msg = 'I’m going to need a little more detail than that.';
  return e;
}

/** Photo and video go to the production inbox; everything else to the main one. */
export function inboxFor(work: string) {
  return work === 'photo' || work === 'video' ? 'media' : 'main';
}
