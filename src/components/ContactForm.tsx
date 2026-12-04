'use client';

import { CASE_CARDS } from '@/content/home';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { formatPhone, validate, WORK_TYPES, MIN_MESSAGE, type ContactFields } from '@/lib/contact';
import { takeProof, warmProof } from '@/lib/proof';
import styles from '@/app/contact/contact.module.css';

const EMPTY: ContactFields = { name: '', email: '', phone: '', work: '', msg: '' };
type Key = keyof ContactFields;

export default function ContactForm() {
  const params = useSearchParams();
  const preset = params.get('work') || '';
  // From a Featured work pop-up: start the message with which story they want.
  const story = CASE_CARDS.find((c) => c.slug === params.get('story'));
  const [f, setF] = useState<ContactFields>({
    ...EMPTY,
    work: WORK_TYPES.some((w) => w.value === preset) ? preset : '',
    msg: story ? `Hi Kelvin, I’d love the full story on your ${story.company} work.` : '',
  });
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [company, setCompany] = useState(''); // honeypot
  const [errMsg, setErrMsg] = useState('');

  const err = validate(f);
  const msgLen = f.msg.trim().length;
  const show = (k: Key) => ((k === 'msg' && msgLen > 0 && msgLen < MIN_MESSAGE) || tried || touched[k] ? err[k] || '' : '');
  const errCount = Object.values(err).filter(Boolean).length;
  const set = (k: Key, v: string) => setF((p) => ({ ...p, [k]: v }));
  const touch = (k: Key) => () => setTouched((p) => ({ ...p, [k]: true }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (errCount) {
      setTried(true);
      return;
    }
    setStatus('sending');
    setErrMsg('');
    try {
      const proof = await takeProof();
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, company, proof }),
      });
      if (res.ok) return setStatus('sent');
      const data = await res.json().catch(() => ({}));
      setErrMsg(typeof data.error === 'string' && res.status !== 502 && res.status !== 503 ? data.error : '');
      setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className={styles.sent}>
        <span className={styles.lbl}>Message sent</span>
        <span className={styles.thanks}>Thanks, {f.name.trim().split(' ')[0] || 'friend'}.</span>
        <span className={styles.sentNote}>Your note is on its way. I’ll reply to {f.email} soon.</span>
        <button
          type="button"
          className={styles.again}
          onClick={() => {
            setF(EMPTY);
            setTouched({});
            setTried(false);
            setStatus('idle');
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  const field = (k: Key, label: string, required: boolean, control: React.ReactNode, extra?: React.ReactNode) => (
    <div className={styles.field}>
      <label htmlFor={k} className={styles.lbl}>
        {label}
        {required ? (
          <span aria-hidden="true" className="dot">
            {' '}
            *
          </span>
        ) : (
          <span className={styles.optional}> (optional)</span>
        )}
      </label>
      {control}
      {extra}
      <p id={`${k}-err`} aria-live="polite" className={styles.err}>
        {show(k)}
      </p>
    </div>
  );

  const common = (k: Key) => ({
    id: k,
    name: k,
    value: f[k],
    onBlur: touch(k),
    'aria-invalid': show(k) ? true : undefined,
    'aria-describedby': `${k}-err`,
    className: show(k) ? `${styles.input} ${styles.invalid}` : styles.input,
  });

  return (
    <form noValidate onSubmit={submit} onFocus={warmProof} aria-label="Contact form" className={styles.form}>
      <p aria-live="assertive" className={styles.summary}>
        {tried && errCount ? (errCount === 1 ? '1 field needs attention.' : `${errCount} fields need attention.`) : ''}
        {status === 'error' ? errMsg || 'Something went wrong sending that. Please try again in a moment.' : ''}
      </p>
      <div className={styles.pair}>
        {field('name', 'Name', true, <input {...common('name')} type="text" autoComplete="name" required aria-required onChange={(e) => set('name', e.target.value)} />)}
        {field(
          'email',
          'Email',
          true,
          <input {...common('email')} type="email" autoComplete="email" required aria-required placeholder="name@domain.com" onChange={(e) => set('email', e.target.value)} />
        )}
      </div>
      <div className={styles.pair}>
        {field(
          'phone',
          'Phone',
          false,
          <input
            {...common('phone')}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={16}
            placeholder="408-555-0123"
            onChange={(e) => set('phone', formatPhone(e.target.value))}
          />
        )}
        {field(
          'work',
          'Work needed',
          true,
          <div className={styles.selectWrap}>
            <select {...common('work')} required aria-required onChange={(e) => set('work', e.target.value)}>
              <option value="">Choose one</option>
              {WORK_TYPES.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
              <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
        )}
      </div>
      {field(
        'msg',
        'Tell me about it',
        true,
        <textarea
          {...common('msg')}
          rows={7}
          required
          aria-required
          placeholder="What you need, when you need it, and anything else that helps."
          onChange={(e) => set('msg', e.target.value)}
        />
      )}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <div className={styles.actions}>
        <span className={styles.note}>
          <span aria-hidden="true" className="dot">
            *
          </span>{' '}
          Required ·{' '}
          <Link href="/privacy" className={styles.noteLink}>
            Privacy
          </Link>
        </span>
        <button type="submit" className="btn btn-p" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <span className="arr" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
