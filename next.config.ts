import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The resume PDF lives outside /public so it can only be fetched through the gated route.
  outputFileTracingIncludes: {
    '/api/resume': ['./private/**/*'],
  },
  // Renamed album pages keep working at their old addresses.
  async redirects() {
    return [
      { source: '/gallery/next-level-class', destination: '/gallery/next-level-class-shoot', permanent: true },
      // The resume page became the About page.
      { source: '/resume', destination: '/about', permanent: true },
    ];
  },
};

export default nextConfig;
