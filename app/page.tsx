'use client';

import { useState, FormEvent } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
          <circle cx="16" cy="10" r="3" fill="currentColor"/>
          <circle cx="10" cy="20" r="3" fill="currentColor"/>
          <circle cx="22" cy="20" r="3" fill="currentColor"/>
          <line x1="16" y1="13" x2="10" y2="17" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="13" x2="22" y2="17" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Partner Networking Events',
      description: 'Monthly cocktail receptions, speed networking sessions, and workshops designed to forge meaningful business connections across the GTA.',
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 4L20 12L28 13.5L22 19.5L23.5 28L16 24L8.5 28L10 19.5L4 13.5L12 12L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Referral Programs',
      description: 'Structured referral pathways that reward partners for introducing qualified leads, creating a compounding network effect for all participants.',
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="8" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 13H28" stroke="currentColor" strokeWidth="2"/>
          <circle cx="8" cy="10.5" r="1" fill="currentColor"/>
          <circle cx="12" cy="10.5" r="1" fill="currentColor"/>
          <circle cx="16" cy="10.5" r="1" fill="currentColor"/>
        </svg>
      ),
      title: 'Sponsorship Opportunities',
      description: 'Tailored sponsorship packages from Title to Silver tiers, providing targeted brand exposure to your ideal B2B audience.',
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 26L16 6L26 26H6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <line x1="10" y1="20" x2="22" y2="20" stroke="currentColor" strokeWidth="2"/>
          <line x1="13" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Event Strategy',
      description: 'End-to-end event planning and execution, from concept to cleanup. Hybrid formats available for maximum reach and engagement.',
    },
  ];

  const partnerTiers = [
    {
      name: 'Platinum',
      price: 'Custom',
      color: '#8B9AAE',
      features: [
        'Featured keynote speaking slot',
        'Exclusive VIP networking dinner',
        'Logo placement on all materials',
        'Premium table at every event',
        'Dedicated account manager',
        'Social media spotlight campaign',
      ],
    },
    {
      name: 'Gold',
      price: 'Contact Us',
      color: '#F5A623',
      features: [
        'Workshop presentation opportunity',
        'Priority networking introductions',
        'Logo on event signage',
        'Reserved seating (6 seats)',
        'Quarterly business intel reports',
        'Website directory listing',
      ],
    },
    {
      name: 'Silver',
      price: 'Contact Us',
      color: '#0B1F4B',
      features: [
        'Attend all monthly events',
        'Business card in attendee bag',
        'Logo on event webpage',
        'Reserved seating (2 seats)',
        'Email newsletter feature',
        'Post-event lead list',
      ],
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Connect',
      description: 'Join our ecosystem of business professionals. Attend an event, meet potential partners, and discover opportunities that align with your goals.',
    },
    {
      number: '02',
      title: 'Collaborate',
      description: 'Build relationships through structured networking. Share expertise, explore partnerships, and co-create value that neither party could achieve alone.',
    },
    {
      number: '03',
      title: 'Grow',
      description: 'Watch your business expand through referrals, sponsorships, and collaborative ventures. Success compounds when partners lift each other.',
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className="container">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4L32 12V28L20 36L8 28V12L20 4Z" fill="#FF6B4A"/>
                <circle cx="20" cy="14" r="4" fill="#0B1F4B"/>
                <circle cx="14" cy="24" r="3" fill="#0B1F4B"/>
                <circle cx="26" cy="24" r="3" fill="#0B1F4B"/>
                <line x1="20" y1="18" x2="14" y2="21" stroke="#0B1F4B" strokeWidth="2"/>
                <line x1="20" y1="18" x2="26" y2="21" stroke="#0B1F4B" strokeWidth="2"/>
              </svg>
              <span className={styles.logoText}>VEST Partners</span>
            </div>
          </nav>

          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>Vision • Excellence • Synergy • Transformation</div>
            <h1 className={styles.heroTitle}>
              Where Business Partners
              <br />
              <span className="text-accent">Connect & Grow</span>
            </h1>
            <p className={styles.heroSubtitle}>
              We build smarter ecosystems for business partners — connecting them to strategize, collaborate, and deliver exceptional events that drive real growth.
            </p>
            <div className={styles.heroCta}>
              <button onClick={scrollToContact} className="btn btn-primary">
                Partner With Us
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <a href="#services" className="btn btn-outline">Explore Services</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`section ${styles.about}`}>
        <div className="container">
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <h2 className={`section-title ${styles.textLeft}`}>About VEST Partners</h2>
              <p className={styles.aboutDescription}>
                VEST Partners was founded on a simple belief: business growth accelerates when partners work together. We orchestrate premium networking experiences that go beyond business cards — creating ecosystems where strategic relationships flourish.
              </p>
              <p className={styles.aboutDescription}>
                Our monthly events in the Mississauga and GTA area bring together ambitious professionals across industries. From intimate cocktail receptions to dynamic speed networking sessions and hands-on workshops, every format is designed to maximize meaningful connections.
              </p>
              <div className={styles.aboutStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>200+</span>
                  <span className={styles.statLabel}>Active Partners</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>12</span>
                  <span className={styles.statLabel}>Events Per Year</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>Partnerships Formed</span>
                </div>
              </div>
            </div>
            <div className={styles.aboutVisual}>
              <div className={styles.aboutCard}>
                <div className={styles.aboutCardInner}>
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="35" stroke="#FF6B4A" strokeWidth="3"/>
                    <circle cx="40" cy="25" r="8" fill="#FF6B4A"/>
                    <circle cx="25" cy="50" r="6" fill="#F5A623"/>
                    <circle cx="55" cy="50" r="6" fill="#F5A623"/>
                    <circle cx="40" cy="55" r="5" fill="#0B1F4B"/>
                    <line x1="40" y1="33" x2="40" y2="50" stroke="#0B1F4B" strokeWidth="2"/>
                    <line x1="33" y1="46" x2="25" y2="44" stroke="#0B1F4B" strokeWidth="2"/>
                    <line x1="47" y1="46" x2="55" y2="44" stroke="#0B1F4B" strokeWidth="2"/>
                  </svg>
                  <h3>Connected Ecosystem</h3>
                  <p>Every partner strengthens the network for everyone else.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`section ${styles.services}`}>
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions designed to connect, support, and grow your business through strategic partnerships.
          </p>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Tiers Section */}
      <section id="pricing" className={`section ${styles.pricing}`}>
        <div className="container">
          <h2 className="section-title">Partner Tiers</h2>
          <p className="section-subtitle">
            Choose the partnership level that aligns with your business objectives and budget.
          </p>
          <div className={styles.pricingGrid}>
            {partnerTiers.map((tier, index) => (
              <div key={index} className={styles.pricingCard} style={{ borderColor: tier.color }}>
                <div className={styles.pricingHeader} style={{ backgroundColor: tier.color }}>
                  <h3 className={styles.tierName}>{tier.name}</h3>
                  <div className={styles.tierPrice}>{tier.price}</div>
                </div>
                <ul className={styles.tierFeatures}>
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className={styles.tierFeature}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="10" cy="10" r="9" stroke="#FF6B4A" strokeWidth="1.5"/>
                        <path d="M6 10L9 13L14 7" stroke="#FF6B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button onClick={scrollToContact} className="btn btn-primary" style={{ width: 'calc(100% - 48px)', margin: '0 24px 24px' }}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className={`section ${styles.process}`}>
        <div className="container">
          <h2 className={`section-title ${styles.processTitle}`}>How It Works</h2>
          <p className={`section-subtitle ${styles.processSubtitle}`}>
            A proven framework for building meaningful business partnerships.
          </p>
          <div className={styles.processGrid}>
            {processSteps.map((step, index) => (
              <div key={index} className={styles.processCard}>
                <div className={styles.processNumber}>{step.number}</div>
                <h3 className={styles.processName}>{step.title}</h3>
                <p className={styles.processDescription}>{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className={styles.processArrow}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`section ${styles.contact}`}>
        <div className="container">
          <div className={styles.contactWrapper}>
            <div className={styles.contactInfo}>
              <h2 className={`section-title ${styles.textLeft}`}>Partner With Us</h2>
              <p className={styles.contactDescription}>
                Ready to join a network of ambitious business professionals? Fill out the form and we will be in touch within 24 hours to discuss how VEST Partners can support your growth.
              </p>
              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" stroke="#FF6B4A" strokeWidth="2"/>
                  </svg>
                  <span>Mississauga & Greater Toronto Area</span>
                </div>
                <div className={styles.contactItem}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="#FF6B4A" strokeWidth="2"/>
                    <path d="M2 8L12 14L22 8" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>hello@vestpartners.ca</span>
                </div>
              </div>
            </div>
            <div className={styles.contactFormWrapper}>
              {isSubmitted ? (
                <div className={styles.successMessage}>
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="#FF6B4A" strokeWidth="3"/>
                    <path d="M20 32L28 40L44 24" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3>Thank You!</h3>
                  <p>We will be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.contactForm}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="Sarah Mitchell"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder="sarah@company.com"
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="company">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                      placeholder="Mitchell Consulting Group"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={4}
                      placeholder="Tell us about your business and partnership goals..."
                    ></textarea>
                  </div>
                  <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                    Submit Inquiry
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4L32 12V28L20 36L8 28V12L20 4Z" fill="#FF6B4A"/>
                <circle cx="20" cy="14" r="4" fill="#0B1F4B"/>
                <circle cx="14" cy="24" r="3" fill="#0B1F4B"/>
                <circle cx="26" cy="24" r="3" fill="#0B1F4B"/>
                <line x1="20" y1="18" x2="14" y2="21" stroke="#0B1F4B" strokeWidth="2"/>
                <line x1="20" y1="18" x2="26" y2="21" stroke="#0B1F4B" strokeWidth="2"/>
              </svg>
              <span>VEST Partners</span>
            </div>
            <p className={styles.footerTagline}>Vision • Excellence • Synergy • Transformation</p>
            <p className={styles.footerCopy}>© 2024 VEST Partners. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}