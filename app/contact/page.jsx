import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact — Cascon',
  description: 'Get in touch with Cascon. We respond within 24 hours.',
  alternates: { canonical: 'https://cascon.systems/contact' },
  openGraph: { title: 'Contact — Cascon', description: 'Get in touch with Cascon. We respond within 24 hours.', url: 'https://cascon.systems/contact', type: 'website', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Contact — Cascon', description: 'Get in touch with Cascon. We respond within 24 hours.' },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="interior-hero-bg-teal">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main id="main">
        <section className="hero" style={{ paddingBottom: 'var(--spacing-xl)' }}>
          <div className="hero-content">
            <ScrollReveal as="h1" className="hero-title">Get in touch</ScrollReveal>
            <div style={{ marginTop: 'var(--spacing-2xl)' }}>
              <a href="mailto:hello@wecascon.com" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 400, letterSpacing: '-0.02em', color: 'var(--color-text)', textDecoration: 'none', display: 'inline-block' }}>
                hello@wecascon.com
              </a>
              <p style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Average response: &lt; 24h
              </p>
            </div>
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-2xl)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-2xl)' }}>
            <div id="coventry" className="location-card">
              <h2 style={{ fontSize: 'var(--font-size-h3)', fontWeight: 400, marginBottom: 'var(--spacing-md)' }}>COVENTRY</h2>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 'var(--spacing-lg)' }}>Coventry, West Midlands<br />CV1, UK</p>
              <a href="https://maps.app.goo.gl/96Lyq4e7ddpVSaQA6" target="_blank" rel="noopener" className="pill-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '10px 20px', border: '1px solid var(--color-border)', borderRadius: '40px', textDecoration: 'none', color: 'var(--color-text)' }}>
                View Map
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" /></svg>
              </a>
            </div>
            <div id="kochi" className="location-card">
              <h2 style={{ fontSize: 'var(--font-size-h3)', fontWeight: 400, marginBottom: 'var(--spacing-md)' }}>KOCHI</h2>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 'var(--spacing-lg)' }}>Ernakulam, Kochi<br />Kerala, India</p>
              <a href="https://maps.app.goo.gl/UiSin4CaNRrEMMmF6" target="_blank" rel="noopener" className="pill-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '10px 20px', border: '1px solid var(--color-border)', borderRadius: '40px', textDecoration: 'none', color: 'var(--color-text)' }}>
                View Map
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" /></svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}
