'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/content/site';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  // Sticky bars below the header (gallery filters, section CTAs) sit flush against it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (!el.classList.contains('menu-open')) document.documentElement.style.setProperty('--header-h', `${el.getBoundingClientRect().height}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href: string) =>
    (href === '/resume' && pathname === '/resume') ||
    (href === '/contact' && pathname === '/contact') ||
    (href === '/#work' && pathname.startsWith('/work')) ||
    (href === '/#side-quests' && pathname === '/gallery');

  return (
    <header ref={ref} className={open ? 'site-header menu-open' : 'site-header'}>
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        Kelvin Bui<span className="dot">*</span>
      </Link>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
          <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
      <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Primary">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href) ? 'page' : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
