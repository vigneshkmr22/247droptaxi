import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CityGallery } from '@/components/CityGallery';
import { JsonLd, pageMeta } from '@/lib/seo';
import { cityDetail } from '@/lib/catalog';
import { ApiError } from '@/lib/http';
import { siteUrl } from '@/lib/config';
import { getSettings } from '@/lib/settings';
import { inr, num } from '@/lib/format';
import { cityImageUrl, type CityDetail } from '@/lib/types';
import { fallbackActiveCityRows } from '@/lib/fallback-data';
import { HUB_CONTENT } from '@/lib/hub-content';

// ISR: regenerated at most every 6 hours; catalogue reads are cached/fallback-backed.
export const revalidate = 21600;

// Prerender every active city from the bundled snapshot; new cities render on demand, then ISR.
export function generateStaticParams() {
  return fallbackActiveCityRows().map((c) => ({ slug: c.slug }));
}

async function load(slug: string): Promise<CityDetail | null> {
  try {
    return await cityDetail(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await load((await params).slug);
  if (!c) return pageMeta({ title: 'City not found | 247 Drop Taxi', description: 'City not found.', path: '/major-cities', indexable: false });
  const fares = c.routes.map((r) => r.fromFare).filter((f): f is number => f !== null);
  const minFare = fares.length ? Math.min(...fares) : null;
  const top = c.routes.slice(0, 2).map((r) => r.to);
  const fareNote = minFare !== null ? ` fares from ${inr(minFare, 0)}` : "";
  const title = top.length
    ? `${c.name} Drop Taxi - One Way Cabs to ${top.join(' & ')}${fareNote} | 247 Drop Taxi`
    : `${c.name} Drop Taxi & Outstation Cabs - One Way Fares & Routes${fareNote} | 247 Drop Taxi`;
  const description = `One way drop taxi and outstation cabs in ${c.name}, ${c.state}.${minFare !== null ? ` Fare${fareNote.replace(/^ fares/, '')} one way only.` : ""} ${c.routes.length ? `${c.routes.length} routes, fares shown before you book.` : ""} No return trip - you pay one way only. Book 247 Drop Taxi.`;
  return pageMeta({
    title,
    description: description.length > 300 ? description.slice(0, 297) + '...' : description,
    path: `/city/${c.slug}`,
    ...(c.images.length ? { image: cityImageUrl(c.images[0].fileName) } : {}),
  });
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = await load((await params).slug);
  if (!c) notFound(); // a real 404, so search engines drop the URL instead of seeing a soft 404
  const { whatsappNumber } = await getSettings();
  const url = `${siteUrl}/city/${c.slug}`;
  const whatsapp = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi, I would like a quote for a one way drop taxi from ${c.name}.`)}`;
  const credited = c.images.filter((i) => i.credit);
  const hub = HUB_CONTENT[c.slug];
  return (
    <div className="page-city">
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'TouristDestination',
          name: c.name,
          url,
          ...(c.description ? { description: c.description } : {}),
          containedInPlace: { '@type': 'AdministrativeArea', name: c.state },
          touristAttraction: c.popularSpots.map((name) => ({ '@type': 'TouristAttraction', name })),
        },
        ...(hub ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: hub.faqs.map((f) => ({
            '@type': 'Question', name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }] : []),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Cities we serve', item: `${siteUrl}/major-cities` },
            { '@type': 'ListItem', position: 3, name: c.name, item: url },
          ],
        },
      ]} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> › <Link href="/major-cities">Cities we serve</Link> › {c.name}
      </nav>

      <div className="city-hero">
        <CityGallery images={c.images} slug={c.slug} alt={c.name} priority>
          <div className="city-hero-caption">
            <h1>Drop Taxi from {c.name}</h1>
            <span>{c.state}</span>
          </div>
        </CityGallery>
      </div>

      {c.description && <p className="lead">{c.description}</p>}
      {c.details && (
        <>
          <h2>About {c.name}</h2>
          <p>{c.details}</p>
        </>
      )}
      {c.popularSpots.length > 0 && (
        <>
          <h2>Popular places in {c.name}</h2>
          <ul className="spot-list">{c.popularSpots.map((s) => <li key={s}>{s}</li>)}</ul>
        </>
      )}
      {hub && (
        <>
          <h2>One way taxi from {c.name}</h2>
          {hub.intro.map((p) => <p key={p}>{p}</p>)}
          <h2>Pickup points in {c.name}</h2>
          <ul>
            {hub.pickupPoints.map((p) => (
              <li key={p.name}><strong>{p.name}</strong> — {p.note}</li>
            ))}
          </ul>
          <h2>Travel tips for {c.name} trips</h2>
          <ul>
            {hub.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <p>
            Planning a longer trip across the state? See our{' '}
            <Link href="/one-way-taxi-tamil-nadu">one way taxi in Tamil Nadu</Link> guide for fares,
            popular routes and booking steps.
          </p>
        </>
      )}

      <h2>One way drop taxi and outstation cabs from {c.name}</h2>
      {c.routes.length ? (
        <>
          <p className="note">Choose a drop city to see the fare for every car. Going somewhere else? <Link href="/">Search any pickup and drop city</Link> for an instant fare, or ask us on WhatsApp.</p>
          <ul className="route-links">
            {c.routes.map((r) => (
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
        </>
      ) : (
        <>
          <p>We have not published routes from {c.name} yet. Message us your drop city and date and we will quote the trip.</p>
          <p><a className="btn" href={whatsapp}>Get a quote on WhatsApp</a></p>
        </>
      )}
      {hub && (
        <section className="route-faq">
          <h2>{c.name} drop taxi: frequently asked questions</h2>
          {hub.faqs.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </section>
      )}
      {credited.length > 0 && (
        <p className="note photo-credits">
          Photo credits:{' '}
          {credited.map((img, i) => (
            <span key={img.fileName}>
              {img.sourceUrl ? <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer">{img.credit}</a> : img.credit}
              {i < credited.length - 1 && <span aria-hidden="true"> · </span>}
            </span>
          ))}
        </p>
      )}
      <p className="back-link"><Link href="/major-cities">← All cities we serve</Link></p>
    </div>
  );
}
