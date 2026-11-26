'use client';

import { useEffect, useRef } from 'react';

type Props = {
  src: string;
  poster?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Short muted loop. Loads nothing but the poster until it's near the viewport,
 * plays only while on screen, and stays paused when the visitor pauses motion.
 */
export default function LoopVideo({ src, poster, label, className, style }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        v.dataset.inview = e.isIntersecting ? '1' : '0';
        if (e.isIntersecting && !reduce && document.documentElement.dataset.motion !== 'off') {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      data-loop=""
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    />
  );
}
