'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { services } from '@/data/services';
import PageTransition from '@/components/PageTransition';
import Footer from '@/components/Footer';

export default function ServicesClient() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      splitTextToChars(heroRef.current);
      const chars = heroRef.current.querySelectorAll('.char');
      gsap.fromTo(chars, { autoAlpha: 0, filter: 'blur(12px)', y: 10 }, { autoAlpha: 1, filter: 'blur(0px)', y: 0, duration: 1.2, stagger: 0.02, ease: 'power2.out' });
    }
    return () => gsap.killTweensOf('*');
  }, []);

  // Sidebar active state via Intersection Observer
  useEffect(() => {
    const blocks = document.querySelectorAll('.service-block');
    const links = document.querySelectorAll('.services-sidebar-link');
    if (blocks.length === 0 || links.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('active'));
            const id = entry.target.id;
            const matchingLink = document.querySelector(`.services-sidebar-link[href="#${id}"]`);
            if (matchingLink) matchingLink.classList.add('active');
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    blocks.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, []);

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
            <h1 className="hero-title" ref={heroRef} data-scroll-reveal>
              What we do
            </h1>
            <p style={{ marginTop: 'var(--spacing-lg)', maxWidth: '640px', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)', lineHeight: 1.6 }}>
              Shopify development, AI media, performance marketing, automation, and SEO. Most clients use a few of these together. It works better that way.
            </p>
          </div>
        </section>

        <section className="services-detail">
          <div className="container services-detail-layout">
            <aside className="services-sidebar">
              <nav className="services-sidebar-nav">
                {services.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="services-sidebar-link">{s.name}</a>
                ))}
              </nav>
              <div className="services-sidebar-badges">
                <img src="/shopifypartners.png" alt="Shopify Partners" className="sidebar-badge" />
                <img src="/figma.png" alt="Figma" className="sidebar-badge" />
                <img src="/higgsfield.png" alt="Higgsfield" className="sidebar-badge" />
              </div>
            </aside>

            <div className="services-blocks">
              {services.map((service) => (
                <div key={service.id} id={service.id} className="service-block">
                  <h2 className="service-block-title">{service.name}</h2>
                  <p className="service-block-desc">{service.description}</p>
                  <div className="service-block-image">
                    <img src={service.image} alt={service.name} loading="lazy" />
                  </div>
                  <div className="service-included">
                    <h4 className="included-label">WHAT&apos;S INCLUDED</h4>
                    <div className="included-grid">
                      {service.included.map((col, i) => (
                        <ul key={i} className="included-list">
                          {col.map((item, j) => (
                            <li key={j}>{item}</li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ways to work */}
        <section id="collaboration-models" className="container" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-2xl)' }}>
            <h2 style={{ fontSize: 'var(--font-size-h2)', fontWeight: 300, lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 'var(--spacing-2xl)' }}>Ways to work with us</h2>
            <div className="collab-grid">
              <CollabCard title="Project-based" desc="A fixed scope of work with clear deliverables, timelines, and pricing. Best for store builds, campaigns, or defined creative projects." />
              <CollabCard title="Retainer" desc="Ongoing support with a set number of hours or deliverables per month. Good for brands that need consistent output across Shopify, content, or ads." />
              <CollabCard title="Revenue share" desc="We invest time and resources into your growth in exchange for a percentage of revenue. Reserved for brands we believe in." />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="collab-cta" id="collab">
          <div className="container">
            <h2>Want to work together?</h2>
            <p>We can start with a conversation.</p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener" className="btn-morph" aria-label="Hire us">
              <span className="btn-text">Hire us</span>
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

function CollabCard({ title, desc }) {
  return (
    <div className="collab-card">
      <h3 className="collab-card-title">{title}</h3>
      <p className="collab-card-desc">{desc}</p>
    </div>
  );
}

function splitTextToChars(node) {
  if (node.nodeType === 3) {
    const text = node.textContent;
    const parts = text.split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    parts.forEach((part) => {
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
      } else {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'word-wrapper';
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';
        for (let char of part) {
          const charSpan = document.createElement('span');
          charSpan.className = 'char';
          charSpan.style.display = 'inline-block';
          charSpan.style.opacity = '0';
          charSpan.style.visibility = 'hidden';
          charSpan.textContent = char;
          wordSpan.appendChild(charSpan);
        }
        fragment.appendChild(wordSpan);
      }
    });
    node.replaceWith(fragment);
  } else if (node.nodeType === 1) {
    if (node.tagName === 'BR') return;
    Array.from(node.childNodes).forEach((child) => splitTextToChars(child));
  }
}
