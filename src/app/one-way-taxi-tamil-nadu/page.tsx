import Link from 'next/link';
import { JsonLd, businessProvider, pageMeta } from '@/lib/seo';
import { activeCities, routesBySlugs, tariff } from '@/lib/catalog';
import { fareConfig, siteUrl } from '@/lib/config';
import { getSettings } from '@/lib/settings';
import { inr, num } from '@/lib/format';

// ISR: regenerated at most every 6 hours; catalogue reads are cached/fallback-backed.
export const revalidate = 21600;

export const metadata = pageMeta({
  title: 'One Way Taxi in Tamil Nadu - Fares from ₹15/km & Booking | 247 Drop Taxi',
  description: 'One way taxi in Tamil Nadu: pay only for the direction you travel. Sedan fares from ₹15/km, e.g. Chennai to Pondicherry ₹2,875. Rated 5.0 from 91 Google reviews. 24x7 booking.',
  path: '/one-way-taxi-tamil-nadu',
});

const CORRIDORS = [
  'chennai-to-pondicherry-taxi', 'chennai-to-bangalore-taxi', 'chennai-to-coimbatore-taxi',
  'chennai-to-madurai-taxi', 'bangalore-to-salem-taxi', 'bangalore-to-chennai-taxi',
  'pondicherry-to-chennai-taxi', 'chennai-to-vellore-taxi', 'bangalore-to-ooty-taxi',
  'chennai-to-ooty-taxi', 'chennai-to-trichy-taxi', 'bangalore-to-pondicherry-taxi',
];

const HUBS = ['chennai', 'bangalore', 'pondicherry', 'coimbatore', 'madurai', 'salem', 'trichy', 'vellore', 'ooty'];

const FAQS = [
  {
    question: 'What is a one way taxi in Tamil Nadu?',
    answer: 'A one way taxi, also called a drop taxi, takes you from one city to another and you pay only for that direction. The driver returns on their own, so unlike a round trip you are not charged for the empty return journey. It suits airport drops, hospital visits, family trips and weekend travel where you are not coming back the same day.',
  },
  {
    question: 'How is the one way taxi fare calculated?',
    answer: `The fare is the trip distance (minimum ${fareConfig.minKm} km billed) multiplied by the car's rate per km, plus the driver batta. The total for every car type is shown on the route page before you book. Toll charges and state permit fees are extra and paid as per actuals during the trip.`,
  },
  {
    question: 'Which cities in Tamil Nadu can I book a drop taxi from?',
    answer: 'We run one way taxis from cities and towns across Tamil Nadu, and also from Pondicherry and Bangalore. Chennai, Coimbatore, Madurai, Salem, Trichy, Vellore and Ooty are among the busiest pickup cities. If your town is not listed, search it on the home page or ask us on WhatsApp and we will quote the trip.',
  },
  {
    question: 'Can I book a one way taxi from the airport or railway station?',
    answer: 'Yes. Share your flight or train number and arrival time when you book, and the driver will be timed to your arrival at Chennai or Bangalore airport, or at stations like Chennai Central, Egmore, KSR Bengaluru and Pondicherry station.',
  },
  {
    question: 'Do I have to pay in advance to book?',
    answer: 'There is no advance payment to check a fare. You see the total for every car type before you book, and we confirm the trip with you on your mobile number.',
  },
  {
    question: 'How do I book a drop taxi near me in Tamil Nadu?',
    answer: 'Enter your pickup and drop city on the home page to see the one way fare for every car type, then book with your name and mobile number. Pickup is from your home, hotel, hospital, office, airport or railway station in 86 cities and towns across Tamil Nadu, Pondicherry and Bangalore, and booking is open 24x7.',
  },
  {
    question: 'What is the drop taxi fare per km in Tamil Nadu?',
    answer: 'Sedan cars are ₹15/km plus ₹400 driver batta, SUV ₹20/km plus ₹500, MUV ₹21/km plus ₹500 and Innova Crysta ₹25/km plus ₹500, with a minimum of 130 km billed on one way trips. For example, Chennai to Pondicherry (165 km) is ₹2,875 by Sedan. Tolls and state permit fees are extra.',
  },
  {
    question: 'What if I need the car for the return trip as well?',
    answer: 'Book a round trip instead: the same car and driver stay with you and bring you back. Round trips are billed with a daily minimum distance; ask us on WhatsApp or see the round trip service page for details.',
  },
];

