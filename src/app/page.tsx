'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  useEffect(() => {
    // Scroll animations
    const els = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach(el => observer.observe(el));
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (this: HTMLAnchorElement, e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        if (href?.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Hero lines
    const container = document.getElementById('heroLines');
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 12; i++) {
        const span = document.createElement('span');
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = (3 + Math.random() * 4) + 's';
        span.style.animationDelay = Math.random() * 5 + 's';
        span.style.height = (100 + Math.random() * 200) + 'px';
        span.style.opacity = (0.1 + Math.random() * 0.2).toString();
        container.appendChild(span);
      }
    }
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero__bg-lines" id="heroLines"></div>
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Now Available — Free SMS Worldwide
          </div>
          <h1 className="hero__title">
            Send SMS to Anyone,<br/>
            <span>From Any Number</span>
          </h1>
          <p className="hero__subtitle">
            The most powerful free messaging platform on the web. Send SMS messages to any phone number worldwide with custom sender names — no sign-up, no fees, no limits.
          </p>
          <div className="hero__actions">
            <Link href="/dashboard" className="btn btn--primary btn--large btn--glow">
              🚀 Start Sending — It's Free
            </Link>
            <a href="#features" className="btn btn--secondary btn--large">
              Explore Features
            </a>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <div className="hero__stat-value" id="statMessages">50M+</div>
              <div className="hero__stat-label">Messages Sent</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">200+</div>
              <div className="hero__stat-label">Countries Covered</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">500K+</div>
              <div className="hero__stat-label">Active Users</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">99.9%</div>
              <div className="hero__stat-label">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="section" style={{ padding: '20px 0 60px' }}>
        <div className="container">
          <div className="trusted">
            <span className="trusted__logo">TechCrunch</span>
            <span className="trusted__logo">Forbes</span>
            <span className="trusted__logo">Wired</span>
            <span className="trusted__logo">ProductHunt</span>
            <span className="trusted__logo">VentureBeat</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section section--alt" id="features">
        <div className="container">
          <div className="section__header animate-on-scroll">
            <div className="section__label">Features</div>
            <h2 className="section__title">Everything You Need to <span>Connect</span></h2>
            <p className="section__desc">Packed with enterprise-grade tools, BZconnect gives you everything to manage your SMS communications at scale — completely free.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--blue">✉️</div>
              <h3 className="feature-card__title">Custom Sender ID</h3>
              <p className="feature-card__desc">Send messages using any sender name or number you choose. Your recipient sees the name you set — perfect for business communications.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--purple">🌍</div>
              <h3 className="feature-card__title">Global Coverage</h3>
              <p className="feature-card__desc">Reach anyone, anywhere. Our network spans 200+ countries with direct carrier connections for reliable worldwide delivery.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--cyan">📊</div>
              <h3 className="feature-card__title">Real-Time Analytics</h3>
              <p className="feature-card__desc">Track delivery rates, open rates, and engagement with our comprehensive analytics dashboard. Make data-driven decisions.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--green">⚡</div>
              <h3 className="feature-card__title">Bulk Messaging</h3>
              <p className="feature-card__desc">Send thousands of messages simultaneously with our high-throughput engine. Perfect for marketing campaigns and notifications.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--orange">⏰</div>
              <h3 className="feature-card__title">Scheduled Sending</h3>
              <p className="feature-card__desc">Schedule messages for the perfect time. Set up campaigns in advance and let BZconnect handle the delivery automatically.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-card__icon feature-card__icon--pink">📋</div>
              <h3 className="feature-card__title">Message Templates</h3>
              <p className="feature-card__desc">Save time with reusable templates. Create, customize, and deploy message templates for recurring communication needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section__header animate-on-scroll">
            <div className="section__label">How It Works</div>
            <h2 className="section__title">Send Your First SMS in <span>30 Seconds</span></h2>
            <p className="section__desc">No complex setup. No verification. No credit card required. Just type and send.</p>
          </div>

          <div className="steps">
            <div className="step animate-on-scroll">
              <div className="step__number">1</div>
              <h3 className="step__title">Set Your Sender</h3>
              <p className="step__desc">Choose any sender name or phone number you want the recipient to see.</p>
            </div>
            <div className="step animate-on-scroll">
              <div className="step__number">2</div>
              <h3 className="step__title">Enter Recipient</h3>
              <p className="step__desc">Type the recipient's phone number with country code — we handle the rest.</p>
            </div>
            <div className="step animate-on-scroll">
              <div className="step__number">3</div>
              <h3 className="step__title">Compose Message</h3>
              <p className="step__desc">Write your message using our editor with templates, emoji support, and more.</p>
            </div>
            <div className="step animate-on-scroll">
              <div className="step__number">4</div>
              <h3 className="step__title">Hit Send</h3>
              <p className="step__desc">One click and your message flies across the globe in milliseconds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--alt" id="testimonials">
        <div className="container">
          <div className="section__header animate-on-scroll">
            <div className="section__label">Testimonials</div>
            <h2 className="section__title">Trusted by <span>Thousands</span></h2>
            <p className="section__desc">See what our users have to say about BZconnect.</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card animate-on-scroll">
              <div className="testimonial-card__stars">★★★★★</div>
              <p className="testimonial-card__text">"BZconnect transformed how we handle customer notifications. The custom sender ID feature is a game-changer for our brand identity."</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">SR</div>
                <div>
                  <div className="testimonial-card__name">Sarah Rodriguez</div>
                  <div className="testimonial-card__role">Marketing Director, NovaTech</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card animate-on-scroll">
              <div className="testimonial-card__stars">★★★★★</div>
              <p className="testimonial-card__text">"We switched from an expensive SMS provider and saved thousands monthly. The API integration took less than an hour to implement."</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">JK</div>
                <div>
                  <div className="testimonial-card__name">James Kim</div>
                  <div className="testimonial-card__role">CTO, StartupLab</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card animate-on-scroll">
              <div className="testimonial-card__stars">★★★★★</div>
              <p className="testimonial-card__text">"The bulk messaging feature handles our 100K+ daily notifications flawlessly. Delivery rates are consistently above 99%. Incredible platform."</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">AP</div>
                <div>
                  <div className="testimonial-card__name">Aisha Patel</div>
                  <div className="testimonial-card__role">Head of Operations, GlobalReach</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner animate-on-scroll">
            <h2 className="cta-banner__title">Ready to Start Sending?</h2>
            <p className="cta-banner__desc">Join 500,000+ users who trust BZconnect for their messaging needs. No credit card required.</p>
            <Link href="/dashboard" className="btn btn--primary btn--large btn--glow" style={{ position: 'relative' }}>
              🚀 Get Started for Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
