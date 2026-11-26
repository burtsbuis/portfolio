'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Adds .in to .reveal elements as they scroll into view (fade-up).
 * Re-runs on every route change.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
