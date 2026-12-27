import { BookingForm } from '@/components/BookingForm';
import { pageMeta } from '@/lib/seo';
import { tariff } from '@/lib/catalog';
import { getSettings } from '@/lib/settings';

export const metadata = pageMeta({
  title: 'Book a One Way Drop Taxi | 247 Drop Taxi',
  description: 'Book your one way drop taxi online.',
  path: '/book',
  indexable: false,
});

export default async function BookPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const params: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) if (typeof v === 'string') params[k] = v;
  const [t, settings] = await Promise.all([tariff(), getSettings()]);
  return (
    <>
      <div className="book-bg" aria-hidden="true" />
      <div className="page-narrow book-page">
        <BookingForm params={params} gst={t.gstEnabled} supportPhone={settings.supportPhone} whatsappNumber={settings.whatsappNumber} />
      </div>
    </>
  );
}
