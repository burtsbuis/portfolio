'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Overlay from './Overlay';
import type { AlbumPhoto } from '@/content/albums';
import styles from '@/app/gallery/[slug]/album.module.css';

const ARROW = (d: string) => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
    <path d={d} />
  </svg>
);

/** Album photos in a centered column; click any photo for a full-screen viewer. */
export default function AlbumGrid({ photos, title }: { photos: AlbumPhoto[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;
  const go = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + n) % n)), [n]);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const cur = open == null ? null : photos[open];

  // Portraits pair up two across; a portrait left on its own (before a wide shot or at the end) is centered.
  const alone = new Set<number>();
  let run: number[] = [];
  const flush = () => {
    if (run.length % 2) alone.add(run[run.length - 1]);
    run = [];
  };
  photos.forEach((ph, i) => (ph.w > ph.h ? flush() : run.push(i)));
  flush();

  return (
    <>
      <section aria-label={`${title} photos`} className={styles.grid}>
        {photos.map((ph, i) => (
          <button
            key={ph.src}
            type="button"
            className={`reveal ${styles.tile} ${ph.w > ph.h ? styles.wide : ''} ${alone.has(i) ? styles.alone : ''}`}
            style={{ aspectRatio: `${ph.w} / ${ph.h}` }}
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${n}: ${ph.alt}`}
          >
            <Image src={ph.src} alt={ph.alt} fill priority={i < 2} sizes={ph.w > ph.h ? '(max-width: 720px) 100vw, 1040px' : '(max-width: 720px) 100vw, 520px'} style={{ objectFit: 'cover' }} />
          </button>
        ))}
      </section>

      {cur && open != null ? (
        <Overlay label={`${title}: photo ${open + 1} of ${n}`} closeLabel="Close photo" photo onClose={() => setOpen(null)}>
          <figure
            className={styles.viewer}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current == null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <div className={styles.viewerPhoto} style={{ aspectRatio: `${cur.w} / ${cur.h}`, width: `min(92vw, calc((100vh - 150px) * ${cur.w / cur.h}))` }}>
              <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="92vw" style={{ objectFit: 'contain' }} />
            </div>
            <figcaption>
              <span className={styles.count} aria-live="polite">
                {open + 1} / {n}
              </span>
              <span className={styles.navBtns}>
                <button type="button" className={styles.nav} onClick={() => go(-1)} aria-label="Previous photo">
                  {ARROW('M12.5 4l-6 6 6 6')}
                </button>
                <button type="button" className={styles.nav} onClick={() => go(1)} aria-label="Next photo">
                  {ARROW('M7.5 4l6 6-6 6')}
                </button>
              </span>
            </figcaption>
          </figure>
          {/* Preload the neighbors so arrows feel instant */}
          <div hidden>
            {[photos[(open + 1) % n], photos[(open - 1 + n) % n]].map((ph) => (
              <Image key={ph.src} src={ph.src} alt="" width={ph.w} height={ph.h} sizes="92vw" loading="eager" />
            ))}
          </div>
        </Overlay>
      ) : null}
    </>
  );
}
