import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RouteVehicles } from '@/components/RouteVehicles';
import { RouteDetails } from '@/components/RouteDetails';
import { buildRouteText } from '@/lib/route-content';
import { JsonLd, pageMeta } from '@/lib/seo';
import { routePage } from '@/lib/trips';
import { tariff, citiesOfRouteSlug, cityDetail } from '@/lib/catalog';
import { ApiError } from '@/lib/http';
import { siteUrl } from '@/lib/config';
import { formatDuration, inr, num } from '@/lib/format';
import type { RouteResponse } from '@/lib/types';
import { fallbackRouteRows } from '@/lib/fallback-data';

// Matches clean URLs such as /chennai-to-coimbatore-taxi; anything else is a 404
const ROUTE_SLUG = /^[a-z0-9-]+-to-[a-z0-9-]+-taxi$/;

export const revalidate = 21600; // Cache for 6 hours

// Prerender every stored route (from the bundled snapshot, so the build needs no database);
// estimated city-pair slugs not listed here are still rendered on demand and then ISR-cached.
export function generateStaticParams() {
  return fallbackRouteRows().map((r) => ({ slug: r.slug }));
}

async function load(slug: string): Promise<RouteResponse | null> {
  if (!ROUTE_SLUG.test(slug)) notFound();
  try {
    return await routePage(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = await load(slug);
  if (!r) return pageMeta({ title: 'Route not found | 247 Drop Taxi', description: 'Route not found.', path: '/', indexable: false });
  return pageMeta({
    title: `${r.from} to ${r.to} Drop Taxi - One Way Cab Fare${r.quotes.length ? ` from ${inr(Math.min(...r.quotes.map((q) => q.total)))}` : ""} & Booking | 247 Drop Taxi`,
    description: `Book a ${r.from} to ${r.to} one way drop taxi. No return trip - you pay one way only. ${r.distanceKm} km, about ${formatDuration(r.durationMinutes)}${r.quotes.length ? `, fare from ${inr(Math.min(...r.quotes.map((q) => q.total)))}` : ""}. Tolls and permits extra.`,
    path: `/${r.slug}`,
    indexable: r.indexable,
  });
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [r, t, pair] = await Promise.all([load(slug), tariff(), citiesOfRouteSlug(slug)]);
  if (!r) notFound();
  // Sibling routes from the same origin, for internal linking (only when both cities are real, active cities)
  const fromCity = pair ? await cityDetail(pair[0].slug) : null;
  const siblings = fromCity
    ? fromCity.routes.filter((x) => !x.estimated && x.slug !== r.slug).slice(0, 8)
    : [];
  const text = pair ? buildRouteText({
    from: r.from, to: r.to, fromSlug: pair[0].slug, toSlug: pair[1].slug, distanceKm: r.distanceKm, durationMinutes: r.durationMinutes,
    highway: r.highway, tollPlazas: r.tollPlazas, quotes: r.quotes, gst: t.gstEnabled,
    fromDetails: pair[0].details, toDetails: pair[1].details, toSpots: Array.isArray(pair[1].popular_spots) ? pair[1].popular_spots : [],
  }) : null;
  const prices = r.quotes.map((q) => q.total);
  const url = `${siteUrl}/${r.slug}`;
  return (
    <>
    <div className="book-bg" aria-hidden="true" />
    <div className="page-narrow book-page">
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${r.from} to ${r.to} one way drop taxi`,
          serviceType: 'One way taxi',
          url,
          provider: { '@type': 'TaxiService', '@id': `${siteUrl}/#business`, name: '247 Drop Taxi', url: siteUrl },
          areaServed: [r.from, r.to],
          ...(prices.length ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: Math.round(Math.min(...prices)), highPrice: Math.round(Math.max(...prices)), offerCount: prices.length } } : {}),
        },
        ...(text ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: text.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        }] : []),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: `${r.from} to ${r.to} taxi`, item: url },
          ],
        },
      ]} />
      <h1>{r.from} to {r.to} One Way Drop Taxi & Fare</h1>
      {r.summary && !/^placeholder/i.test(r.summary) && <p>{r.summary}</p>}
      <ul className="facts">
        <li><strong>Distance</strong>{r.distanceKm} km</li>
        <li><strong>Travel time</strong>{formatDuration(r.durationMinutes)}</li>
        {r.highway && <li><strong>Highway</strong>{r.highway}</li>}
      </ul>
      <h2>Choose your cab: {r.from} to {r.to}</h2>
      <RouteVehicles route={r} gst={t.gstEnabled} />
      {r.estimated && (
        <p className="note city-note">Fare is estimated from the approximate distance. The final fare is confirmed for your exact pickup and drop locations.</p>
      )}
      <p className="note">Total includes driver batta{t.gstEnabled ? ' and GST' : ''}. Toll and permit charges are extra, paid as per actuals.</p>
      {r.quotes.length > 0 && (
        <>
          <h2>{r.from} to {r.to} taxi fare breakup</h2>
          <p>
            One way fare = rate per km × billed distance (minimum {num(t.minKm)} km per trip) + driver batta
            {t.gstEnabled ? ' + GST' : ''}. Tolls and any state permit fee are extra, paid as per actuals during the trip.
          </p>
          <table>
            <thead>
              <tr><th>Vehicle</th><th>Rate per km</th><th>Driver batta</th><th>One way fare</th></tr>
            </thead>
            <tbody>
              {r.quotes.map((q) => (
                <tr key={q.vehicleId}>
                  <td>{q.vehicle} ({q.seats}+1 seats)</td>
                  <td className="price">{inr(q.ratePerKm, 0, 2)}</td>
                  <td className="price">{inr(q.driverAllowance, 0)}</td>
                  <td className="price">{inr(q.total, 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {t.vehicles.length > 0 && (() => {
            const car = [...t.vehicles].sort((a, b) => a.roundTripRatePerKm - b.roundTripRatePerKm)[0];
            const billedKm = Math.max(r.distanceKm * 2, t.roundTripMinKmPerDay);
            const base = billedKm * car.roundTripRatePerKm + car.roundTripDriverAllowance;
            const total = base * (t.gstEnabled ? 1 + t.gstRate : 1);
            return (
              <p>
                Returning the same day? A one-day round trip in a {car.name} is about {inr(total, 0)} (
                {inr(car.roundTripRatePerKm, 0, 2)}/km, minimum {num(t.roundTripMinKmPerDay)} km per day, driver batta{' '}
                {inr(car.roundTripDriverAllowance, 0)}; tolls and permits extra).{' '}
                <Link href="/tariff-chart">See the full tariff</Link>.
              </p>
            );
          })()}
        </>
      )}
      {text && pair && <RouteDetails text={text} from={r.from} to={r.to} fromSlug={pair[0].slug} toSlug={pair[1].slug} />}
      {pair && (
        <div className="related-routes">
          <h2>One way drop taxis from {r.from}</h2>
          {siblings.length > 0 && (
            <ul className="route-links">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`}>
                    <span className="rl-name">{s.from} to {s.to} Drop Taxi</span>
                    <span className="rl-meta">{num(s.distanceKm, 0)} km{s.fromFare !== null && <> · from {inr(s.fromFare, 0)}</>}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p>
            <Link href={`/city/${pair[0].slug}`}>{r.from} drop taxi & outstation cabs</Link> ·{' '}
            <Link href={`/city/${pair[1].slug}`}>{r.to} drop taxi & outstation cabs</Link>
          </p>
        </div>
      )}
      <p><Link href="/">Check another route</Link></p>
    </div>
    </>
  );
}
