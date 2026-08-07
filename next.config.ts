import type { NextConfig } from 'next';

const config: NextConfig = {
  // Cache Components — opt-in caching with "use cache" directive (Next.js 16)
  cacheComponents: true,

  // React Compiler — automatic memoisation
  // reactCompiler: true,

  // // Turbopack filesystem cache (beta) — faster dev restarts
  // experimental: {
  //   turbopackFileSystemCacheForDev: true,
  // },

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Canonical host is the apex domain. Permanently redirect www so crawl
  // budget and link equity are not split across two hostnames.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.thequickutils.com' }],
        destination: 'https://thequickutils.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default config;
