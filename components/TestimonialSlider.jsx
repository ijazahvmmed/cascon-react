'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const testimonials = [
  {
    image: '/vibezon_testi.jpg',
    imageAlt: 'Vibezon',
    quote:
      '"Cascon rebuilt our Shopify store from scratch and the difference in conversion was immediate. Clean, fast, and built to sell."',
    name: 'FOUNDER,',
    title: "VIBEZON — MEN'S FASHION, INDIA",
    cta: 'Read full case',
  },
  {
    image: '/rewise_testi.jpg',
    imageAlt: 'Rewise',
    quote:
      '"The AI product photography Cascon produced for Rewise looked better than anything we\'d shot in a studio. Delivered in days, not weeks."',
    name: 'FOUNDER,',
    title: 'REWISE — WELLNESS, INDIA',
    cta: 'Read full case',
  },
  {
    image: '/carsupply_testi.jpg',
    imageAlt: 'Car Supply',
    quote:
      '"From store build to SEO — Cascon handled everything and we started ranking within weeks. Exactly the partner we needed."',
    name: 'FOUNDER,',
    title: 'CAR SUPPLY — AUTOMOTIVE ACCESSORIES, INDIA',
    cta: 'Read full case',
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const contentRef = useRef(null);

  const goTo = (index) => {
    if (index === current) return;
    const next = ((index % testimonials.length) + testimonials.length) % testimonials.length;

    // Animate out current content, then switch
    if (contentRef.current) {
      const activeSlide = contentRef.current.querySelector('.testimonial-slide-content.active');
      if (activeSlide) {
        gsap.to(activeSlide, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            setCurrent(next);
          },
        });
      } else {
        setCurrent(next);
      }
    } else {
      setCurrent(next);
    }
  };

  useEffect(() => {
    // Animate in new content
    if (contentRef.current) {
      const activeSlide = contentRef.current.querySelector('.testimonial-slide-content.active');
      if (activeSlide) {
        gsap.fromTo(activeSlide, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      }
    }
  }, [current]);

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonial-left">
          <div className="testimonial-image-track">
            {testimonials.map((t, i) => (
              <img
                key={i}
                src={t.image}
                alt={t.imageAlt}
                className={i === current ? 'active' : ''}
                data-slide={i}
              />
            ))}
          </div>
          <div className="testimonial-nav-pill">
            <button className="nav-arrow prev" onClick={() => goTo(current - 1)}>
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path d="M5.5 1L1.5 5L5.5 9" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 5L1.5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <span className="testimonial-counter">
              {current + 1}/{testimonials.length}
            </span>
            <button className="nav-arrow next" onClick={() => goTo(current + 1)}>
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path d="M6.5 1L10.5 5L6.5 9" stroke="currentColor" strokeWidth="1.5" />
                <path d="M1 5L10.5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonial-right">
          <div className="testimonial-slides-wrapper" ref={contentRef}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`testimonial-slide-content${i === current ? ' active' : ''}`}
                data-slide={i}
              >
                <p className="testimonial-quote">{t.quote}</p>
                <div className="testimonial-attribution">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-title">{t.title}</span>
                </div>
                <a
                  href="https://cal.com/cascon-haw2fz/15min"
                  target="_blank"
                  rel="noopener"
                  className="testimonial-cta"
                >
                  {t.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
