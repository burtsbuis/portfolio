import type { MetadataRoute } from 'next';
import { ALBUMS } from '@/content/albums';
import { SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/about', '/gallery', '/contact', '/privacy', ...ALBUMS.map((a) => `/gallery/${a.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
