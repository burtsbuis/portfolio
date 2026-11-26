import type { Metadata } from 'next';
import Link from 'next/link';
import GalleryGrid from '@/components/GalleryGrid';
import styles from './gallery.module.css';

export const metadata: Metadata = {
  title: 'Behind the lens',
  description: 'Weddings, sport, travel, portraits, and brand films, all shot and edited by Kelvin Bui.',
};

export default function GalleryPage() {
  return (
    <>
      <section className={styles.head}>
        <Link href="/" className={styles.back}>
          ← Home
        </Link>
        <h1 className="rise">
          Behind the lens<span className="dot">.</span>
        </h1>
        <div className={styles.intro}>
          <p>Weddings, sport, travel, portraits, and brand films, all shot and edited by me. Click any film to watch it.</p>
          <Link href="/contact?work=photo" className="btn btn-p">
            Photo &amp; film inquiries <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <GalleryGrid />
    </>
  );
}
