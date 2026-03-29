import Link from 'next/link';

export default function Footer({ variant = 'interior' }) {
  if (variant === 'home') {
    return <HomeFooter />;
  }
  return <InteriorFooter />;
}

function HomeFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-top">
        <p className="footer-quip">
          They say no one reads the footer. If you&apos;re here, you might as well{' '}
          <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">
            hi
          </a>
          .
        </p>
      </div>
      <div className="footer-main container">
        <div className="footer-addresses">
          <div className="footer-address">
            <h4>COVENTRY</h4>
            <p>Coventry, West Midlands, CV1, UK</p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">
              Contact
            </a>
          </div>
          <div className="footer-address">
            <h4>KOCHI</h4>
            <p>Ernakulam, Kochi, Kerala, India</p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">
              Contact
            </a>
          </div>
        </div>
        <FooterLinksGrid />
      </div>
      <FooterBottom />
    </footer>
  );
}

function InteriorFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-top container">
        <div className="footer-locations">
          <h3>Locations</h3>
          <div className="footer-address">
            <h4>COVENTRY</h4>
            <p>Coventry, West Midlands, CV1, UK</p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">
              Contact
            </a>
          </div>
          <div className="footer-divider" aria-hidden="true"></div>
          <div className="footer-address">
            <h4>KOCHI</h4>
            <p>Ernakulam, Kochi, Kerala, India</p>
            <a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">
              Contact
            </a>
          </div>
        </div>
        <FooterLinksGrid />
      </div>
      <FooterBottom />
    </footer>
  );
}

function FooterLinksGrid() {
  return (
    <div className="footer-links-grid">
      <div className="footer-col">
        <h5>Company</h5>
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/careers">Careers</Link></li>
          <li><a href="https://cal.com/cascon-haw2fz/15min" target="_blank" rel="noopener">Contact</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h5>Work</h5>
        <ul>
          <li><a href="https://www.thevibezon.com/" target="_blank" rel="noopener">Vibezon</a></li>
          <li><a href="https://myrewise.shop/" target="_blank" rel="noopener">Rewise</a></li>
          <li><a href="https://www.bagus.in/" target="_blank" rel="noopener">Bagus</a></li>
          <li><a href="https://mycarsupply.shop/" target="_blank" rel="noopener">Car Supply</a></li>
          <li><a href="https://thereborncompany.com/" target="_blank" rel="noopener">Reborn Co</a></li>
          <li><a href="https://myhanbee.myshopify.com/" target="_blank" rel="noopener">Hanbee</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h5>Clients</h5>
        <ul>
          <li><Link href="/clients#established-brands">Established brands</Link></li>
          <li><Link href="/clients#growing-brands">Growing brands</Link></li>
          <li><Link href="/clients#new-brands">New brands</Link></li>
          <li><Link href="/clients">All clients</Link></li>
        </ul>
      </div>
      <div className="footer-col">
        <h5>Services</h5>
        <ul>
          <li><Link href="/services#collaboration-models">Collaboration models</Link></li>
          <li><Link href="/services#shopify">Shopify</Link></li>
          <li><Link href="/services#ai-media">AI Media</Link></li>
          <li><Link href="/services#performance-marketing">Performance Marketing</Link></li>
          <li><Link href="/services#automation">Automation</Link></li>
          <li><Link href="/services#seo-aeo">SEO &amp; AEO</Link></li>
          <li><Link href="/services#content-strategy">Content Strategy</Link></li>
        </ul>
      </div>
      <div className="footer-col">
        <h5>Cascon &amp; Co.</h5>
        <ul>
          <li><Link href="/cascon">For companies</Link></li>
          <li><Link href="/cascon">For freelancers</Link></li>
          <li><a href="mailto:hello@wecascon.com">hello@wecascon.com</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h5>Social ›</h5>
        <ul>
          <li><a href="https://www.instagram.com/wearecascon" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="https://www.linkedin.com/company/cascon" target="_blank" rel="noopener">LinkedIn</a></li>
        </ul>
      </div>
    </div>
  );
}

function FooterBottom() {
  return (
    <div className="footer-bottom container">
      <div className="footer-emails">
        <a href="mailto:hello@wecascon.com">hello@wecascon.com</a>
        <a href="mailto:hello@wecascon.com">hello@wecascon.com</a>
        <a href="mailto:hello@wecascon.com">hello@wecascon.com</a>
      </div>
      <div className="footer-legal">
        <Link href="/privacy-policy">Privacy policy</Link>
        <a href="#edit-consent">Edit consent</a>
      </div>
      <p className="footer-copy">© 2026 Cascon. All rights reserved.</p>
    </div>
  );
}
