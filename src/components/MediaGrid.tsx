'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import LoopVideo from './LoopVideo';
import FilmPopup, { type Film } from './FilmPopup';
import type { Media } from '@/content/home';
import styles from '@/app/home.module.css';

const PLAY = (
  <svg aria-hidden="true" width="8" height="10" viewBox="0 0 8 10">
    <path d="M0 0l8 5-8 5z" fill="currentColor" />
  </svg>
);

export default function MediaGrid({ items, ratio }: { items: Media[]; ratio: string }) {
  const [film, setFilm] = useState<Film | null>(null);

  return (
    <>
      <div className={styles.mgrid}>
        {items.map((m) => (
          <figure key={m.src} className={styles.tile} style={{ aspectRatio: ratio }}>
            {m.kind === 'photo' ? (
              <Image src={m.src} alt={m.alt} fill sizes="(max-width: 720px) 50vw, 22vw" style={{ objectFit: 'cover', objectPosition: m.pos || 'center' }} />
            ) : (
              <LoopVideo src={m.src} poster={m.poster} label={m.alt} />
            )}
            {m.kind === 'photo' && m.href ? <Link href={m.href} className={styles.filmOpen} aria-label={`${m.label}: view album`} /> : null}
            {m.kind === 'film' && m.title ? (
              <button
                type="button"
                className={styles.filmOpen}
                aria-label={`Watch ${m.title}`}
                onClick={() => setFilm({ src: m.src, poster: m.poster, title: m.title!, cat: m.label || '', ratio: m.ratio || '9 / 16', vimeo: m.vimeo })}
              />
            ) : null}
            {m.label ? (
              <figcaption className={styles.chip}>
                {m.kind === 'film' ? PLAY : null}
                {m.label}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
      {film ? <FilmPopup film={film} onClose={() => setFilm(null)} /> : null}
    </>
  );
}
