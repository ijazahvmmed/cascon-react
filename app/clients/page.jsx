import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Clients — Cascon',
  description: 'Who we work with. From established ecommerce brands to early-stage startups.',
  alternates: { canonical: 'https://cascon.systems/clients' },
  openGraph: { title: 'Clients — Cascon', description: 'Who we work with. From established ecommerce brands to early-stage startups.', url: 'https://cascon.systems/clients', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Clients — Cascon', description: 'Who we work with. From established ecommerce brands to early-stage startups.' },
};

export default function ClientsPage() {
  return (
    <PageTransition>
      <div className="interior-hero-bg-teal">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main id="main">
        <section className="hero" id="hero">
          <div className="hero-content">
            <ScrollReveal as="h1" className="hero-title">Who we work with</ScrollReveal>
            <ScrollReveal as="p" style={{ marginTop: 'var(--spacing-lg)', maxWidth: '640px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              We tend to work with small teams inside growing companies, as well as larger teams needing structure around their growth work. The industry matters less than how the team operates.
            </ScrollReveal>
          </div>
        </section>

        {/* Feature Image */}
        <section className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
          <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80" alt="Workspace and team" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <ContentBlock id="established-brands" title="Established companies">
            Larger organizations with existing teams who need outside support for specific problems. These engagements tend to involve defined scopes and clear reporting lines. They sometimes last months, sometimes years.
          </ContentBlock>
          <ContentBlock id="growing-brands" title="Growing teams">
            Companies in a scaling phase where process hasn&apos;t caught up with pace. We typically work alongside internal teams here, helping structure what&apos;s already happening — not introducing new complexity.
          </ContentBlock>
          <ContentBlock id="new-brands" title="Early-stage teams">
            Smaller setups where one person often wears multiple hats. The work here is usually more hands-on and less layered. We tend to move faster in these engagements.
          </ContentBlock>
          <ContentBlock title="Industries">
            We&apos;ve worked across SaaS, e-commerce, gaming, fintech, consumer products, and a few others. The common thread isn&apos;t the industry — it&apos;s usually a team that values measurement and wants to move without too many meetings.
          </ContentBlock>

          {/* CTA */}
          <div style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ maxWidth: '480px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6, marginBottom: 'var(--spacing-lg)' }}>
              If any of this sounds like your setup, it&apos;s worth having a conversation.
            </p>
            <Link href="/contact" className="btn-morph" aria-label="Get in touch">
              <span className="btn-text">Get in touch</span>
              <span className="btn-circle-bg"></span>
              <span className="btn-icon">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}

function ContentBlock({ id, title, children }) {
  return (
    <div id={id} style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
      <h2 style={{ fontSize: 'var(--font-size-h3)', fontWeight: 400, letterSpacing: '-0.01em' }}>{title}</h2>
      <p style={{ marginTop: 'var(--spacing-md)', maxWidth: '560px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>{children}</p>
    </div>
  );
}
