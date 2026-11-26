import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className={styles.page}>
      <div className={styles.frame}>
        <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
        <span className={styles.focus} aria-hidden="true" />
        <span className={styles.big}>404</span>
        <span className={styles.exif}>f/4.04 · 1/404s · ISO 404</span>
        <span className={styles.rec}>
          <span aria-hidden="true" />
          REC
        </span>
      </div>
      <h1>Out of frame.</h1>
      <p>This page wandered out of the shot. Let’s get you back in focus.</p>
      <div className={styles.actions}>
        <Link href="/" className="btn btn-p">
          Back home
        </Link>
        <Link href="/work/meta" className="btn btn-s">
          See the work <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
