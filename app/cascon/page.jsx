import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Cascon & Co.',
  description: 'Cascon & Co. is our extended network of trusted freelancers and specialists.',
  alternates: { canonical: 'https://cascon.systems/cascon' },
  openGraph: { title: 'Cascon & Co.', description: 'Cascon & Co. is our extended network of trusted freelancers and specialists.', url: 'https://cascon.systems/cascon', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Cascon & Co.', description: 'Cascon & Co. is our extended network of trusted freelancers and specialists.' },
};

export default function CasconPage() {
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
            <ScrollReveal as="h1" className="hero-title">Cascon &amp; Co.</ScrollReveal>
            <ScrollReveal as="p" style={{ marginTop: 'var(--spacing-lg)', maxWidth: '640px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              An extended working network of specialists who help us move faster and scale our capacity on specific engagements. Not a marketplace, but a trusted circle of freelancers and firms we&apos;ve worked with before.
            </ScrollReveal>
          </div>
        </section>

        {/* Feature Image */}
        <section className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
          <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200&q=80" alt="Professional network collaboration" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <ContentBlock title="For companies">
            <p>If your team needs something we don&apos;t do in-house, we can usually bring in someone from the network. This is not a referral program — it&apos;s how we extend our capacity on specific engagements without diluting the quality of the work.</p>
            <p style={{ marginTop: 'var(--spacing-md)' }}>The coordination still goes through us. The people involved still operate under the same standards we apply internally.</p>
          </ContentBlock>
          <ContentBlock title="For freelancers">
            <p>If you&apos;re an independent operator who does good work and prefers clean, project-based engagements — we&apos;re interested. We bring people into client work on a per-project basis, with clear scopes. No exclusivity, no bureaucracy.</p>
            <p style={{ marginTop: 'var(--spacing-md)' }}>We tend to look for people who are strong in one area rather than okay at many. Specialization matters here.</p>
          </ContentBlock>
          <ContentBlock title="How it works">
            <p>We don&apos;t onboard everyone who applies. The network grows slowly, based on actual working relationships. If we&apos;ve done good work together before, that&apos;s usually enough. If not, we&apos;ll look at your work and have a short conversation.</p>
          </ContentBlock>

          {/* CTA */}
          <div style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ maxWidth: '480px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6, marginBottom: 'var(--spacing-lg)' }}>
              If you&apos;re interested, reach out. Please include examples of work, not a CV.
            </p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener" className="btn-morph" aria-label="Join our network">
              <span className="btn-text">Join net</span>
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
