import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CountUp from '@/components/CountUp';
import { CASES, getCase } from '@/content/cases';
import styles from './case.module.css';

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return { title: c.title.replace(/^Case study: /, ''), description: c.summary };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();

  return (
    <>
      <section className={styles.head}>
        <span className="label rise">
          Case study {c.n} · {c.company}
        </span>
        <h1 className="rise">{c.headline}</h1>
        <p className={`rise rise-2 ${styles.summary}`}>{c.summary}</p>
        <dl className={`rise rise-3 ${styles.meta}`}>
          {c.meta.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <figure className={styles.hero}>
        <div className={styles.shot}>
          <Image src={c.shot} alt={c.shotAlt} fill priority sizes="(max-width: 1440px) 100vw, 1312px" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
          <div className="plate">
            <span className={`plate-num ${styles.plateNum}`}>{c.metric}</span>
            <span className={styles.plateLabel}>{c.metricLabel}</span>
          </div>
        </div>
        <figcaption>{c.caption}</figcaption>
      </figure>

      <section className={`stats reveal ${styles.stats}`} aria-label="Results" style={{ '--n': c.stats.length } as React.CSSProperties}>
        {c.stats.map((s) => (
          <div key={s.label} className={`stat ${styles.stat}`}>
            <CountUp value={s.value} className={`stat-value ${styles.statValue}`} />
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {c.stories.map((story, si) => (
        <div key={si}>
          {story.chapter ? (
            <section className={`reveal ${styles.chapter}`}>
              <div>
                <span className="tag">Story {story.chapter.n}</span>
                <h2>{story.chapter.title}</h2>
              </div>
              <span className={styles.focus}>{story.chapter.focus}</span>
            </section>
          ) : null}
          {story.blocks.map((b, bi) => (
            <section key={bi} className={`${styles.blk} ${bi === 0 ? styles.first : ''}`}>
              <div className={styles.blkLabel}>
                <span className={styles.num}>{b.num}</span>
                <span className="label">{b.name}</span>
              </div>
              <div className={`reveal ${styles.blkBody}`}>
                <h2>{b.lead}</h2>
                {b.paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {b.bullets.length ? (
                  <ul className={styles.bullets}>
                    {b.bullets.map((t, i) => (
                      <li key={i}>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      ))}

      <Link href={c.next.href} className={styles.next}>
        <span className={styles.nextText}>
          <span className="label">{c.next.kicker}</span>
          <span className={styles.nextTitle}>{c.next.title}</span>
        </span>
        <span className={`arr ${styles.nextArr}`} aria-hidden="true">
          →
        </span>
      </Link>
    </>
  );
}
