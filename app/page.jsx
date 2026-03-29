import HomePage from './HomeClient';

export const metadata = {
  title: 'Cascon — Shopify Agency & AI Media Studio',
  description: 'We build Shopify stores that convert and AI media that sells.',
  alternates: {
    canonical: 'https://cascon.systems',
  },
  openGraph: {
    title: 'Cascon — Shopify Agency & AI Media Studio',
    description: 'We build Shopify stores that convert and AI media that sells.',
    url: 'https://cascon.systems',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cascon — Shopify Agency & AI Media Studio',
    description: 'We build Shopify stores that convert and AI media that sells.',
  },
};

export default function Page() {
  return <HomePage />;
}
