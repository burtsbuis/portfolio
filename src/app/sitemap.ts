import type { MetadataRoute } from 'next';
import { CASES } from '@/content/cases';
import { SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/resume', '/gallery', '/contact', ...CASES.map((c) => `/work/${c.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