export default async function OneWayTaxiTamilNaduPage() {
  const [corridors, cities, t, settings] = await Promise.all([
    routesBySlugs(CORRIDORS), activeCities(), tariff(), getSettings(),
  ]);
  const hubs = HUBS.flatMap((slug) => {
    const c = cities.find((x) => x.slug === slug);
    return c ? [c] : [];
  });
  const whatsapp = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('Hi, I would like a quote for a one way taxi in Tamil Nadu.')}`;
  const url = `${siteUrl}/one-way-taxi-tamil-nadu`;
  const fares = corridors.map((r) => r.fromFare).filter((f): f is number => f !== null);
  return (
    <div className="page-city">
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'One way taxi in Tamil Nadu',
          serviceType: 'One way drop taxi and outstation cab',
          url,
          provider: businessProvider,
          areaServed: { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
          ...(fares.length ? {
            offers: {
              '@type': 'AggregateOffer', url, priceCurrency: 'INR',
              lowPrice: Math.round(Math.min(...fares)), highPrice: Math.round(Math.max(...fares)),
            },
          } : {}),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question', name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'One way taxi in Tamil Nadu', item: url },
          ],
        },
      ]} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> › One way taxi in Tamil Nadu
      </nav>

      <h1>One Way Taxi in Tamil Nadu</h1>
      <p className="lead">
        Book a one way drop taxi anywhere in Tamil Nadu and pay only for the direction you travel —
        not for the driver coming back empty. Fares for every car type are shown before you book.
      </p>
      <p>
        <Link className="btn" href="/">Check a fare and book</Link>{' '}
        <a className="btn" href={whatsapp}>Get a quote on WhatsApp</a>{' '}
        <a href={`tel:${settings.supportPhone}`}>Call {settings.supportPhone}</a>
      </p>

      <h2>How a one way drop taxi works</h2>
      <p>
        A regular outstation cab is usually billed as a round trip: even if you travel only one way, you pay for the
        car to return. A one way drop taxi removes that return charge. You book a car from your pickup city to your
        drop city, the driver drops you and returns on their own, and your fare covers only the trip you took.
      </p>
      <p>
        That makes one way taxis the cheaper choice for airport drops and pickups, hospital visits in Chennai or
        Vellore, students and families travelling home to Madurai, Trichy, Salem or Coimbatore, and weekend trips to
        Pondicherry, Ooty or Kodaikanal where you return on a different day or by another mode. We cover {cities.length} cities
        and towns across Tamil Nadu, Puducherry and Bangalore, with pickup from your home, hotel, hospital, office,
        airport or railway station.
      </p>

      <h2>How the fare is calculated</h2>
      <p>
        Every fare is distance-based and shown before you book: the trip distance (a minimum of {fareConfig.minKm} km
        is billed on every one way trip) multiplied by the car&apos;s rate per km, plus the driver batta
        {t.gstEnabled ? ' and GST' : ''}. Toll charges and state permit fees — for example when crossing into
        Karnataka for Bangalore or into Puducherry — are extra and paid as per actuals during the trip.
      </p>
      <ul>
        {t.vehicles.map((v) => (
          <li key={v.id}>
            <strong>{v.name}</strong> ({v.seats}+1 seats): {inr(v.ratePerKm, 0)}/km + {inr(v.driverAllowance, 0)} driver batta
          </li>
        ))}
      </ul>
      <p className="note">Full rate card: <Link href="/tariff-chart">drop taxi tariff and rate per km</Link>.</p>

      <h2>Popular one way routes in Tamil Nadu</h2>
      <p className="note">Fares below are the lowest car fare for the route, one way, including driver batta. Open a route to see every car type.</p>
      <ul className="route-links">
        {corridors.map((r) => (
          <li key={r.slug}>
            <Link href={`/${r.slug}`}>
              <span className="rl-name">{r.from} to {r.to} Drop Taxi</span>
              <span className="rl-meta">{num(r.distanceKm, 0)} km
                {r.fromFare !== null && <> · from {inr(r.fromFare, 0)}</>}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <h2>Pickup cities</h2>
      <p>
        Start from any of our hub cities below, or <Link href="/major-cities">see all {cities.length} cities we serve</Link>.
        Smaller towns are covered too — search your pickup and drop city on the <Link href="/">home page</Link> for an instant fare.
      </p>
      <ul className="route-links">
        {hubs.map((c) => (
          <li key={c.slug}>
            <Link href={`/city/${c.slug}`}>
              <span className="rl-name">Drop Taxi from {c.name}</span>
              <span className="rl-meta">{c.state}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2>Airport and railway station pickup</h2>
      <p>
        Share your flight or train number and arrival time when you book and the car is timed to you. Common pickups
        include Chennai International Airport and Bangalore Kempegowda International Airport, and stations such as
        Chennai Central, Egmore, KSR Bengaluru, Yesvantpur and Pondicherry. For early-morning flights, book the
        previous evening so the driver is assigned in time.
      </p>

      <h2>How to book</h2>
      <ol>
        <li>Choose your pickup and drop city on the <Link href="/">home page</Link> and see the fare for every car type.</li>
        <li>Pick a car, then enter your name, mobile number, pickup date, time and address.</li>
        <li>We contact you on your mobile number to confirm the trip and driver details.</li>
        <li>Pay for the one way trip; tolls and permit fees are paid as per actuals during the journey.</li>
      </ol>
      <p>
        Prefer to talk first? <a href={`tel:${settings.supportPhone}`}>Call {settings.supportPhone}</a> or{' '}
        <a href={whatsapp}>message us on WhatsApp</a> with your pickup city, drop city and date.
      </p>

      <section className="route-faq">
        <h2>One way taxi in Tamil Nadu: frequently asked questions</h2>
        {FAQS.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
