'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import PageTransition from '@/components/PageTransition';
import CustomCursor from '@/components/CustomCursor';
import Footer from '@/components/Footer';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'shopify', label: 'Shopify' },
  { value: 'ai-media', label: 'AI Media' },
  { value: 'cro', label: 'CRO' },
  { value: 'performance-marketing', label: 'Performance Marketing' },
  { value: 'seo-aeo', label: 'SEO & AEO' },
];

const workCards = [
  { href: 'https://www.thevibezon.com/', tags: 'shopify,ai-media,cro', image: '/vibezon_testi.jpg', alt: 'Vibezon', name: 'Vibezon', desc: "Full Shopify rebuild and CRO overhaul for a men's fashion brand.", cardTags: ['SHOPIFY', 'AI MEDIA', 'CRO'] },
  { href: 'https://myrewise.shop/', tags: 'shopify,ai-photography,content,cro', image: '/rewise_testi.jpg', alt: 'Rewise', name: 'Rewise', desc: 'AI product photography and content library for a wellness brand.', cardTags: ['SHOPIFY', 'AI PHOTOGRAPHY', 'CONTENT', 'CRO'] },
  { href: 'https://thereborncompany.com/', tags: 'shopify,cro', image: '/reborn_testi.jpg', alt: 'Reborn Co', name: 'Reborn Co', desc: 'Shopify store build and conversion optimization for a streetwear label.', cardTags: ['SHOPIFY', 'CRO'] },
];

const workCards2 = [
  { href: 'https://mycarsupply.shop/', tags: 'shopify,ai-media,cro,seo-aeo', image: '/carsupply_testi.jpg', alt: 'Car Supply', name: 'Car Supply', desc: 'Store build, AI media, and SEO for an automotive accessories brand.', cardTags: ['SHOPIFY', 'AI MEDIA', 'CRO', 'SEO & AEO'] },
  { href: 'https://myhanbee.myshopify.com/', tags: 'shopify,ai-photography', image: '/hanbee_testi.jpg', alt: 'Hanbee', name: 'Hanbee', desc: 'Shopify store build and AI product photography for a kids fashion brand.', cardTags: ['SHOPIFY', 'AI PHOTOGRAPHY'] },
];

