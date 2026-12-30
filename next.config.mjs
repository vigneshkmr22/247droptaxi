/** @type {import('next').NextConfig} */
const nextConfig = {
  // PGlite (the local-only database) is loaded at runtime, never bundled
  serverExternalPackages: ['@electric-sql/pglite'],
  images: {
    // Serve each photo at the size its slot needs (AVIF/WebP) instead of the full-size original.
    // Quality is set per image: 85 for hero/logo, 75 for thumbnails/cards.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400, // 31 days: optimized variants are content-addressed by URL+width+quality
    // Trimmed to the slots this site actually has (hero, city hero/card, vehicle, thumbnails)
    // so Vercel generates few transformations per photo.
    deviceSizes: [640, 828, 1080, 1920], // fewer widths = fewer cold optimizer transforms; browser picks next size up, clarity unchanged
    imageSizes: [64, 96, 128, 176, 256, 384],
    // Admin-uploaded photos live on Vercel Blob; bundled photos are local /media files.
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  // Old service-page URLs from the previous site version still get Google impressions
  // (Search Console, Dec 2026) but 404 today. Permanent redirects send that traffic and
  // ranking signal to the closest current page instead of a dead end.
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      to('/cab-booking', '/one-way-taxi-tamil-nadu'),
      to('/cab-booking-tamil-nadu', '/one-way-taxi-tamil-nadu'),
      to('/one-way-cab-booking', '/one-way-taxi-tamil-nadu'),
      to('/taxi-booking-tamil-nadu', '/one-way-taxi-tamil-nadu'),
      to('/taxi-service-tamil-nadu', '/one-way-taxi-tamil-nadu'),
      to('/drop-taxi-tamil-nadu', '/one-way-taxi-tamil-nadu'),
      to('/outstation-taxi-tamil-nadu', '/services/drop-taxi'),
      to('/airport-taxi-tamil-nadu', '/services/drop-taxi'),
      to('/round-trip-taxi-tamil-nadu', '/services/round-trip-taxi'),
      to('/drop-taxi-chennai', '/city/chennai'),
      to('/taxi-fare-tamil-nadu', '/tariff-chart'),
    ];
  },
  async headers() {
    return [
      {
        // City photo file names are content hashes / random upload names, so a changed photo
        // always gets a new URL and this can cache forever.
        source: '/media/cities/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        // Vehicle photos, hero images and logos keep stable names, so cache for 30 days only:
        // replacing one under the same name can take up to 30 days to reach repeat visitors
        // (rename the file if a replacement must show immediately).
        source: '/media/vehicles/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
      {
        source: '/hero/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
      {
        source: '/:file(logo-full.png|logo-emblem.png|logo.png)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
    ];
  },
  poweredByHeader: false,
};
export default nextConfig;
