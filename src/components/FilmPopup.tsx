'use client';

import Overlay from './Overlay';
import LoopVideo from './LoopVideo';
import styles from './FilmPopup.module.css';

export type Film = { src: string; poster?: string; title: string; cat: string; ratio: string; vimeo?: string };

/** Plays the full film from Vimeo when there's an ID, otherwise the clip. */
export default function FilmPopup({ film, onClose }: { film: Film; onClose: () => void }) {
  const wide = film.ratio === '16 / 9';
  return (
    <Overlay label={film.title} closeLabel="Close film" onClose={onClose}>
      <figure className={wide ? `${styles.fig} ${styles.wide}` : styles.fig}>
        <div className={styles.frame} style={{ aspectRatio: film.ratio }}>
          {film.vimeo ? (
            <iframe
              src={`https://player.vimeo.com/video/${film.vimeo}?autoplay=1&dnt=1`}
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
          <span className={styles.meta}>{film.cat} · Film</span>
        </figcaption>
      </figure>
    </Overlay>
  );
}
