'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), idx * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
  }, []);

  return (
    <>
      <Navbar />
      <section className="about-hero" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div className="section__label animate-on-scroll">Pricing</div>
          <h1 className="about-hero__title animate-on-scroll">Plans That Scale <span>With You</span></h1>
          <p className="about-hero__desc animate-on-scroll">Start free. No credit card required. Upgrade when you're ready.</p>

          <div className="animate-on-scroll" style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Monthly</span>
            <label style={{ position: 'relative', display: 'inline-block', width: '52px', height: '28px', cursor: 'pointer' }}>
              <input type="checkbox" style={{ opacity: 0, width: 0, height: 0 }} checked={isAnnual} onChange={() => setIsAnnual(!isAnnual)} />
              <span style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--bg-card)', border: `1px solid ${isAnnual ? 'var(--accent-blue)' : 'var(--border-light)'}`, borderRadius: '14px', transition: 'all 0.3s' }}></span>
              <span style={{ position: 'absolute', top: '3px', left: '3px', width: '22px', height: '22px', background: 'var(--gradient-primary)', borderRadius: '50%', transition: 'transform 0.3s', transform: isAnnual ? 'translateX(24px)' : 'translateX(0)' }}></span>
            </label>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Annual <span style={{ color: 'var(--accent-green)', fontWeight: 700, fontSize: '0.78rem' }}>Save 20%</span></span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="pricing-grid" style={{ maxWidth: '1100px' }}>
            <div className="pricing-card animate-on-scroll">
              <div className="pricing-card__name">Free</div>
              <div className="pricing-card__price">$0 <span>/ month</span></div>
              <div className="pricing-card__desc">For individuals getting started</div>
              <div className="pricing-card__features">
                <div className="pricing-card__feature">100 SMS per day</div>
                <div className="pricing-card__feature">Custom Sender Name</div>
                <div className="pricing-card__feature">200+ Countries</div>
                <div className="pricing-card__feature">Basic Analytics</div>
              </div>
              <Link href="/dashboard" className="btn btn--secondary" style={{ width: '100%' }}>Get Started Free</Link>
            </div>

            <div className="pricing-card pricing-card--featured animate-on-scroll">
              <div className="pricing-card__badge">Most Popular</div>
              <div className="pricing-card__name">Pro</div>
              <div className="pricing-card__price">${isAnnual ? '23' : '29'} <span>/ month</span></div>
              <div className="pricing-card__desc">For growing businesses</div>
              <div className="pricing-card__features">
                <div className="pricing-card__feature">Unlimited SMS</div>
                <div className="pricing-card__feature">Custom Sender Name & Number</div>
                <div className="pricing-card__feature">Advanced Analytics</div>
                <div className="pricing-card__feature">Scheduled Messaging</div>
                <div className="pricing-card__feature">REST API Access</div>
              </div>
              <Link href="/dashboard" className="btn btn--primary" style={{ width: '100%' }}>Start 14-Day Free Trial</Link>
            </div>

            <div className="pricing-card animate-on-scroll">
              <div className="pricing-card__name">Enterprise</div>
              <div className="pricing-card__price">Custom</div>
              <div className="pricing-card__desc">For large-scale operations</div>
              <div className="pricing-card__features">
                <div className="pricing-card__feature">Volume-Based Pricing</div>
                <div className="pricing-card__feature">Dedicated Account Manager</div>
                <div className="pricing-card__feature">99.99% SLA Guarantee</div>
                <div className="pricing-card__feature">SSO & Advanced Security</div>
                <div className="pricing-card__feature">Dedicated IP & Short Codes</div>
              </div>
              <Link href="/contact" className="btn btn--secondary" style={{ width: '100%' }}>Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
