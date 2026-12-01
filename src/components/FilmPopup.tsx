'use client';

import { catList } from '@/lib/cats';
import Link from 'next/link';
import Overlay from './Overlay';
import LoopVideo from './LoopVideo';
import styles from './FilmPopup.module.css';

/**
 * Accepts a Vimeo ID ("1251415171"), an ID with the unlisted-video hash ("1251415171/edf1829662"
 * or "1251415171?h=edf1829662"), or a full vimeo.com / player.vimeo.com URL.
 */
function vimeoSrc(v: string) {
  const id = v.match(/(\d{6,})/)?.[1] || v;
  const h = v.match(/[?&]h=([0-9a-f]+)/i)?.[1] || v.match(/\d{6,}\/([0-9a-f]{6,})/i)?.[1];
  const q = new URLSearchParams({ autoplay: '1', dnt: '1', title: '0', byline: '0', portrait: '0' });
  if (h) q.set('h', h);
  return `https://player.vimeo.com/video/${id}?${q}`;
}

export type Film = { src: string; poster?: string; title: string; cat: string; alsoIn?: readonly string[]; ratio: string; vimeo?: string };

/** Plays the full film from Vimeo when there's an ID, otherwise the clip. */
export default function FilmPopup({ film, onClose }: { film: Film; onClose: () => void }) {
  const wide = film.ratio === '16 / 9';
  return (
    <Overlay label={film.title} closeLabel="Close film" onClose={onClose}>
      <figure className={wide ? `${styles.fig} ${styles.wide}` : styles.fig}>
        <div className={styles.frame} style={{ aspectRatio: film.ratio }}>
          {film.vimeo ? (
            <iframe
              src={vimeoSrc(film.vimeo)}
              title={film.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <LoopVideo src={film.src} poster={film.poster} />
          )}
        </div>
        <figcaption>
          <span className={styles.title}>{film.title}</span>
          <span className={styles.meta}>{catList(film)} · Film</span>
        </figcaption>
        <Link href="/contact?work=video" className={`btn btn-p ${styles.cta}`}>
          Want a film like this? Let’s talk <span className="arr" aria-hidden="true">→</span>
        </Link>
      </figure>
    </Overlay>
  );
}
