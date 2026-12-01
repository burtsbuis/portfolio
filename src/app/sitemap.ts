import type { MetadataRoute } from 'next';
import { ALBUMS } from '@/content/albums';
import { CASES } from '@/content/cases';
import { SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/resume', '/gallery', '/contact', '/privacy', ...CASES.map((c) => `/work/${c.slug}`), ...ALBUMS.map((a) => `/gallery/${a.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
