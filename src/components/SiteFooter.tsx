import Link from 'next/link';
import { SITE } from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/contact" className="footer-cta">
        Say hello<span className="dot">*</span>
      </Link>
      <div className="foot-meta">
        <span>{SITE.city}</span>
        <span className="foot-social">
          <a href={SITE.linkedin}>LinkedIn</a>
          <a href={SITE.github}>GitHub</a>
          <a href={SITE.instagram}>Instagram</a>
          <Link href="/privacy">Privacy</Link>
        </span>
        <span>* Designed, built, and shipped by me on GitHub, Supabase &amp; Vercel</span>
      </div>
    </footer>
  );
}
