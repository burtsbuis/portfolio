'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Overlay from './Overlay';
import styles from '@/app/resume/resume.module.css';

type Polaroid = { thumb: string; full: string; caption: string; where: string } | null;
type Pt = { x: number; y: number };

const FIST = 'M3 8.2 c0 -1.3 1.7 -1.3 1.9 0 v-1.1 c0 -1.4 1.9 -1.4 2 0 v-0.4 c0 -1.4 1.9 -1.4 2 0 v0.2 c0 -1.3 1.8 -1.3 1.9 0 v3.4 l1 -0.9 c1 -0.9 2.2 0.2 1.5 1.3 l-2.3 3.5 c-1 1.5 -2.1 2.5 -4.4 2.5 h-1 c-2.5 0 -4.5 -1.8 -4.5 -4.5 z';
const HAND = 'M4.5 9.4 V4.2 a1.15 1.15 0 0 1 2.3 0 V8.4 V2.7 a1.15 1.15 0 0 1 2.3 0 V8.2 V3.5 a1.15 1.15 0 0 1 2.3 0 V8.8 V5.4 a1.15 1.15 0 0 1 2.3 0 v6.5 c0 3.5 -2.1 6 -5.4 6 h-0.8 c-1.9 0 -3.1 -0.8 -4.1 -2.4 l-2.7 -4.1 a1.25 1.25 0 0 1 2.1 -1.4 z';

/**
 * The resume's journey line. Measures the content it wraps, draws a curvy path that
 * lassos each company ([data-j]) and section heading ([data-jx]) in the left column,
 * fills it as you scroll, and pins Polaroids along the way.
 * Scroll updates write straight to the SVG; React only re-renders when a Polaroid
 * appears or the hand changes shape.
 */
