'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CASE_CARDS } from '@/content/home';
import styles from '@/app/home.module.css';
import Overlay from './Overlay';

/**
 * Featured work cards. Each opens a short summary in a pop-up; the full story is
 * shared in conversation, so the CTA goes to the contact form with context filled in.
 */
export default function CaseCards() {
  const [open, setOpen] = useState<number | null>(null);
  const c = open === null ? null : CASE_CARDS[open];

  return (
    <>
      <div className={styles.cases}>
        {CASE_CARDS.map((card, i) => (
          <button key={card.slug} type="button" className={`reveal ${styles.case} ${styles.caseBtn}`} onClick={() => setOpen(i)} aria-haspopup="dialog">
            <div className={styles.caseShot}>
              <Image src={card.shot} alt={card.shotAlt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
              <span className={styles.company}>{card.company}</span>
              <div className="plate">
                <span className={`plate-num ${styles.caseMetric}`}>{card.metric}</span>
                <span className={styles.caseMetricLabel}>{card.metricLabel}</span>
              </div>
            </div>
            <div className={styles.caseText}>
              <span className={styles.caseN}>{card.n}</span>
              <h3>
                {card.headline}
                <span className="dot">.</span>
              </h3>
              <dl className={styles.dl3}>
                <div>
                  <dt>Company</dt>
                  <dd>{card.company}</dd>
                </div>
                <div>
                  <dt>Industry</dt>
                  <dd>{card.industry}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{card.role}</dd>
                </div>
              </dl>
              <span className={styles.read}>
                Learn more <span className="arr" aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        ))}
      </div>
      {c ? (
        <Overlay label={`${c.company}: ${c.headline}`} closeLabel="Close" onClose={() => setOpen(null)}>
          <div className={styles.story}>
            <span className="label">
              {c.company} · {c.role}
            </span>
            <h2>
              {c.headline}
              <span className="dot">.</span>
            </h2>
            <p>{c.summary}</p>
            <p className={styles.storyNote}>The details are better shared in conversation. Happy to walk you through what I did and what I learned.</p>
            <Link href={`/contact?work=web&story=${c.slug}`} className="btn btn-p">
              Get the full story <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </Overlay>
      ) : null}
    </>
  );
}
