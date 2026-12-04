'use client';

import { useState } from 'react';
import Link from 'next/link';
import { takeProof, warmProof } from '@/lib/proof';
import Overlay from './Overlay';
import styles from './ResumeDownload.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

function remembered() {
  try {
    return localStorage.getItem('resume-email') || '';
  } catch {
    return '';
  }
}

/** "Download PDF" button that asks for an email first, then starts the download. */
export default function ResumeDownload({ jend, variant = 'button', label = 'Download PDF' }: { jend?: boolean; variant?: 'button' | 'link'; label?: string }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState(''); // honeypot
  const [err, setErr] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [url, setUrl] = useState('');

  const start = () => {
    setEmail((e) => e || remembered());
    setErr('');
    setStatus('idle');
    setOpen(true);
    warmProof();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = email.trim();
    if (!EMAIL_RE.test(v)) {
      setErr(v ? 'Enter a valid email, like name@domain.com.' : 'Please enter your email.');
      return;
    }
    setStatus('sending');
    try {
      const proof = await takeProof();
      const r = await fetch('/api/resume', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: v, company, proof }) });
      const data = await r.json();
      if (!r.ok || !data.url) throw new Error(data.error || 'failed');
      try {
        localStorage.setItem('resume-email', v);
      } catch {}
      setUrl(data.url);
      setStatus('done');
      window.location.assign(data.url);
    } catch (e2) {
      setStatus('idle');
      setErr(e2 instanceof Error && e2.message !== 'failed' ? e2.message : 'Something went wrong. Please try again in a moment.');
    }
  }

  return (
    <>
      <button
        type="button"
        className={variant === 'link' ? styles.trigger : 'btn btn-p'}
        data-jend={jend ? '1' : undefined}
        style={jend ? { marginTop: 24 } : undefined}
        onClick={start}
      >
        {label} <span aria-hidden="true">↓</span>
      </button>
      {open ? (
        <Overlay label="Download resume" closeLabel="Close" onClose={() => setOpen(false)}>
          <div className={styles.card}>
            {status === 'done' ? (
              <div role="status" className={styles.body}>
                <span className="label">Resume</span>
                <h2>
                  Your download is starting<span className="dot">.</span>
                </h2>
                <p>Thanks for your interest. If it doesn’t start, use the button below. The link works for 10 minutes.</p>
                <a href={url} className="btn btn-p">
                  Download again <span aria-hidden="true">↓</span>
                </a>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className={styles.body}>
                <span className="label">Resume</span>
                <h2>
                  Where should I follow up<span className="dot">?</span>
                </h2>
                <p>Drop your email and the PDF downloads right away.</p>
                <label htmlFor="resume-email" className={styles.lbl}>
                  Email<span className="dot"> *</span>
                </label>
                <input
                  id="resume-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErr('');
                  }}
                  aria-invalid={err ? true : undefined}
                  aria-describedby="resume-email-err"
                  className={err ? `${styles.input} ${styles.invalid}` : styles.input}
                />
                <p id="resume-email-err" aria-live="polite" className={styles.err}>
                  {err}
                </p>
                <div className={styles.hp} aria-hidden="true">
                  <label htmlFor="resume-company">Company</label>
                  <input id="resume-company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-p" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Getting it ready…' : 'Download PDF'} <span aria-hidden="true">↓</span>
                </button>
                <p className={styles.fine}>
                  Used only to follow up, never shared. <Link href="/privacy">Privacy</Link>
                </p>
              </form>
            )}
          </div>
        </Overlay>
      ) : null}
    </>
  );
}
