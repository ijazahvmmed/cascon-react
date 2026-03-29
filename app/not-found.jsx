import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: '404 — Cascon',
  description: 'This page doesn\'t exist. Probably a good thing.',
};

export default function NotFound() {
  return (
    <>
      <div className="interior-hero-bg-teal">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main className="container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 'var(--spacing-xl)' }}>
        <h1 style={{ fontSize: 'clamp(6rem, 15vw, 12rem)', fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 1, margin: 0 }}>404</h1>
        <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', maxWidth: '400px', lineHeight: 1.6 }}>
          This page doesn&apos;t exist. Probably a good thing.
          <br /><br />
          <Link href="/" style={{ color: 'var(--color-text)', textDecoration: 'none', borderBottom: '1px solid var(--color-border)', paddingBottom: '2px' }}>
            Go back home →
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
