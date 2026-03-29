'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/clients', label: 'Clients' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/cascon', label: 'Cascon & Co.' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isWorkPage = pathname === '/work';
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currS = window.scrollY;
      if (currS > lastScrollY.current && currS > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setScrolled(currS > 500);
      lastScrollY.current = currS;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  const toggleMobile = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  };

  const headerClasses = [
    'site-header',
    scrolled ? 'scrolled' : '',
    hidden ? 'hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Determine body-level data-page attribute for CSS
  const dataPage = isHome ? 'home' : 'interior';
  const bodyClass = isWorkPage ? 'work-page' : '';

  return (
    <>
      {/* Inject data-page attribute via effect */}
      <DataPageSetter dataPage={dataPage} bodyClass={bodyClass} />

      <header className={headerClasses} id="site-header">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Cascon home">
            <Image
              src="/cascon-black.png"
              alt="Cascon"
              width={96}
              height={24}
              className="logo-img logo-black"
              priority
            />
            <Image
              src="/cascon-white.png"
              alt="Cascon"
              width={96}
              height={24}
              className="logo-img logo-white"
              priority
            />
          </Link>
          <nav className="main-nav" id="main-nav">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li
                  key={link.href}
                  className={pathname === link.href ? 'active' : ''}
                >
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <a
              href="https://cal.com/cascon-haw2fz/15min"
              target="_blank"
              rel="noopener"
              className="btn-morph"
              aria-label="Contact"
            >
              <span className="btn-text">Contact</span>
              <span className="btn-circle-bg"></span>
              <span className="btn-icon">
                <svg width="14" height="10" viewBox="0 0 12 9" fill="none">
                  <path
                    stroke="currentColor"
                    strokeWidth="1.2"
                    d="M0 4.45H11M11 4.45L6.926 0.45M11 4.45L6.926 8.45"
                  />
                </svg>
              </span>
            </a>
            <button
              className="menu-toggle"
              id="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={toggleMobile}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div
        className={`mobile-nav-overlay${mobileOpen ? ' active' : ''}`}
        id="mobile-nav-overlay"
      >
        <nav className="mobile-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                  onClick={() => {
                    setMobileOpen(false);
                    document.body.style.overflow = '';
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://cal.com/cascon-haw2fz/15min"
                target="_blank"
                rel="noopener"
                className="mobile-contact"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

function DataPageSetter({ dataPage, bodyClass }) {
  useEffect(() => {
    document.body.setAttribute('data-page', dataPage);
    // Handle work-page class
    if (bodyClass) {
      document.body.classList.add(bodyClass);
    }
    return () => {
      document.body.removeAttribute('data-page');
      if (bodyClass) {
        document.body.classList.remove(bodyClass);
      }
    };
  }, [dataPage, bodyClass]);

  return null;
}
