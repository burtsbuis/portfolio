import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The resume PDF lives outside /public so it can only be fetched through the gated route.
  outputFileTracingIncludes: {
    '/api/resume': ['./private/**/*'],
  },
};

export default nextConfig;
