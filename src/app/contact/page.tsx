import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/content/site';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Web, photo, video, fitness, or coffee. Tell Kelvin what you need.',
};

export default function ContactPage() {
  return (
    <section className={styles.page}>
      <div className={styles.intro}>
        <span className="label">Contact</span>
        <h1 className="rise">
          Let’s make something<span className="dot">.</span>
        </h1>
        <p>Web, photo, video, fitness, or coffee. Tell me what you need and I’ll get back to you.</p>
        <div className={styles.direct}>
          <span>
            <span className={styles.k}>Work</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </span>
          <span>
            <span className={styles.k}>Photo &amp; film</span>
            <a href={`mailto:${SITE.mediaEmail}`}>{SITE.mediaEmail}</a>
          </span>
          <span>
            <span className={styles.k}>Based in</span>
            <span>{SITE.city}</span>
          </span>
        </div>
      </div>
      <div className={styles.formCol}>
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
