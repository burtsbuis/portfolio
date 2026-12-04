import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PolaroidTable from '@/components/PolaroidTable';
import ResumeDownload from '@/components/ResumeDownload';
import { BIO, EDUCATION, EXPERIENCE, MISC, POLAROIDS, type Row } from '@/content/about';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description: 'Kelvin Bui is a web and growth marketer in San Jose, California, and a fitness coach and photographer off the clock.',
  alternates: { canonical: '/about' },
};

function List({ id, title, rows }: { id: string; title: string; rows: Row[] }) {
  return (
    <section className={styles.sec} aria-labelledby={id}>
      <h2 id={id} className={styles.secHead}>
        {title}
      </h2>
      <div>
        {rows.map((r) => (
          <div key={r.name} className={styles.row}>
            <span className={styles.name}>{r.name}</span>
            <span className={styles.role}>{r.role}</span>
            <span className={styles.years}>{r.years}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className={styles.intro}>
        <div className={styles.portrait}>
          <Image src="/media/about-portrait.jpg" alt="Kelvin Bui smiling in a brown hoodie and black vest in front of green leaves" fill priority sizes="(max-width: 720px) 240px, 320px" style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
        </div>
        <div className={styles.text}>
          <span className="label">About</span>
          <h1 className="rise">
            Hey, I’m Kelvin<span className="dot">.</span>
          </h1>
          {BIO.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className={styles.cta}>
            <Link href="/contact" className="btn btn-p">
              Get in touch <span className="arr" aria-hidden="true">→</span>
            </Link>
            <ResumeDownload variant="link" label="Resume (PDF)" />
          </div>
        </div>
      </section>

      <List id="experience" title="Experience" rows={EXPERIENCE} />
      <List id="misc" title="Miscellaneous" rows={MISC} />
      <List id="education" title="Education" rows={EDUCATION} />

      <section className={styles.along} aria-labelledby="along">
        <h2 id="along" className={styles.secHead}>
          Along the way
        </h2>
        <PolaroidTable items={POLAROIDS} />
      </section>

      <section className={styles.end}>
        <span className="label">What’s next</span>
        <h2>
          Have a project in mind<span className="dot">?</span>
        </h2>
        <div className={styles.cta}>
          <Link href="/contact" className="btn btn-p">
            Let’s talk <span className="arr" aria-hidden="true">→</span>
          </Link>
          <ResumeDownload variant="link" label="Download resume (PDF)" />
        </div>
      </section>
    </>
  );
}
