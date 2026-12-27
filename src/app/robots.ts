import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config';

// /book and /admin stay crawlable so crawlers can see their noindex metadata; only the API is blocked.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] }, sitemap: `${siteUrl}/sitemap.xml` };
}
