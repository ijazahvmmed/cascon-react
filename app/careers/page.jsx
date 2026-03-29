import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Careers — Cascon',
  description: 'Join Cascon. We are looking for independent execution-focused minds in Shopify development, AI media, and performance marketing.',
  alternates: { canonical: 'https://cascon.systems/careers' },
  openGraph: { title: 'Careers — Cascon', description: 'Join Cascon. We are looking for independent execution-focused minds in Shopify development, AI media, and performance marketing.', url: 'https://cascon.systems/careers', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Careers — Cascon', description: 'Join Cascon. We are looking for independent execution-focused minds in Shopify development, AI media, and performance marketing.' },
};

export default function CareersPage() {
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
            <ScrollReveal as="h1" className="hero-title">Working at Cascon</ScrollReveal>
            <ScrollReveal as="p" style={{ marginTop: 'var(--spacing-lg)', maxWidth: '640px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              This is usually a good fit for people who like working without a lot of process, but with a lot of responsibility. If that sounds tiring rather than interesting, this probably isn&apos;t the right place.
            </ScrollReveal>
          </div>
        </section>

        {/* Feature Image */}
        <section className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
          <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80" alt="Collaboration and tech work" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <ContentBlock title="What the work looks like">
            <p>Most of the work is hands-on. You&apos;ll be inside client systems, building things, running tests, reading data. There isn&apos;t a separate strategy team that hands you tasks. The person doing the work is typically the person deciding what to do next.</p>
            <p style={{ marginTop: 'var(--spacing-md)' }}>We don&apos;t have a lot of meetings. Communication happens mostly through writing. If something requires a call, it&apos;s usually short.</p>
          </ContentBlock>
          <ContentBlock title="What we expect">
            <p>You should be comfortable making decisions with incomplete information. We value people who can work independently, flag problems early, and iterate without being prompted.</p>
            <p style={{ marginTop: 'var(--spacing-md)' }}>We don&apos;t track hours. We track output and quality. If something takes longer, that&apos;s fine — as long as you can explain why, and it doesn&apos;t become a pattern.</p>
          </ContentBlock>
          <ContentBlock title="Who tends to do well here">
            <p>People who&apos;ve worked in small teams before. People who&apos;ve shipped things. People who are more interested in results than titles. We&apos;ve found that background matters less than temperament.</p>
          </ContentBlock>

          {/* Open Role */}
          <div style={{ padding: 'var(--spacing-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
            <h2 style={{ fontSize: 'var(--font-size-h3)', fontWeight: 400, letterSpacing: '-0.01em' }}>Open role: Growth Operator</h2>
            <p style={{ marginTop: 'var(--spacing-md)', maxWidth: '560px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              A generalist role across paid channels, analytics, and automation. You&apos;ll work directly with clients and with a lot of autonomy. The specifics depend on the client, but the approach stays the same.
            </p>
            <a href="mailto:work@cascon.systems" className="btn-morph" style={{ marginTop: 'var(--spacing-lg)' }} aria-label="Apply">
              <span className="btn-text">Apply</span>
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
