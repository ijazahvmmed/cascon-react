import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy — Cascon',
  description: 'Privacy Policy for Cascon systems.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="interior-hero-bg-teal">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main id="main" className="container" style={{ maxWidth: '800px', paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
        <h1 style={{ fontSize: 'var(--font-size-h2)', fontWeight: 400, marginBottom: 'var(--spacing-2xl)', letterSpacing: '-0.02em' }}>Privacy Policy</h1>
        <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, fontSize: 'var(--font-size-body)' }}>
          <p style={{ marginBottom: 'var(--spacing-lg)' }}>Effective Date: 2026-03-27</p>
          <h2 style={{ fontSize: 'var(--font-size-h4)', color: 'var(--color-text)', margin: 'var(--spacing-xl) 0 var(--spacing-md)' }}>1. Information We Collect</h2>
          <p style={{ marginBottom: 'var(--spacing-md)' }}>We collect information you provide directly to us when you contact us via email or contact forms, which may include your name, email address, and any project details you shared.</p>
          <h2 style={{ fontSize: 'var(--font-size-h4)', color: 'var(--color-text)', margin: 'var(--spacing-xl) 0 var(--spacing-md)' }}>2. How We Use It</h2>
          <p style={{ marginBottom: 'var(--spacing-md)' }}>We use this information to respond to your inquiries, provide our services, and communicate with you about your projects. We do not sell your personal data to third parties.</p>
          <h2 style={{ fontSize: 'var(--font-size-h4)', color: 'var(--color-text)', margin: 'var(--spacing-xl) 0 var(--spacing-md)' }}>3. Cookies</h2>
          <p style={{ marginBottom: 'var(--spacing-md)' }}>This site uses minimalist analytics and basic cookies required for site performance and smooth scrolling functionality.</p>
          <h2 style={{ fontSize: 'var(--font-size-h4)', color: 'var(--color-text)', margin: 'var(--spacing-xl) 0 var(--spacing-md)' }}>4. Your Rights</h2>
          <p style={{ marginBottom: 'var(--spacing-md)' }}>You have the right to request access to the data we hold or request its deletion at any time by contacting us at hello@wecascon.com.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