export default function Journey({ polaroids, children }: { polaroids: readonly Polaroid[]; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const base = useRef<SVGPathElement>(null);
  const fill = useRef<SVGPathElement>(null);
  const hand = useRef<SVGGElement>(null);
  const geo = useRef<{ L: number; tab: [number, number][]; pos: Pt[] }>({ L: 0, tab: [], pos: [] });
  const [path, setPath] = useState('');
  const [size, setSize] = useState({ w: 800, h: 3000 });
  const [pos, setPos] = useState<Pt[]>([]);
  const [shown, setShown] = useState(0);
  const [moving, setMoving] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const shownRef = useRef(0);
  const movingRef = useRef(false);

  const measure = useCallback(() => {
    const w = wrap.current;
    if (!w) return;
    const wr = w.getBoundingClientRect();
    const W = Math.round(wr.width);
    const H = Math.round(wr.height);
    const small = W < 720;
    const gx = small ? 14 : 24;
    const rel = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { left: r.left - wr.left, top: r.top - wr.top, width: r.width, height: r.height };
    };
    const pts: Pt[] = [{ x: gx, y: 0 }];
    const polY: number[] = [];
    const anchors = Array.from(w.querySelectorAll('[data-j], [data-jx]'))
      .map((a) => ({ r: rel(a), co: a.hasAttribute('data-j') }))
      .filter((o) => o.co || o.r.left < W * 0.4)
      .sort((a, b) => a.r.top - b.r.top);
    let lastY = 0;
    let flip = 0;
    const travel = (toY: number) => {
      let y = lastY + 220;
      while (y < toY - 150) {
        flip++;
        pts.push({ x: flip % 2 ? gx - (small ? 5 : 9) : gx + (small ? 7 : 13), y });
        y += 220;
      }
    };
    anchors.forEach((o) => {
      const r = o.r;
      const cy = r.top + r.height / 2;
      const cx = r.left + r.width / 2;
      const padX = o.co ? (small ? 12 : 18) : small ? 9 : 12;
      const padY = o.co ? (small ? 6 : 9) : small ? 5 : 7;
      const rx = Math.min(r.width / 2 + padX, W - cx + 10);
      const ry = r.height / 2 + padY;
      const gap = o.co ? 90 : 60;
      travel(cy - gap);
      flip++;
      pts.push({ x: flip % 2 ? gx - (small ? 4 : 8) : gx + (small ? 6 : 12), y: cy - gap });
      pts.push({ x: gx, y: cy - (o.co ? 30 : 22) });
      for (let k = 0; k <= 16; k++) {
        const ang = Math.PI + k * ((2.12 * Math.PI) / 16);
        pts.push({ x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang) });
      }
      pts.push({ x: gx, y: cy + ry + (o.co ? 34 : 26) });
      lastY = cy + ry + (o.co ? 34 : 26);
      if (o.co) polY.push(r.top + r.height + 64);
    });
    w.querySelectorAll('[data-p2]').forEach((u, i) => {
      const r = rel(u);
      polY.splice(i * 2 + 1, 0, r.top + r.height / 2);
    });
    w.querySelectorAll('[data-p3]').forEach((u) => {
      const r = rel(u);
      polY.push(r.top + r.height / 2);
    });
    const end = w.querySelector('[data-jend]');
    if (end) {
      const e = rel(end);
      const ex = e.left + e.width / 2;
      const ey = e.top + e.height / 2;
      const rx = e.width / 2 + (small ? 18 : 28);
      const ry = e.height / 2 + (small ? 16 : 22);
      travel(ey - ry - 90);
      pts.push({ x: gx, y: ey - ry - 90 });
      for (let k = 0; k <= 16; k++) {
        const ang = Math.PI * 1.1 + k * ((2.15 * Math.PI) / 16);
        pts.push({ x: ex + rx * Math.cos(ang), y: ey + ry * Math.sin(ang) });
      }
    }
    const f = (n: number) => n.toFixed(1);
    let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      d += ` C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)}, ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)}, ${f(p2.x)} ${f(p2.y)}`;
    }
    (geo.current as { polY?: number[] }).polY = polY;
    setSize({ w: W, h: H });
    setPath(d);
  }, []);

  const update = useCallback(() => {
    const w = wrap.current;
    const p = base.current;
    const g = geo.current;
    if (!w || !p || !g.L) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    const target = reduce ? Infinity : (window.innerHeight || 800) * 0.6 - w.getBoundingClientRect().top;
    let s = g.L;
    if (target <= 0) s = 0;
    else {
      for (const row of g.tab) {
        if (row[1] >= target) {
          s = row[0];
          break;
        }
      }
    }
    const pt = p.getPointAtLength(s);
    fill.current?.setAttribute('stroke-dashoffset', String(1 - s / g.L));
    hand.current?.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    const n = reduce ? 99 : g.pos.filter((q) => pt.y >= q.y - 4).length;
    const mv = s > 0 && s < g.L - 1;
    if (n !== shownRef.current) {
      shownRef.current = n;
      setShown(n);
    }
    if (mv !== movingRef.current) {
      movingRef.current = mv;
      setMoving(mv);
    }
  }, []);

  // After the path renders, build a lookup of path length -> furthest y, and place the Polaroids.
  useEffect(() => {
    const p = base.current;
    if (!path || !p) return;
    const L = p.getTotalLength();
    const tab: [number, number][] = [];
    let maxY = -1;
    for (let s = 0; s <= L; s += 6) {
      maxY = Math.max(maxY, p.getPointAtLength(s).y);
      tab.push([s, maxY]);
    }
    const polY = (geo.current as { polY?: number[] }).polY || [];
    const at = polY.map((y) => {
      let s2 = L;
      for (const row of tab) {
        if (row[1] >= y) {
          s2 = row[0];
          break;
        }
      }
      const q = p.getPointAtLength(s2);
      return { x: q.x, y: q.y };
    });
    geo.current = Object.assign(geo.current, { L, tab, pos: at });
    setPos(at);
    update();
  }, [path, update]);

  useEffect(() => {
    let raf = 0;
    let idle: ReturnType<typeof setTimeout>;
    let resizeT: ReturnType<typeof setTimeout>;
    let alive = true;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          update();
        });
      setScrolling(true);
      clearTimeout(idle);
      idle = setTimeout(() => setScrolling(false), 180);
    };
    const onResize = () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(measure, 150);
    };
    document.fonts.ready.then(() => alive && requestAnimationFrame(measure));
    let last = '';
    const ro = new ResizeObserver(([e]) => {
      const k = `${Math.round(e.contentRect.width)}x${Math.round(e.contentRect.height)}`;
      if (last && k !== last) onResize();
      last = k;
    });
    if (wrap.current) ro.observe(wrap.current);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      clearTimeout(resizeT);
    };
  }, [measure, update]);

  const grabbing = scrolling && moving;
  const photos = polaroids.map((ph, i) => (ph ? { ph, i } : null)).filter(Boolean) as { ph: NonNullable<Polaroid>; i: number }[];
  const current = open != null ? polaroids[open] : null;

  return (
    <div ref={wrap} className={styles.journeyWrap}>
      <svg
        className={path ? `${styles.line} ${styles.lineOn}` : styles.line}
        aria-hidden="true"
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
      >
        <path ref={base} d={path || 'M0 0'} fill="none" stroke="var(--rule)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path
          ref={fill}
          d={path || 'M0 0'}
          pathLength={1}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 1"
          strokeDashoffset="1"
        />
        <g ref={hand} transform="translate(-40 -40)" className={styles.hand}>
          {grabbing ? (
            <path transform="translate(8 -9) scale(-1 1)" d={FIST} fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
          ) : (
            <path transform="translate(-9 -10)" d={HAND} fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
          )}
        </g>
      </svg>

      {photos.map(({ ph, i }) => {
        const q = pos[i];
        const on = shown > i && !!q;
        return (
          <button
            key={i}
            type="button"
            className={on ? `${styles.pol} ${styles.polOn}` : styles.pol}
            style={{ left: q ? q.x : -200, top: q ? q.y : -200 }}
            aria-label={`Open photo: ${ph.caption}`}
            tabIndex={on ? 0 : -1}
            onClick={() => setOpen(i)}
          >
            <span className={styles.polPop}>
              <span className={styles.polCard} style={{ transform: `rotate(${i % 2 ? 7 : -6}deg)` }}>
                {/* 24px thumbnails, already tiny. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.polImg} src={ph.thumb} alt="" loading="lazy" width={24} height={24} />
              </span>
            </span>
          </button>
        );
      })}

      {children}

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
    </div>
  );
}
