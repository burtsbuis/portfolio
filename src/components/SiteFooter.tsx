import Link from 'next/link';
import { SITE } from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/contact" className="footer-cta">
        Say hello<span className="dot">*</span>
      </Link>
      <div className="foot-meta">
        <span>
          <span>Work</span>
          <a className="ink" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </span>
        <span>
          <span>Photo &amp; film</span>
          <a className="ink" href={`mailto:${SITE.mediaEmail}`}>{SITE.mediaEmail}</a>
        </span>
        <span className="foot-social">
          <a href={SITE.linkedin}>LinkedIn</a>
          <a href={SITE.github}>GitHub</a>
          <a href={SITE.instagram}>Instagram</a>
        </span>
        <span>* Designed, built, and shipped by me on GitHub, Supabase &amp; Vercel</span>
      </div>
    </footer>
  );
}
