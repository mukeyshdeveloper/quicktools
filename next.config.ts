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
      // Removed tools (2026-12-29 cleanup): permanent redirects so indexed
      // URLs pass to the closest surviving tool instead of 404ing.
      { source: '/pregnancy-week-tracker', destination: '/pregnancy-due-date-calculator', permanent: true },
      { source: '/sleep-debt-calculator', destination: '/sleep-cycle-calculator', permanent: true },
      { source: '/jwt-encoder', destination: '/jwt-decoder', permanent: true },
      { source: '/invoice-number-generator', destination: '/invoice-generator', permanent: true },
      { source: '/base64-image-optimizer', destination: '/image-compressor', permanent: true },
      { source: '/regex-generator', destination: '/regex-tester', permanent: true },
      { source: '/hra-exemption-calculator', destination: '/salary-calculator', permanent: true },
      { source: '/epf-gratuity-calculator', destination: '/salary-calculator', permanent: true },
      { source: '/tax-regime-comparator', destination: '/salary-calculator', permanent: true },
      { source: '/small-savings-calculator', destination: '/compound-interest-calculator', permanent: true },
      { source: '/indian-numbering-converter', destination: '/unit-converter', permanent: true },
      { source: '/habit-tracker', destination: '/', permanent: true },
      { source: '/decision-maker', destination: '/', permanent: true },
      { source: '/lead-tracker', destination: '/', permanent: true },
      { source: '/trip-planner', destination: '/', permanent: true },
      { source: '/meeting-cost-calculator', destination: '/', permanent: true },
      { source: '/mockup-generator', destination: '/', permanent: true },
      { source: '/api-response-mock-generator', destination: '/', permanent: true },
      { source: '/license-generator', destination: '/', permanent: true },
      { source: '/gitignore-generator', destination: '/', permanent: true },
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
