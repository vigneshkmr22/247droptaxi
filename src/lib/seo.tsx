import type { Metadata } from 'next';
import { SITE_NAME, siteUrl } from '@/lib/config';

/**
 * The business entity, defined in full on the home page. Other pages reference it
 * as a Service provider with its type and name included, so the node is never a
 * bare @id that search engines cannot resolve from that page alone.
 */
export const businessProvider = {
  '@type': 'TaxiService',
  '@id': `${siteUrl}/#business`,
  name: SITE_NAME,
  url: siteUrl,
} as const;

/** Default share image (existing hero photo) used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = '/hero/hero-1.webp';

/** Title, description, robots, canonical and social cards for a page (the root layout sets metadataBase). */
export function pageMeta(opts: { title: string; description: string; path: string; indexable?: boolean; image?: string }): Metadata {
  const image = opts.image ?? DEFAULT_OG_IMAGE;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    robots: opts.indexable === false ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      siteName: '247 Drop Taxi',
      type: 'website',
      locale: 'en_IN',
      images: [{ url: image, alt: '247 Drop Taxi - one way drop taxi and outstation cabs' }],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
  };
}

/**
 * Review/AggregateRating markup about our own business is self-serving and
 * ineligible for Google review rich results; nested under TaxiService it also
 * produced Search Console's "Invalid object type for field <parent_node>"
 * (10 invalid items: 9 reviews + 1 aggregate rating, removed 2026-12-27).
 * Strip those keys at render time so the error cannot recur if rating data is
 * ever wired into schema again. Visible testimonials are unaffected.
 */
function stripSelfServingReviews(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripSelfServingReviews);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => key !== 'review' && key !== 'aggregateRating')
        .map(([key, v]) => [key, stripSelfServingReviews(v)]),
    );
  }
  return value;
}

/** JSON-LD structured data; "<" is escaped so the data cannot close the script tag. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(stripSelfServingReviews(item)).replace(/</g, '\u003c') }} />
      ))}
    </>
  );
}
