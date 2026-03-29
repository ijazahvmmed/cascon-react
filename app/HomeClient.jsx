'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import TestimonialSlider from '@/components/TestimonialSlider';
import CustomCursor from '@/components/CustomCursor';
import Footer from '@/components/Footer';

export default function HomePage() {
  const heroTitleRef = useRef(null);
  const statementRef = useRef(null);

  useEffect(() => {
    // Hero title character animation
    if (heroTitleRef.current) {
      splitTextToChars(heroTitleRef.current);
      const chars = heroTitleRef.current.querySelectorAll('.char');
      gsap.fromTo(
        chars,
        { autoAlpha: 0, filter: 'blur(12px)', y: 10 },
        {
          autoAlpha: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 1.2,
          stagger: 0.02,
          ease: 'power2.out',
        }
      );
    }

    return () => {
      gsap.killTweensOf('*');
    };
  }, []);

  // Intersection observer for statement text
  useEffect(() => {
    if (!statementRef.current) return;
    splitTextToChars(statementRef.current);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chars = entry.target.querySelectorAll('.char');
            gsap.fromTo(
              chars,
              { autoAlpha: 0, filter: 'blur(12px)', y: 10 },
              {
                autoAlpha: 1,
                filter: 'blur(0px)',
                y: 0,
                duration: 1.2,
                stagger: 0.02,
                ease: 'power2.out',
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(statementRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <PageTransition>
      <CustomCursor />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="hero hero--immersive" id="hero">
          <div className="hero-bg">
            <div className="hero-overlay"></div>
            <div className="hero-iframe-wrap hero-iframe-desktop">
              <iframe
                src="https://player.vimeo.com/video/1177636206?badge=0&autopause=0&player_id=0&app_id=58479&background=1&autoplay=1&loop=1&muted=1"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                title="cascon_hero_video_horizontal"
                className="hero-iframe"
              ></iframe>
            </div>
            <div className="hero-iframe-wrap hero-iframe-mobile">
              <iframe
                src="https://player.vimeo.com/video/1177636252?badge=0&autopause=0&player_id=0&app_id=58479&background=1&autoplay=1&loop=1&muted=1"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                title="cascon_hero_video_vertical"
                className="hero-iframe"
              ></iframe>
            </div>
          </div>

          <div className="hero-content hero-content--centered">
            <h1 className="hero-title" ref={heroTitleRef}>
              We are Cascon. <br />
              Creative artists who build brands that sell.
            </h1>

            <div className="hero-cta-pill" data-fade-up>
              <div className="pill-locations">
                <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener" className="pill-btn">
                  <svg className="location-icon" width="10" height="12" viewBox="0 0 9 10" fill="none">
                    <path stroke="currentColor" strokeWidth="1.2" d="M4.5 9.125C4.5 9.125 1.125 6.875 1.125 4.25C1.125 1.864 2.746 0.875 4.5 0.875C6.253 0.875 7.875 1.864 7.875 4.25C7.875 6.875 4.5 9.125 4.5 9.125Z" />
                    <path stroke="currentColor" strokeWidth="1.2" d="M4.5 5.375C5.121 5.375 5.625 4.871 5.625 4.25C5.625 3.629 5.121 3.125 4.5 3.125C3.878 3.125 3.375 3.629 3.375 4.25C3.375 4.871 3.878 5.375 4.5 5.375Z" />
                  </svg>
                  COVENTRY
                </a>
                <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener" className="pill-btn">
                  <svg className="location-icon" width="10" height="12" viewBox="0 0 9 10" fill="none">
                    <path stroke="currentColor" strokeWidth="1.2" d="M4.5 9.125C4.5 9.125 1.125 6.875 1.125 4.25C1.125 1.864 2.746 0.875 4.5 0.875C6.253 0.875 7.875 1.864 7.875 4.25C7.875 6.875 4.5 9.125 4.5 9.125Z" />
                    <path stroke="currentColor" strokeWidth="1.1" d="M4.5 5.375C5.121 5.375 5.625 4.871 5.625 4.25C5.625 3.629 5.121 3.125 4.5 3.125C3.878 3.125 3.375 3.629 3.375 4.25C3.375 4.871 3.878 5.375 4.5 5.375Z" />
                  </svg>
                  KOCHI
                </a>
              </div>
              <div className="pill-divider"></div>
              <a href="mailto:hello@wecascon.com" className="pill-email">hello@wecascon.com</a>
            </div>
          </div>
        </section>

        {/* ============ ABOUT STATEMENT ============ */}
        <section className="about-statement" id="about-statement">
          <div className="container">
            <h2 className="statement-text" ref={statementRef}>
              We&apos;re building Cascon to be the agency <strong>that actually ships</strong>, Shopify stores and AI media done properly.
            </h2>
            <Link href="/about" className="btn-morph" aria-label="About us">
              <span className="btn-text">About us</span>
              <span className="btn-circle-bg"></span>
              <span className="btn-icon">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                </svg>
              </span>
            </Link>
          </div>
        </section>

        {/* ============ CASE STUDIES GRID ============ */}
        <section className="cases-grid work-grid-section" id="cases">
          <div className="container">
            <div className="work-grid-row equal-3">
              <CaseCard href="https://bagus.in" image="/bagus_testi.jpg" alt="Bagus" name="Bagus" desc="Store build, AI photography, and SEO content for a home decor brand." tags={['SHOPIFY', 'AI PHOTOGRAPHY', 'CONTENT', 'SEO & AEO']} />
              <CaseCard href="https://myrewise.shop" image="/rewise_testi.jpg" alt="Rewise" name="Rewise" desc="AI product photography and content library for a wellness brand." tags={['SHOPIFY', 'AI PHOTOGRAPHY', 'CONTENT', 'CRO']} />
              <CaseCard href="https://thereborncompany.com" image="/reborn_testi.jpg" alt="Reborn Co" name="Reborn Co" desc="Shopify store build and conversion optimization for a streetwear label." tags={['SHOPIFY', 'CRO']} />
              <CaseCard href="https://mycarsupply.shop" image="/carsupply_testi.jpg" alt="Car Supply" name="Car Supply" desc="Store build, AI media, and SEO for an automotive accessories brand." tags={['SHOPIFY', 'AI MEDIA', 'CRO', 'SEO & AEO']} />
              <CaseCard href="https://thevibezon.com" image="/vibezon_testi.jpg" alt="Vibezon" name="Vibezon" desc="Full Shopify rebuild and CRO overhaul for a men's fashion brand." tags={['SHOPIFY', 'AI MEDIA', 'CRO']} />
              <CaseCard href="https://myhanbee.myshopify.com" image="/hanbee_testi.jpg" alt="Hanbee" name="Hanbee" desc="Shopify store build and AI product photography for a kids fashion brand." tags={['SHOPIFY', 'AI PHOTOGRAPHY']} />
            </div>
            <div className="cases-cta">
              <Link href="/work" className="btn-morph" aria-label="See All Work">
                <span className="btn-text">See All Work</span>
                <span className="btn-circle-bg"></span>
                <span className="btn-icon">
                  <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                    <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ============ CLIENTS MARQUEE ============ */}
        <section className="clients-section" id="clients">
          <div className="container--left">
            <h2 className="clients-headline">We work with brands building and scaling their business, including:</h2>
          </div>
          <div className="clients-marquee-wrapper">
            <div className="clients-marquee">
              <div className="marquee-track">
                {['Vibezon', 'Bagus', 'Car Supply', 'Hanbee', 'Reborn Co', 'Rewise', 'Pinoy Grocers', 'Mehndi Online', 'Jerso', 'Clipston Elevators', 'Clipston Engineering', 'Benair HVAC', 'Pureline Fiberglass', 'Antigravuty', 'Vibezon', 'Bagus', 'Car Supply', 'Hanbee', 'Reborn Co', 'Rewise', 'Pinoy Grocers', 'Mehndi Online', 'Jerso', 'Clipston Elevators', 'Clipston Engineering', 'Benair HVAC', 'Pureline Fiberglass', 'Antigravuty'].map((name, i) => (
                  <span key={i} className="client-name">{name}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="container--left">
            <Link href="/clients" className="clients-cta-link" aria-label="Our clients">
              <span className="cta-text">Our clients</span>
              <span className="cta-circle-btn">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                </svg>
              </span>
            </Link>
          </div>
        </section>

        {/* ============ TESTIMONIALS ============ */}
        <TestimonialSlider />

        {/* ============ SERVICES ============ */}
        <section className="services-section" id="services">
          <div className="container">
            <div className="services-intro">
              <h2>We build Shopify stores and AI media that actually perform.</h2>
              <p>Because it makes sense to offer them together. Less coordination for you, more focus for us. Our clients get better results because we control the full output — store, creative, and growth.</p>
            </div>
            <div className="services-header">
              <h3 className="services-label">SERVICES</h3>
            </div>
            <div className="services-grid">
              <ServiceLink href="/services#shopify" name="Shopify Development &amp; CRO" />
              <ServiceLink href="/services#aimedia" name="AI Media Production" />
              <ServiceLink href="/services#performance-marketing" name="Performance Marketing" />
              <ServiceLink href="/services#automation" name="Automation &amp; Workflows" />
              <ServiceLink href="/services#seo-aeo" name="SEO &amp; AEO" />
            </div>
            <div className="services-cta">
              <Link href="/services" className="btn-morph" aria-label="All services">
                <span className="btn-text">All services</span>
                <span className="btn-circle-bg"></span>
                <span className="btn-icon">
                  <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                    <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ============ LOCATIONS ============ */}
        <section className="locations-section" id="locations">
          <div className="container">
            <h2 className="locations-heading">You can work with Cascon from here. And here. And here. And here. And here.</h2>
            <p className="locations-sub">We work across time zones and markets, usually where the work needs to happen.</p>
            <Link href="/cascon" className="btn-morph" aria-label="Read more">
              <span className="btn-text">Read more</span>
              <span className="btn-circle-bg"></span>
              <span className="btn-icon">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path stroke="currentColor" strokeWidth="1.2" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
                </svg>
              </span>
            </Link>
          </div>
          <div className="locations-map">
            <div className="map-dots-animation"></div>
          </div>
        </section>

        {/* ============ CAREERS CTA ============ */}
        <section className="careers-cta-section" id="careers-cta">
          <div className="container">
            <div className="careers-card">
              <div className="careers-card__content">
                <span className="careers-badge">Open position</span>
                <h3>Growth Operator</h3>
              </div>
              <div className="careers-card__links">
                <Link href="/work" className="footer-quick-link">Work</Link>
                <Link href="/clients" className="footer-quick-link">Clients</Link>
                <Link href="/about" className="footer-quick-link">About us</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ COLLABORATION CTA ============ */}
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

      <Footer variant="home" />
    </PageTransition>
  );
}

function CaseCard({ href, image, alt, name, desc, tags }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="work-card" data-cursor="View">
      <div className="work-card-image">
        <img src={image} alt={alt} loading="lazy" />
      </div>
      <div className="work-card-info">
        <h3 className="work-client">{name}</h3>
        <p className="work-desc">{desc}</p>
        <div className="work-tags-wrapper">
          {tags.map((tag, i) => (
            <span key={i} className="card-tag">{tag}</span>
          ))}
        </div>
      </div>
    </a>
  );
}

function ServiceLink({ href, name }) {
  return (
    <Link href={href} className="service-card">
      <span className="service-name">{name}</span>
      <svg className="service-arrow" width="12" height="9" viewBox="0 0 12 9" fill="none">
        <path stroke="currentColor" d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45" />
      </svg>
    </Link>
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
