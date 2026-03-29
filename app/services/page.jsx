import ServicesClient from './ServicesClient';

export const metadata = {
  title: 'Services — Cascon',
  description: 'Shopify development, AI media production, performance marketing, automation, SEO.',
  alternates: { canonical: 'https://cascon.systems/services' },
  openGraph: { title: 'Services — Cascon', description: 'Shopify development, AI media production, performance marketing, automation, SEO.', url: 'https://cascon.systems/services', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Services — Cascon', description: 'Shopify development, AI media production, performance marketing, automation, SEO.' },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
