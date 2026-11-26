import Image from 'next/image';
import Link from 'next/link';
import CountUp from '@/components/CountUp';
import MediaGrid from '@/components/MediaGrid';
import { CASE_CARDS, LOGOS, QUESTS, STATS } from '@/content/home';
import { SITE } from '@/content/site';
import styles from './home.module.css';

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kelvin Bui',
  url: SITE.url,
  jobTitle: 'Web and Growth Marketing Leader',
  address: { '@type': 'PostalAddress', addressLocality: 'San Jose', addressRegion: 'CA', addressCountry: 'US' },
  knowsAbout: ['Web strategy', 'SEO', 'AEO', 'Conversion rate optimization', 'Marketing operations', 'Photography', 'Videography'],
  sameAs: [SITE.linkedin, SITE.github, SITE.instagram],
};

const TAPE = Array(8).fill('UNDER CONSTRUCTION ●').join('  ') + '  ';

export default function Home() {
  const logos = [...LOGOS, ...LOGOS];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <section className={styles.hero}>
        <h1 className="rise">
          Kelvin
          <br />
          Bui<span className="dot">.</span>
        </h1>
        <p className="rise rise-2">
          I turn websites into growth engines. Then I build the operations that keep them running<span className="dot">.</span>
        </p>
      </section>

      <section aria-label="Where I’ve worked" className={styles.logos}>
        <span className="label">Where I’ve worked</span>
        <div className={styles.marquee}>
          <ul className={styles.track}>
            {[...logos, ...logos].map((l, i) => (
              <li key={i} className={styles.logo} aria-hidden={i >= LOGOS.length ? true : undefined}>
                {/* SVG logos: next/image adds nothing for vector files. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={i < LOGOS.length ? l.name : ''} width={l.w} height={l.h} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={styles.statsHead}>
        <span className="label">Notable achievements</span>
      </div>
      <section className={`stats reveal ${styles.stats}`} aria-label="Notable achievements">
        {STATS.map((s) => (
          <div key={s.label} className={`stat ${styles.stat}`}>
            <CountUp value={s.value} className={`stat-value ${styles.statValue}`} />
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statSrc}>{s.src}</span>
          </div>
        ))}
      </section>

      <section className={styles.work}>
        <div className={styles.csHead}>
          <h2 id="work" className={styles.h2}>
            Case studies<span className="dot">.</span>
          </h2>
          <div className={styles.stickyCta}>
            <Link href="/resume" className="btn btn-p">
              View resume <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className={styles.cases}>
          {CASE_CARDS.map((c) => (
            <Link key={c.href} href={c.href} className={`reveal ${styles.case}`}>
              <div className={styles.caseShot}>
                <Image src={c.shot} alt={c.shotAlt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                <span className={styles.company}>{c.company}</span>
                <div className="plate">
                  <span className={`plate-num ${styles.caseMetric}`}>{c.metric}</span>
                  <span className={styles.caseMetricLabel}>{c.metricLabel}</span>
                </div>
              </div>
              <div className={styles.caseText}>
                <span className={styles.caseN}>{c.n}</span>
                <h3>
                  {c.headline}
                  <span className="dot">.</span>
                </h3>
                <dl className={styles.dl3}>
                  <div>
                    <dt>Company</dt>
                    <dd>{c.company}</dd>
                  </div>
                  <div>
                    <dt>Industry</dt>
                    <dd>{c.industry}</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{c.role}</dd>
                  </div>
                </dl>
                <span className={styles.read}>
                  Read case study <span className="arr" aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.quests}>
        <div className={styles.questsHead}>
          <h2 id="side-quests" className={styles.h2}>
            Side quests<span className="dot">.</span>
          </h2>
          <p>What I do when I’m not growing pipelines.</p>
        </div>
        <div className={styles.questList}>
          {QUESTS.map((q) => (
            <article key={q.n} className={`reveal ${styles.qRow}`}>
              <div className={styles.qText}>
                <div className={styles.qTags}>
                  <span className={styles.qN}>{q.n}</span>
                  <span className="tag">{q.tag}</span>
                </div>
                <h3 className={styles.qTitle}>
                  {q.title}
                  <span className="dot">.</span>
                </h3>
                <p className={styles.qDesc}>{q.desc}</p>
                <span className={styles.qMeta}>{q.meta}</span>
                {q.ctas.length ? (
                  <div className={styles.stickyCta}>
                    {q.ctaLead ? <span className={styles.ctaLead}>{q.ctaLead}</span> : null}
                    <div className={q.equal ? `${styles.ctaRow} ${styles.ctaEqual}` : styles.ctaRow}>
                      {q.ctas.map((c) => {
                        const inner = (
                          <>
                            <span className={styles.lblLong}>{c.text}</span>
                            <span className={styles.lblShort}>{c.short}</span> <span className="arr" aria-hidden="true">→</span>
                          </>
                        );
                        const cls = `btn ${c.primary ? 'btn-p' : 'btn-s'}`;
                        return c.external ? (
                          <a key={c.href} href={c.href} className={cls} target="_blank" rel="noopener">
                            {inner}
                          </a>
                        ) : (
                          <Link key={c.href} href={c.href} className={cls}>
                            {inner}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
              <div className={styles.qMedia}>
                {q.wip ? (
                  <div role="img" aria-label="PerfectShot is under construction" className={styles.wip}>
                    <div className={styles.wipVer}>v0.9</div>
                    <div className={`${styles.tape} ${styles.tapeA}`}>
                      <div className={styles.tapeTrack}>
                        {TAPE}
                        {TAPE}
                      </div>
                    </div>
                    <div className={`${styles.tape} ${styles.tapeB}`}>
                      <div className={`${styles.tapeTrack} ${styles.rev}`}>
                        {TAPE}
                        {TAPE}
                      </div>
                    </div>
                    <span className={styles.wipStatus}>Status: still framing the shot</span>
                  </div>
                ) : null}
                {q.groups.map((g, gi) => (
                  <div key={gi} className={styles.group}>
                    {g.label ? <span className="label">{g.label}</span> : null}
                    <MediaGrid items={g.items} ratio={g.ratio} />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
