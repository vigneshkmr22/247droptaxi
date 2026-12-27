'use client';

import Link from 'next/link';
import { fallbackSupportPhone, fallbackWhatsappNumber } from '@/lib/config';

/**
 * Last-resort branded fallback. Public pages are designed to render from cached/bundled data
 * even when Neon is unavailable, so reaching this should be rare — but visitors must always
 * get a phone/WhatsApp booking option, never a bare application error.
 */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const whatsapp = `https://wa.me/${fallbackWhatsappNumber}?text=${encodeURIComponent('Hi, I would like to book a one way drop taxi.')}`;
  return (
    <div className="page-narrow">
      <h1>Sorry, something went wrong</h1>
      <p>
        We could not load this page just now. You can still book a one way drop taxi by phone or
        WhatsApp — we are open 24x7.
      </p>
      <p>
        <a className="btn" href={whatsapp}>Book on WhatsApp</a>{' '}
        <a className="btn" href={`tel:${fallbackSupportPhone}`}>Call {fallbackSupportPhone}</a>
      </p>
      <p>
        <button type="button" onClick={() => reset()}>Try again</button>{' '}
        <Link href="/">Back to home</Link>
      </p>
    </div>
  );
}
