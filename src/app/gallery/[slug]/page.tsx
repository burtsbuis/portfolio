import type { Metadata } from 'next';
import { catList } from '@/lib/cats';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AlbumGrid from '@/components/AlbumGrid';
import { ALBUMS, getAlbum } from '@/content/albums';
import styles from './album.module.css';

export function generateStaticParams() {
  return ALBUMS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAlbum((await params).slug);
  if (!a) return {};
  const cover = a.photos[a.cover];
  return {
    title: a.title,
    description: a.intro || `${a.title}: ${a.photos.length} photos by Kelvin Bui.`,
    openGraph: { images: [{ url: cover.src, width: cover.w, height: cover.h }] },
  };
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAlbum((await params).slug);
  if (!a) notFound();
  const i = ALBUMS.indexOf(a);
  const next = ALBUMS.length > 1 ? ALBUMS[(i + 1) % ALBUMS.length] : null;

  return (
    <>
      <section className={styles.head}>
        <Link href="/gallery" className={styles.back}>
          ← Gallery
        </Link>
        <h1 className="rise">
          {a.title}
          <span className="dot">.</span>
        </h1>
        <div className={`rise rise-2 ${styles.meta}`}>
          <span>{catList(a)}</span>
          <span>{a.photos.length} photos</span>
        </div>
        {a.intro ? <p className={`rise rise-2 ${styles.intro}`}>{a.intro}</p> : null}
      </section>

      <AlbumGrid photos={a.photos} title={a.title} />

      <section className={styles.end}>
        <div>
          <span className="label">Like what you see?</span>
          <h2>
            Let’s plan your shoot<span className="dot">.</span>
          </h2>
        </div>
        <div className={styles.endActions}>
          <Link href="/contact?work=photo" className="btn btn-p">
            Photo &amp; film inquiries <span className="arr" aria-hidden="true">→</span>
          </Link>
          <Link href={next ? `/gallery/${next.slug}` : '/gallery'} className="btn btn-s">
            {next ? `Next: ${next.title}` : 'Back to the gallery'} <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
