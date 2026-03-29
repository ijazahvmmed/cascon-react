import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'About — Cascon',
  description: 'Cascon is a Shopify agency and AI media studio built to help brands sell more and look better doing it.',
  alternates: { canonical: 'https://cascon.systems/about' },
  openGraph: { title: 'About — Cascon', description: 'Cascon is a Shopify agency and AI media studio built to help brands sell more and look better doing it.', url: 'https://cascon.systems/about', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'About — Cascon', description: 'Cascon is a Shopify agency and AI media studio built to help brands sell more and look better doing it.' },
};

export default function AboutPage() {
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
            <ScrollReveal as="h1" className="hero-title">About Cascon</ScrollReveal>
            <ScrollReveal as="p" style={{ marginTop: 'var(--spacing-lg)', maxWidth: '640px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              We started Cascon because we kept seeing the same problem, brands being underserved by agencies that over-promised and under-delivered. So we built something different.
            </ScrollReveal>
          </div>
        </section>

        {/* Feature Image */}
        <section className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
          <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80" alt="Agency workspace" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <ContentBlock title="What we believe">
            <p>We believe in clear communication, fast execution, and building things that work. We don&apos;t chase trends for the sake of it. Every decision is rooted in what drives results for the brands we work with.</p>
          </ContentBlock>
          <ContentBlock title="How we work">
            <p>Small team, flat structure, direct communication. We don&apos;t sit in meetings about meetings. We brief,we build, we measure, we iterate. Our clients usually talk to the same person from start to finish.</p>
          </ContentBlock>
          <ContentBlock title="Where we&apos;re going">
            <p>We&apos;re building Cascon to be the default partner for brands that want good work done quickly, without the overhead of a traditional agency. That means we stay lean, we stay focused, and we keep shipping.</p>
          </ContentBlock>

          {/* CTA */}
          <div style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ maxWidth: '480px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6, marginBottom: 'var(--spacing-lg)' }}>
              If this sounds like the kind of team you want to work with, we should talk.
            </p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener" className="btn-morph" aria-label="Get in touch">
              <span className="btn-text">Get in touch</span>
              <span className="btn-circle-bg"></span>
              <span className="btn-icon">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                </svg>
              </span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}

function ContentBlock({ title, children }) {
  return (
    <div style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
      <h2 style={{ fontSize: 'var(--font-size-h3)', fontWeight: 400, letterSpacing: '-0.01em' }}>{title}</h2>
      <div style={{ marginTop: 'var(--spacing-md)', maxWidth: '560px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
}
