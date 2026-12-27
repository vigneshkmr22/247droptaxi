import type { Metadata } from 'next';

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

/** JSON-LD structured data; "<" is escaped so the data cannot close the script tag. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\u003c') }} />
      ))}
    </>
  );
}
