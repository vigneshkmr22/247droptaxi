import { pageMeta } from '@/lib/seo';
import { sharedFaqs } from '@/lib/catalog';

// ISR: regenerated at most every 6 hours; catalogue reads are cached/fallback-backed.
export const revalidate = 21600;

export const metadata = pageMeta({
  title: 'FAQ - One Way Drop Taxi | 247 Drop Taxi',
  description: 'Answers to common questions about one way drop taxi fares, inclusions and cancellations.',
  path: '/faq',
});

export default async function FaqPage() {
  const faqs = await sharedFaqs();
  return (
    <div className="page-narrow">
      <h1>Frequently asked questions</h1>
      {faqs.map((f) => (
        <div key={f.question}>
          <h2>{f.question}</h2>
          <p>{f.answer}</p>
        </div>
      ))}
    </div>
  );
}
