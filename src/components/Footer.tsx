import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="navbar__logo">
              <div className="navbar__logo-icon">BZ</div>
              <div className="navbar__logo-text"><span>BZconnect</span></div>
            </Link>
            <p className="footer__brand-desc">The world's most powerful free SMS messaging platform. Connect with anyone, anywhere, instantly.</p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">in</a>
              <a href="#" className="footer__social-link" aria-label="GitHub">⌨</a>
              <a href="#" className="footer__social-link" aria-label="Discord">💬</a>
            </div>
          </div>
          <div>
            <div className="footer__heading">Product</div>
            <Link href="/#features" className="footer__link">Features</Link>
            <Link href="/pricing" className="footer__link">Pricing</Link>
            <Link href="/dashboard" className="footer__link">Dashboard</Link>
            <Link href="#" className="footer__link">API Docs</Link>
          </div>
          <div>
            <div className="footer__heading">Company</div>
            <Link href="/about" className="footer__link">About Us</Link>
            <Link href="/contact" className="footer__link">Contact</Link>
            <Link href="#" className="footer__link">Careers</Link>
            <Link href="#" className="footer__link">Blog</Link>
          </div>
          <div>
            <div className="footer__heading">Legal</div>
            <Link href="/terms" className="footer__link">Terms of Service</Link>
            <Link href="/privacy" className="footer__link">Privacy Policy</Link>
            <Link href="#" className="footer__link">Cookie Policy</Link>
          </div>
        </div>
        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} BZconnect. All rights reserved.</span>
          <div className="footer__bottom-links">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
