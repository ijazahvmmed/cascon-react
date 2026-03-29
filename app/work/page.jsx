import WorkPageClient from './WorkClient';

export const metadata = {
  title: 'Our Work — Cascon',
  description: 'Case studies across Shopify, AI media, CRO, and performance marketing.',
  alternates: { canonical: 'https://cascon.systems/work' },
  openGraph: { title: 'Our Work — Cascon', description: 'Case studies across Shopify, AI media, CRO, and performance marketing.', url: 'https://cascon.systems/work', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Our Work — Cascon', description: 'Case studies across Shopify, AI media, CRO, and performance marketing.' },
};

export default function WorkPage() {
  return <WorkPageClient />;
}
