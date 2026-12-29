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
      { source: '/pregnancy-week-tracker', destination: '/pregnancy-due-date-calculator', statusCode: 301 },
      { source: '/sleep-debt-calculator', destination: '/sleep-cycle-calculator', statusCode: 301 },
      { source: '/jwt-encoder', destination: '/jwt-decoder', statusCode: 301 },
      { source: '/invoice-number-generator', destination: '/invoice-generator', statusCode: 301 },
      { source: '/base64-image-optimizer', destination: '/image-compressor', statusCode: 301 },
      { source: '/regex-generator', destination: '/regex-tester', statusCode: 301 },
      { source: '/hra-exemption-calculator', destination: '/salary-calculator', statusCode: 301 },
      { source: '/epf-gratuity-calculator', destination: '/salary-calculator', statusCode: 301 },
      { source: '/tax-regime-comparator', destination: '/salary-calculator', statusCode: 301 },
      { source: '/small-savings-calculator', destination: '/compound-interest-calculator', statusCode: 301 },
      { source: '/indian-numbering-converter', destination: '/unit-converter', statusCode: 301 },
      { source: '/habit-tracker', destination: '/', statusCode: 301 },
      { source: '/decision-maker', destination: '/', statusCode: 301 },
      { source: '/lead-tracker', destination: '/', statusCode: 301 },
      { source: '/trip-planner', destination: '/', statusCode: 301 },
      { source: '/meeting-cost-calculator', destination: '/', statusCode: 301 },
      { source: '/mockup-generator', destination: '/', statusCode: 301 },
      { source: '/api-response-mock-generator', destination: '/', statusCode: 301 },
      { source: '/license-generator', destination: '/', statusCode: 301 },
      { source: '/gitignore-generator', destination: '/', statusCode: 301 },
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
