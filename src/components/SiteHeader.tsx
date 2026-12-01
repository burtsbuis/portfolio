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
      document.documentElement.style.setProperty('--header-h', `${el.getBoundingClientRect().height}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    // The page behind the open menu shouldn't scroll.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const current = (href: string) =>
    (href === '/resume' && pathname === '/resume') ||
    (href === '/contact' && pathname === '/contact') ||
    (href === '/#work' && pathname.startsWith('/work')) ||
    (href === '/gallery' && pathname.startsWith('/gallery'));

  return (
    <>
      <header ref={ref} className="site-header">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          Kelvin Bui<span className="dot">*</span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => {
            // The menu drops from wherever the header's bottom edge is right now.
            if (!open && ref.current) document.documentElement.style.setProperty('--menu-top', `${ref.current.getBoundingClientRect().bottom}px`);
            setOpen(!open);
          }}
        >
          <span className="burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav className="site-nav" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <nav id="mobile-nav" className={open ? 'mobile-nav open' : 'mobile-nav'} aria-label="Primary">
        <div className="nav-panel">
          {NAV.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={current(n.href) ? 'page' : undefined}
              tabIndex={open ? undefined : -1}
              style={{ '--i': i } as React.CSSProperties}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
