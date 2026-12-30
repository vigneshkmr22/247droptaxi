import { HomeClient } from '@/components/HomeClient';
import { JsonLd, pageMeta } from '@/lib/seo';
import { activeCities, indexableRoutes, tariff } from '@/lib/catalog';
import { FOUNDED_YEAR, OPERATOR_NAME, SITE_NAME, businessMapUrl, businessPostal, fareConfig, siteUrl, supportEmail } from '@/lib/config';
import { googleEnabled } from '@/lib/google';
import { getSettings } from '@/lib/settings';
import { GOOGLE_RATING } from '@/lib/reviews';

// ISR: regenerated at most every 6 hours; catalogue reads are cached/fallback-backed.
export const revalidate = 21600;

export const metadata = pageMeta({
  title: 'Drop Taxi in Tamil Nadu | One Way Cab Fares & Booking - 247 Drop Taxi',
  description: 'Book a drop taxi in Tamil Nadu, Bangalore and Pondicherry. One way cab fares from ₹15/km, shown for every car type before you book. Rated 5.0 from 91 Google reviews. 24x7 booking.',
  path: '/',
});

export default async function HomePage() {
  const [cities, routes, t, settings] = await Promise.all([activeCities(), indexableRoutes(), tariff(), getSettings()]);
  // No AggregateRating/Review schema: ratings for our own business are ineligible for Google rich results.
  return (
    <>
      <JsonLd data={[{
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        '@id': `${siteUrl}/#business`,
        name: SITE_NAME,
        legalName: OPERATOR_NAME,
        description: 'One way drop taxi and outstation cab service across Tamil Nadu, Puducherry and Bangalore.',
        url: siteUrl,
        logo: `${siteUrl}/logo-full.png`,
        image: `${siteUrl}/logo-full.png`,
        telephone: settings.supportPhone,
        email: supportEmail,
        foundingDate: String(FOUNDED_YEAR),
        address: {
          '@type': 'PostalAddress',
          streetAddress: businessPostal.street,
          addressLocality: businessPostal.locality,
          addressRegion: businessPostal.region,
          postalCode: businessPostal.postalCode,
          addressCountry: 'IN',
        },
        hasMap: businessMapUrl,
        sameAs: [GOOGLE_RATING.profileUrl],
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        areaServed: ['Tamil Nadu', 'Bangalore', 'Puducherry'],
      }]} />
      <HomeClient cities={cities} routes={routes} tariff={t} packages={fareConfig.packages} placesConfigured={googleEnabled() && settings.placesEnabled} />
    </>
  );
}
