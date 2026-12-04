'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Polaroid } from '@/content/about';
import Overlay from './Overlay';
import styles from './PolaroidTable.module.css';

// Fixed "random" scatter so every visit looks the same.
const ROT = [-6, 4, -3, 7, -5, 3, -7, 5, -2, 6];
const JX = [-10, 14, -6, 8, -14, 10, -4, 12, -8, 6];
const JY = [12, -6, 18, 0, 10, -10, 4, 16, -4, 8];
const PILE_ROT = [-8, 5, -3, 9, -6, 2, -10, 7, -1, 4];

function layout(w: number) {
  const cols = w >= 900 ? 5 : w >= 560 ? 4 : 2;
  const cardW = Math.round(Math.min(210, (w / cols) * (cols === 2 ? 0.9 : 0.84)));
  const cardH = cardW + 70;
  return { cols, cardW, cardH, rowH: Math.round(cardH * (cols === 2 ? 0.94 : 0.86)), pileH: cardH + 80 };
}

/**
 * Polaroids piled in the middle of the page. Once the whole pile is on screen they
 * spread out like prints on a table; scroll back above it and they gather again.
 * Click one to see it large.
 */
export default function PolaroidTable({ items }: { items: Polaroid[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1120);
  const [spread, setSpread] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const check = useCallback(() => {
    const el = stage.current;
    if (!el) return;
    const width = el.clientWidth;
    setW((prev) => (Math.abs(prev - width) > 2 ? width : prev));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setSpread(true);
    const top = el.getBoundingClientRect().top;
    setSpread(top + layout(width).pileH <= window.innerHeight);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          check();
        });
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [check]);

  const n = items.length;
  const { cols, cardW, cardH, rowH, pileH } = layout(w);
  const rows = Math.ceil(n / cols);
  const spreadH = rows * rowH + Math.round(cardH * 0.2) + 24;
  const cellW = w / cols;
  const current = open === null ? null : items[open];

  return (
    <>
      <div ref={stage} className={styles.stage} style={{ height: spread ? spreadH : pileH }}>
        {items.map((p, i) => {
          const row = Math.floor(i / cols);
          const col = i - row * cols;
          const inRow = Math.min(cols, n - row * cols);
          const rawLeft = spread ? ((cols - inRow) * cellW) / 2 + (col + 0.5) * cellW - cardW / 2 + JX[i % 10] : w / 2 - cardW / 2 + JX[i % 10] * 0.6;
          const left = Math.min(Math.max(rawLeft, 6), w - cardW - 6); // keep tilted cards inside the page
          const top = spread ? row * rowH + 12 + JY[i % 10] : 30 + JY[i % 10] * 0.4;
          return (
            <div
              key={p.full}
              className={styles.pol}
              style={{
                width: cardW,
                left: Math.round(left),
                top: Math.round(top),
                transform: `rotate(${spread ? ROT[i % 10] : PILE_ROT[i % 10]}deg)`,
                transitionDelay: `${spread ? i * 45 : (n - 1 - i) * 30}ms`,
                // alternate which row sits on top, column by column
                zIndex: spread ? (col % 2 === 0 ? rows - row : row + 1) * 10 + col : n - i,
              }}
            >
              <button type="button" className={styles.card} onClick={() => setOpen(i)} aria-label={`Enlarge photo: ${p.caption}`}>
                <span className={styles.photo}>
                  <Image src={p.full} alt="" fill sizes="220px" style={{ objectFit: 'cover' }} />
                </span>
                <span className={styles.cap}>{p.caption}</span>
                <span className={styles.where}>{p.where}</span>
              </button>
            </div>
          );
        })}
      </div>
      {current ? (
        <Overlay label={current.caption} closeLabel="Close photo" photo onClose={() => setOpen(null)}>
          <figure className={styles.print}>
            <div className={styles.printPhoto}>
              <Image src={current.full} alt={current.caption} fill sizes="(max-width: 720px) 84vw, 560px" style={{ objectFit: 'cover' }} />
            </div>
            <figcaption>
              <span className={styles.printCaption}>{current.caption}</span>
              <span className={styles.printWhere}>{current.where}</span>
            </figcaption>
          </figure>
        </Overlay>
      ) : null}
    </>
  );
}
