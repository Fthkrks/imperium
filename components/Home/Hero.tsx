import React from 'react'
import { useSiteData } from '../SiteDataContext';

function Hero() {
  const { contact: contactData } = useSiteData();

  return (
    <>
      <section className="hero" id="hero">
        <div className="hero-bg">
          <img alt="Professional Appliance Repair Technician" className="hero-bg-photo" src="https://images.pexels.com/photos/31718639/pexels-photo-31718639.jpeg?auto=compress&cs=tinysrgb&w=1600" fetchPriority="high" />
          <div className="hero-bg-overlay" />
          <div className="grid-pattern" />
          <div className="diagonal-blue" />
          <div className="diagonal-orange" />
        </div>
        <div className="container hero-content">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-badge">
                <span className="pulse-dot">
                  <span className="ping" />
                  <span className="dot" />
                </span>
                Available for Same-Day Service
              </div>
              <h1>
                Fast, Reliable <br />
                <span className="text-blue">Appliance Repair</span> <br />
                in Houston, TX
              </h1>
              <p className="hero-description">
                Licensed technicians repair refrigerators, washers, ovens and luxury brands like Wolf and Sub-Zero across
                Houston, often the same day. You approve the price before any work starts.
              </p>
              <div className="hero-buttons">
                <a className="btn-primary hero-cta-main open-form-trigger" href="#">
                  Book Online: $51
                  <svg fill="none" height={20} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg">
                    <line x1={5} x2={19} y1={12} y2={12} />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a className="btn-secondary" href={contactData?.phoneHref}>
                  Call {contactData?.phone}
                </a>
              </div>
              <div className="trust-badges">
                <div className="trust-badge">
                  <div className="icon">
                    <svg fill="none" height={20} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg"><circle cx={12} cy={12} r={10} /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <span>Same Day Service</span>
                </div>
                <div className="trust-badge">
                  <div className="icon">
                    <svg fill="none" height={20} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  </div>
                  <span>90/30-Day Warranty</span>
                </div>
                <div className="trust-badge">
                  <div className="icon">
                    <svg fill="none" height={20} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" /></svg>
                  </div>
                  <span>Licensed &amp; Insured</span>
                </div>
                <div className="trust-badge">
                  <div className="icon">
                    <svg fill="none" height={20} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg"><path d="M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z" /></svg>
                  </div>
                  <span>Luxury Brand Specialists</span>
                </div>
              </div>
            </div>
            <aside className="hero-book-card" aria-label="Quick booking">
              <span className="hbc-badge">40% OFF ONLINE</span>
              <h2 className="hbc-title">Book Your Repair</h2>
              <p className="hbc-price">
                Service fee <s>$85</s> <strong>$51</strong>
              </p>
              <p className="hbc-label">What needs fixing?</p>
              <div className="hbc-options">
                {["Refrigerator", "Washer", "Dryer", "Oven / Range", "Dishwasher", "Other"].map((item) => (
                  <a className="hbc-option open-form-trigger" href="#" key={item}>
                    {item}
                  </a>
                ))}
              </div>
              <a className="hbc-submit open-form-trigger" href="#">
                Book Online Now
              </a>
              <div className="hbc-call">
                <span>Prefer to talk?</span>
                <a href={contactData?.phoneHref}>{contactData?.phone}</a>
              </div>
              <p className="hbc-hours">Mon–Fri 8am–8pm · Sat 8am–5pm</p>
            </aside>
          </div>
        </div>
        <div className="hero-bottom-clip" />
      </section>
    </>
  )
}

export default Hero