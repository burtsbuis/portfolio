'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import LoopVideo from './LoopVideo';
import FilmPopup, { type Film } from './FilmPopup';
import { GALLERY } from '@/content/gallery';
import { getAlbum } from '@/content/albums';
import styles from '@/app/gallery/gallery.module.css';

type Kind = 'all' | 'photo' | 'film';

const CHEVRON = (
  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 14 14">
    <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export default function GalleryGrid() {
  const [type, setType] = useState<Kind>('all');
  const [cat, setCat] = useState('All');
  const [film, setFilm] = useState<Film | null>(null);

  // Albums count as photos for the Type filter.
  const pool = GALLERY.filter((x) => type === 'all' || x.type === type || (type === 'photo' && x.type === 'album'));
  const cats = ['All', ...Array.from(new Set(pool.flatMap((x) => [x.cat, ...(x.alsoIn || [])])))];
  const shown = pool.filter((x) => cat === 'All' || x.cat === cat || x.alsoIn?.includes(cat));

  const chip = (label: string, on: boolean, pick: () => void) => (
    <button key={label} type="button" aria-pressed={on} className={styles.chip} onClick={pick}>
      {label}
    </button>
  );

  return (
    <>
      <section aria-label="Filters" className={styles.filters}>
        <div role="group" aria-label="Filter by type" className={styles.filterRow}>
          <span className={styles.filterLabel}>Type</span>
          {(
            [
              ['all', 'All'],
              ['photo', 'Photo'],
              ['film', 'Film'],
            ] as const
          ).map(([k, l]) =>
            chip(l, type === k, () => {
              setType(k);
              setCat('All');
            })
          )}
        </div>
        <div role="group" aria-label="Filter by category" className={styles.filterRow}>
          <span className={styles.filterLabel}>Category</span>
          {cats.map((c) => chip(c, cat === c, () => setCat(c)))}
          <span aria-live="polite" className={styles.count}>
            {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>
        {/* Mobile: the same two filters as compact dropdowns */}
        <div className={styles.dropdowns}>
          <label className={styles.dd}>
            <span className={styles.filterLabel}>Type</span>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as Kind);
                setCat('All');
              }}
            >
              <option value="all">All</option>
              <option value="photo">Photo</option>
              <option value="film">Film</option>
            </select>
            {CHEVRON}
          </label>
          <label className={styles.dd}>
            <span className={styles.filterLabel}>Category</span>
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              {cats.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {CHEVRON}
          </label>
          <span aria-live="polite" className={styles.count}>
            {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>
      </section>

      {shown.length ? (
        <section aria-label="Work" className={styles.cols}>
          {shown.map((x) => (
            <figure key={x.src} className={styles.item}>
              <div className={styles.frame} style={{ aspectRatio: x.ratio }}>
                {x.type === 'album' ? (
                  <Link href={`/gallery/${x.album}`} className={styles.albumLink} aria-label={`${x.title}: view album`}>
                    <Image src={x.src} alt="" fill sizes="(max-width: 720px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                    <span className={styles.albumChip}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <rect x="0.65" y="2.65" width="8.7" height="8.7" />
                        <path d="M2.5 0.65h8.85v8.85" />
                      </svg>
                      <span className={styles.chipLead}>Album · </span>{getAlbum(x.album!)?.photos.length ?? ''} photos
                    </span>
                  </Link>
                ) : x.type === 'photo' ? (
                  <Image src={x.src} alt={x.title} fill sizes="(max-width: 720px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                ) : (
                  <>
                    <LoopVideo src={x.src} poster={x.poster} />
                    <button
                      type="button"
                      aria-label={`Watch ${x.title}`}
                      className={styles.watch}
                      onClick={() => setFilm({ src: x.src, poster: x.poster, title: x.title, cat: x.cat, ratio: x.ratio, vimeo: x.vimeo })}
                    >
                      <span>
                        <svg aria-hidden="true" width="10" height="12" viewBox="0 0 8 10">
                          <path d="M0 0l8 5-8 5z" fill="currentColor" />
                        </svg>
                        Watch
                      </span>
                    </button>
                  </>
                )}
              </div>
              <figcaption>
                <span className={styles.title}>{x.title}</span>
                <span className={styles.meta}>
                  {[x.cat, ...(x.alsoIn || [])].join(', ')} · {x.type === 'film' ? 'Film' : x.type === 'album' ? 'Album' : 'Photo'}
                </span>
              </figcaption>
            </figure>
          ))}
        </section>
      ) : (
        <p className={styles.empty}>Nothing in this frame yet.</p>
      )}

      {film ? <FilmPopup film={film} onClose={() => setFilm(null)} /> : null}
    </>
  );
}
