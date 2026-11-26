import type { Metadata } from 'next';
import Journey from '@/components/Journey';
import { RESUME } from '@/content/resume';
import { SITE } from '@/content/site';
import styles from './resume.module.css';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Web and Growth Marketing leader with 10+ years across Meta, Instawork, BILL, and J.P. Morgan Chase.',
};

const SUMMARY =
  'Web and Growth Marketing leader with 10+ years of experience driving web strategy, SEO and AEO, conversion optimization, and AI-enabled marketing operations across high-growth technology companies. Builds websites as products that are discoverable in traditional search and AI-generated answers alike, through structured, authoritative content, technical SEO foundations, and scalable AI content systems. Experienced in cross-functional leadership spanning content strategy, analytics, web development, experimentation, and growth-focused customer journeys.';

function DownloadPdf(props: React.HTMLAttributes<HTMLAnchorElement> & { 'data-jend'?: string }) {
  return (
    <a href={SITE.resumePdf} download="Kelvin_Bui_Resume.pdf" className="btn btn-p" {...props}>
      Download PDF <span aria-hidden="true">↓</span>
    </a>
  );
}

export default function ResumePage() {
  return (
    <>
      <section className={styles.head}>
        <div className={styles.headText}>
          <span className="label">Resume</span>
          <h1 className="rise">
            Kelvin Bui<span className="dot">.</span>
          </h1>
          <p className={styles.contact}>
            {SITE.city} · {SITE.email} · linkedin.com/in/kelvinbui
          </p>
        </div>
        <DownloadPdf />
      </section>

      <section className={styles.summary}>
        <p>{SUMMARY}</p>
      </section>

      <Journey polaroids={RESUME.polaroids}>
        <div className={styles.cols}>
          <section className={styles.journey}>
            <h2 className={styles.colHead}>Professional experience</h2>
            <div>
              {RESUME.experience.map((job) => (
                <article key={job.company} className={styles.job}>
                  <div className={styles.jobHead}>
                    <h3 data-j="1">{job.company}</h3>
                    <div className={styles.roles}>
                      {job.roles.map((r) => (
                        <div key={r.title} className={styles.roleRow}>
                          <span className={styles.roleTitle}>{r.title}</span>
                          <span className={styles.dates}>{r.dates}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <ul data-p2="1" className={styles.bullets}>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className={styles.other}>
              <h3 data-jx="1">Other relevant experience</h3>
              {RESUME.other.map((o) => (
                <div key={o.company} className={`${styles.roleRow} ${styles.otherRow}`} data-p3={o.company.startsWith('Sierra') ? '1' : undefined}>
                  <span className={styles.roleTitle}>{o.company}</span>
                  <span className={styles.dates}>{o.dates}</span>
                </div>
              ))}
            </div>
          </section>

          <aside className={styles.aside}>
            <section>
              <h2 data-jx="1" className={styles.colHead}>
                Notable achievements
              </h2>
              <ul className={styles.ach}>
                {RESUME.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 data-jx="1" className={styles.colHead}>
                Core competencies
              </h2>
              {RESUME.competencies.map((c) => (
                <div key={c.h} className={styles.asideItem}>
                  <span className={styles.asideH}>{c.h}</span>
                  <span className={styles.asideV}>{c.v}</span>
                </div>
              ))}
            </section>
            <section>
              <h2 data-jx="1" className={styles.colHead}>
                Education
              </h2>
              {RESUME.education.map((e) => (
                <div key={e.degree} className={styles.asideItem}>
                  <span className={styles.asideH}>{e.degree}</span>
                  <span className={styles.asideV}>{e.school}</span>
                  <span className={styles.dates}>{e.dates}</span>
                </div>
              ))}
            </section>
          </aside>
        </div>

        <section className={`${styles.journey} ${styles.end}`}>
          <span className="label">End of the line, for now</span>
          <h2>
            That’s the journey so far<span className="dot">.</span>
          </h2>
          <DownloadPdf data-jend="1" style={{ marginTop: 24 }} />
        </section>
      </Journey>
    </>
  );
}
