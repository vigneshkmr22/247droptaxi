import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/seo';
import { SERVICES } from '@/lib/content';
import { getSettings } from '@/lib/settings';

// ISR: regenerated at most every 6 hours; catalogue reads are cached/fallback-backed.
export const revalidate = 21600;

export function generateStaticParams() {
  return Object.keys(SERVICES).map((type) => ({ type }));
}

const find = (type: string) => (Object.prototype.hasOwnProperty.call(SERVICES, type) ? SERVICES[type] : undefined);

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  const info = find(type);
  return pageMeta({
    title: `${info?.name ?? 'Service'} | 247 Drop Taxi`,
    description: info?.intro ?? 'Taxi services from 247 Drop Taxi.',
    path: `/services/${type}`,
    indexable: !!info,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const info = find(type);
  if (!info) notFound(); // a real 404, not a 200 page that says "not found"
  const { whatsappNumber } = await getSettings();
  const whatsapp = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi, I would like a quote for a ${info.name.toLowerCase()}.`)}`;
  return (
    <div className="page-narrow">
      <h1>{info.name}</h1>
      <p>{info.intro}</p>
      <ul>{info.points.map((p) => <li key={p}>{p}</li>)}</ul>
      {info.online ? (
        <>
          <p><Link className="btn" href="/">Check a fare and book</Link></p>
          <p><Link href="/tariff-chart">See the tariff</Link></p>
          <p><Link href="/one-way-taxi-tamil-nadu">One way taxi in Tamil Nadu: fares, popular routes and how booking works</Link></p>
        </>
      ) : (
        <>
          <p>Online booking is not available for this service yet. Contact us and we will quote your trip.</p>
          <p><a className="btn" href={whatsapp}>Ask on WhatsApp</a></p>
        </>
      )}
    </div>
  );
}