export default function WorkPageClient() {
  const [activeFilter, setActiveFilter] = useState('all');
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      splitTextToChars(heroRef.current);
      const chars = heroRef.current.querySelectorAll('.char');
      gsap.fromTo(chars, { autoAlpha: 0, filter: 'blur(12px)', y: 10 }, { autoAlpha: 1, filter: 'blur(0px)', y: 0, duration: 1.2, stagger: 0.02, ease: 'power2.out' });
    }
    return () => gsap.killTweensOf('*');
  }, []);

  const handleFilter = (value) => {
    setActiveFilter(value);
  };

  const isVisible = (tags) => {
    if (activeFilter === 'all') return true;
    return tags.split(',').map(t => t.trim()).includes(activeFilter);
  };

  return (
    <PageTransition>
      <CustomCursor />
      <div className="work-hero-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main id="main">
        <section className="work-hero-section">
          <div className="container">
            <h1 className="work-hero-title" ref={heroRef} data-scroll-reveal>We build. We grow.</h1>
            <p className="work-hero-subline">These are some of the projects we&apos;re most proud of. Each one built around a real problem, a real brand, and a real outcome.</p>
            <div className="work-filters-wrapper">
              <div className="work-filters">
                {filters.map((f) => (
                  <button key={f.value} className={`work-filter-btn${activeFilter === f.value ? ' active' : ''}`} data-filter={f.value} onClick={() => handleFilter(f.value)}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work-grid-section">
          <div className="container">
            <div className="work-grid-row equal-3">
              {workCards.map((card, i) => (
                <a key={i} href={card.href} className="work-card" data-tags={card.tags} data-cursor="View" target="_blank" rel="noopener" style={{ display: isVisible(card.tags) ? '' : 'none' }}>
                  <div className="work-card-image"><img src={card.image} alt={card.alt} loading="lazy" /></div>
                  <div className="work-card-info">
                    <h3 className="work-client">{card.name}</h3>
                    <p className="work-desc">{card.desc}</p>
                    <div className="work-tags-wrapper">{card.cardTags.map((t, j) => <span key={j} className="card-tag">{t}</span>)}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="work-breakout" data-tags="shopify,ai-photography,content,seo-aeo" style={{ display: isVisible('shopify,ai-photography,content,seo-aeo') ? '' : 'none' }}>
              <div className="work-breakout-content">
                <h2 className="breakout-client">Bagus</h2>
                <p className="breakout-desc">We built and optimized the Shopify store for Bagus — a Vietnamese artisan home decor brand — and produced AI photography and SEO content that helped them rank and convert.</p>
                <div className="breakout-meta">
                  <div className="work-tags-wrapper">
                    <span className="card-tag">SHOPIFY</span>
                    <span className="card-tag">AI PHOTOGRAPHY</span>
                    <span className="card-tag">CONTENT</span>
                    <span className="card-tag">SEO &amp; AEO</span>
                  </div>
                </div>
                <a href="https://www.bagus.in/" className="breakout-cta" target="_blank" rel="noopener">View project →</a>
              </div>
              <div className="work-breakout-image">
                <img src="/bagus_testi.jpg" alt="Bagus" loading="lazy" />
              </div>
            </div>

            <div className="work-grid-row equal-3">
              {workCards2.map((card, i) => (
                <a key={i} href={card.href} className="work-card" data-tags={card.tags} data-cursor="View" target="_blank" rel="noopener" style={{ display: isVisible(card.tags) ? '' : 'none' }}>
                  <div className="work-card-image"><img src={card.image} alt={card.alt} loading="lazy" /></div>
                  <div className="work-card-info">
                    <h3 className="work-client">{card.name}</h3>
                    <p className="work-desc">{card.desc}</p>
                    <div className="work-tags-wrapper">{card.cardTags.map((t, j) => <span key={j} className="card-tag">{t}</span>)}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="more-work-section">
          <div className="container">
            <div className="more-work-header">
              <h2>More work examples</h2>
              <p>Smaller engagements, experiments, and one-off projects.</p>
            </div>
            <div className="more-work-grid">
              <div className="more-work-col">
                <MoreWorkItem client="Pinoy Grocers" desc="Shopify ecommerce store for a Filipino grocery brand." tags="SHOPIFY · CRO" country="QATAR" />
                <MoreWorkItem client="Mehndi Online" desc="Shopify store build for an Indian mehndi and bridal accessories brand." tags="SHOPIFY · CRO" country="INDIA" />
              </div>
              <div className="more-work-col">
                <MoreWorkItem client="Jerso" desc="Shopify football jersey store targeting Indian football fans." tags="SHOPIFY · CRO" country="INDIA" />
                <MoreWorkItem client="Clipston Elevators" desc="Performance marketing and AI video ad campaign." tags="META ADS · AI MEDIA" country="UAE" />
              </div>
              <div className="more-work-col">
                <MoreWorkItem client="Clipston Engineering" desc="Performance marketing for a UAE engineering and construction brand." tags="META ADS" country="UAE" />
                <MoreWorkItem client="Benair HVAC" desc="Performance marketing and social media for a UAE HVAC brand." tags="META ADS · CONTENT" country="UAE" />
              </div>
              <div className="more-work-col">
                <MoreWorkItem client="Pureline Fiberglass" desc="Performance marketing for a UAE fiberglass tank manufacturer." tags="META ADS" country="UAE" />
                <MoreWorkItem client="Antigravuty" desc="WhatsApp automation webhook build." tags="AUTOMATION" country="INDIA" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}

function MoreWorkItem({ client, desc, tags, country }) {
  return (
    <div className="more-work-item">
      <h4 className="mw-client">{client}</h4>
      <p className="mw-desc">{desc}</p>
      <span className="mw-tags">{tags}</span>
      <span className="mw-country">{country}</span>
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
