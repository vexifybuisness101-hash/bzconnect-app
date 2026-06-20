'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link href="/" className="navbar__logo">
          <div className="navbar__logo-icon">BZ</div>
          <div className="navbar__logo-text"><span>BZconnect</span></div>
        </Link>

        <div className={`navbar__links ${mobileMenuOpen ? 'active' : ''}`}>
          <Link href="/" className="navbar__link">Home</Link>
          <Link href="/pricing" className="navbar__link">Pricing</Link>
          <Link href="/about" className="navbar__link">About</Link>
          <Link href="/contact" className="navbar__link">Contact</Link>
        </div>

        <div className="navbar__actions">
          <Link href="/dashboard" className="btn btn--ghost">Log In</Link>
          <Link href="/dashboard" className="btn btn--primary">Get Started Free</Link>
          <button 
            className="mobile-toggle flex" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : '' }} />
            <span style={{ opacity: mobileMenuOpen ? '0' : '1' }} />
            <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : '' }} />
          </button>
        </div>
      </div>
    </nav>
  );
}
