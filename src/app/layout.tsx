import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { TickerBar } from '@/components/TickerBar';
import { FabStack, SiteFooter } from '@/components/SiteFooter';
import { ScrollTop } from '@/components/ScrollTop';
import { ImagePrefetcher } from '@/components/ImagePrefetcher';
import { getSettings } from '@/lib/settings';
import { fallbackSupportPhone, fallbackWhatsappNumber, siteUrl } from '@/lib/config';

// Public pages are ISR (revalidate = 21600 on each page) and catalogue reads are cached for
// hours, so visitors do not wake Neon on every request. Do not add force-dynamic here: it
// would make every page dynamic again and burn the Neon Free quota. /admin opts back into
// force-dynamic itself.

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: '247 Drop Taxi',
  description: 'One way drop taxis and outstation cabs across Tamil Nadu, Bangalore and Pondicherry.',
  openGraph: {
    siteName: '247 Drop Taxi', type: 'website', locale: 'en_IN',
    images: [{ url: '/hero/hero-1.webp', alt: '247 Drop Taxi - one way drop taxi and outstation cabs' }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero/hero-1.webp'] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a0b0e' };

// Self-hosted via next/font (no render-blocking Google Fonts stylesheet, no layout shift).
// Only the weights globals.css actually uses: Jakarta 400-800, Playfair 700 for headings.
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-sans', display: 'swap' });
const serif = Playfair_Display({ subsets: ['latin'], weight: ['700'], variable: '--font-serif', display: 'swap' });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // On a brand-new database the tables do not exist yet; keep the layout rendering so /admin can run the first-time setup.
  const { supportPhone, whatsappNumber } = await getSettings().catch(() => ({ supportPhone: fallbackSupportPhone, whatsappNumber: fallbackWhatsappNumber }));
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader phone={supportPhone} />
        <TickerBar />
        <main>{children}</main>
        <SiteFooter phone={supportPhone} />
        <ScrollTop />
        <ImagePrefetcher />
        <FabStack phone={supportPhone} whatsapp={whatsappNumber} />
      </body>
    </html>
  );
}
