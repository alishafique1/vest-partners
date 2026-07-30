'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import Image from 'next/image';

// Allow CSS custom properties in inline styles
type CSSVars = { [key: `--${string}`]: string | number | undefined };
type CSSProperties = import('react').CSSProperties & CSSVars;

// ─── Scroll reveal ─────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && el.classList.add('in'),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Nav scroll state ───────────────────────────────────────
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
}

// ─── Nav ───────────────────────────────────────────────────
function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const scroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };
  return (
    <>
      <div className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a className="nav-brand" href="#">
            <svg className="nav-logo-mark" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="#F97316" strokeWidth="1.4" opacity=".5"/>
              <path d="M12 28 L20 14 L28 28" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 28 L20 21 L25 28" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity=".7"/>
              <circle cx="20" cy="20" r="2.4" fill="#F97316"/>
            </svg>
            <div>
              <div className="nav-name">Semi <b>Group</b></div>
              <div className="nav-sub">Partner Networking</div>
            </div>
          </a>
          <ul className="nav-links">
            {['About','Services','Pricing','Process','Contact'].map(s => (
              <li key={s}><a href={`#${s.toLowerCase()}`}>{s}</a></li>
            ))}
          </ul>
          <button className="nav-cta" onClick={() => scroll('contact')}>Partner With Us</button>
          <button className="nav-hamburger" onClick={() => setOpen(true)}>
            <span/><span/><span/>
          </button>
        </div>
      </div>
      <div className={`nav-mobile ${open ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setOpen(false)}>&times;</button>
        {['About','Services','Pricing','Process','Contact'].map(s => (
          <a key={s} href={`#${s.toLowerCase()}`} onClick={() => scroll(s.toLowerCase())}>{s}</a>
        ))}
        <button className="nav-cta" onClick={() => scroll('contact')}>Partner With Us</button>
      </div>
    </>
  );
}

// ─── Hero ───────────────────────────────────────────────────
function Hero() {
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section className="hero">
      <div className="hero-bg">
        <Image src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80" alt="Business professionals networking" fill unoptimized style={{objectFit:'cover'}}/>
      </div>
      <div className="container">
        <div className="hero-copy">
          <span className="eyebrow">Mississauga &amp; Greater Toronto Area</span>
          <h1>Where Business Partners <em>Connect &amp; Grow</em></h1>
          <p className="hero-sub">Monthly networking events built for real business relationships. Skip the small talk. Meet the people who move your business forward.</p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scroll('contact')}>Partner With Us</button>
            <button className="btn btn-ghost" onClick={() => scroll('services')}>Explore Services</button>
          </div>
        </div>
      </div>
      {/* Chips */}
      <div className="chip chip-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3" strokeLinecap="round"/></svg>
        Monthly Events
      </div>
      <div className="chip chip-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round"/></svg>
        Real Connections
      </div>
      <div className="chip chip-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Strategic Growth
      </div>
    </section>
  );
}

// ─── Hubs ticker ────────────────────────────────────────────
function HubsTicker() {
  const items = ['Mississauga','Toronto','Brampton','Oakville','Hamilton','Burlington','Richmond Hill','Markham','Etobicoke','Scarborough'];
  const doubled = [...items, ...items];
  return (
    <div className="hubs">
      <div className="hubs-track">
        {doubled.map((city, i) => <span key={i}>{city}</span>)}
      </div>
    </div>
  );
}

// ─── Outcomes ───────────────────────────────────────────────
const outcomes = [
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round"/></svg>, title: 'Curated Rooms', body: 'Every event is curated so the people in the room actually belong there.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3C9 6 9 18 12 21" strokeLinecap="round"/></svg>, title: 'GTA Coverage', body: 'From Mississauga to midtown, our events run where you do business.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Trusted Network', body: 'People come because someone they know told them to come.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 8h16M4 8a2 2 0 0 0 0 4M9 6v4M15 14a2 2 0 0 0 0 4M20 16H4M15 10v4" strokeLinecap="round"/></svg>, title: 'Smart Formats', body: 'Cocktails, speed networking, workshops. Every format has a purpose.' },
];
function Outcomes() {
  const r = useReveal();
  return (
    <div className="outcomes">
      <div className="container">
        <div className="grid" ref={r}>
          {outcomes.map((o, i) => (
            <div key={i} className="oc reveal" style={{'--d':`${i*0.08}s`} as CSSProperties}>
              <div className="oc-icon">{o.icon}</div>
              <h4>{o.title}</h4>
              <p>{o.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── About ──────────────────────────────────────────────────
function About() {
  const r = useReveal();
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="reveal" ref={r}>
            <span className="eyebrow">Our Story</span>
            <h2 className="sec-head-h2">Built From the Ground Up</h2>
            <p className="body">We started Semi Group because business networking had gotten stale. Events packed with people handing out cards and hoping for the best. Connections that never went anywhere.</p>
            <p className="body" style={{marginTop:16}}>We built a different kind of meetup. Smaller rooms, better conversations. People who actually want to talk about what they do and listen to what others are working on. The referrals come from that.</p>
            <ul className="cap-list">
              <li><span className="n">01</span> Show up and meet people who are here for the same reason<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" strokeLinecap="round"/></svg></li>
              <li><span className="n">02</span> Find the people who can actually help your business<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 18V8M10 18V5M16 18v-7M22 18H2" strokeLinecap="round"/></svg></li>
              <li><span className="n">03</span> Keep showing up and watch the network compound<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg></li>
            </ul>
          </div>
          <div className="intro-media reveal" ref={useReveal()}>
            <div className="ph main-ph">
              <Image src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=900&q=80" alt="Professionals networking" fill unoptimized style={{objectFit:'cover',objectPosition:'center top'}}/>
              <span className="ph-cap">Semi Group<b>Real people, real conversations</b></span>
            </div>
            <div className="ph float-ph">
              <Image src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=500&q=80" alt="Business meeting" fill unoptimized style={{objectFit:'cover'}}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ───────────────────────────────────────────────
const services = [
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="2.5"/><circle cx="8" cy="15" r="2"/><circle cx="16" cy="15" r="2"/><path d="M12 10.5v2M10 13.5l-1 1.5M14 13.5l1 1.5" strokeLinecap="round"/></svg>, title: 'Partner Networking Events', body: 'Cocktail receptions, speed networking, and workshops. Every format is designed to cut through the noise and get people talking about what they actually do.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Referral Programs', body: 'A structured system so the deals you send and receive actually close. We track everything and make sure the right people know about your business.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8V6a5 5 0 0 1 10 0v2" strokeLinecap="round"/></svg>, title: 'Sponsorship Packages', body: 'From Title to Silver tier. Get your brand in front of the right room, every single event. No wasted spend on audiences that will never buy from you.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, title: 'Event Planning', body: 'We handle everything. Venue, program, catering, AV, post-event follow-up. You show up and work the room.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, title: 'Partnership Analytics', body: 'See where your referrals are coming from, which events drive the most value, and where your next introduction should come from.' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2a10 10 0 1 0 10 10" strokeLinecap="round"/><path d="M12 2v10l6.5-3.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Lead Intake', body: 'An AI receptionist that captures, qualifies, and routes every lead the moment it comes in. Works while you sleep.' },
];
function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow">What We Do</span>
          <h2>Everything Your Network Needs</h2>
          <p>Not just events. A complete system for building relationships that actually move your business forward.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="svc">
              <span className="idx">0{i+1}</span>
              <div className="svc-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Process ───────────────────────────────────────────────
const processSteps = [
  { num: '01', title: 'Show Up', body: 'Pick an event that fits your schedule. Show up. The rest is already handled.' },
  { num: '02', title: 'Build Relationships', body: 'Talk to people. Find the ones doing interesting work. Figure out where there is overlap.' },
  { num: '03', title: 'Watch It Compound', body: 'Referrals start flowing. Introductions happen. Your network becomes an actual asset.' },
];
function Process() {
  return (
    <section id="process" className="process-section">
      <div className="process-bg-img">
        <Image src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1920&q=70" alt="" fill unoptimized style={{objectFit:'cover'}}/>
      </div>
      <div className="container process-inner">
        <div className="sec-head">
          <span className="eyebrow">How It Works</span>
          <h2 style={{color:'#fff'}}>Three Steps to a Stronger Network</h2>
          <p style={{color:'rgba(255,255,255,.5)'}}>No gimmicks. No complicated systems. Just a better way to meet the people who can actually help your business grow.</p>
        </div>
        <div className="process-grid">
          {processSteps.map((s, i) => (
            <div key={i} className="process-step">
              <div className="process-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tiers ─────────────────────────────────────────────────
const tiers = [
  {
    name: 'Silver', price: '$1,200/yr', featured: false,
    features: ['Access to all monthly events','Listed in the partner directory','Newsletter feature spot','Qualified post-event lead list','2 reserved seats per event','Business card distribution table'],
  },
  {
    name: 'Gold', price: '$2,800/yr', featured: true,
    features: ['Everything in Silver','Present at one workshop per year','Priority introductions at events','Logo on event signage','6 reserved seats per event','Quarterly business intelligence report','Partner directory featured listing'],
  },
  {
    name: 'Platinum', price: '$5,500/yr', featured: false,
    features: ['Everything in Gold','Keynote speaking slot once per year','Exclusive VIP dinner access','Logo on all event materials','Premium table at every event','Dedicated account manager','Social media spotlight campaign'],
  },
];
function Tiers() {
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="pricing" className="tiers-section">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow">Partner Tiers</span>
          <h2>Find Your Level</h2>
          <p>From emerging partners to event power players, choose the tier that matches your ambition and gives you the visibility, access, and support you need.</p>
        </div>
        <div className="tiers-grid">
          {tiers.map((t, i) => (
            <div key={i} className={`tier-card${t.featured ? ' featured' : ''}`}>
              <div className="tier-header">
                {t.featured && <span className="popular-badge">Most Popular</span>}
                <div className="tier-name">{t.name}</div>
                <div className="tier-price">{t.price}</div>
              </div>
              <div className="tier-body">
                <ul className="tier-features">
                  {t.features.map((f, fi) => (
                    <li key={fi}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary tier-cta" onClick={() => scroll('contact')}>Get Started</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ───────────────────────────────────────────────
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', company:'', message:'' });
  const handle = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({name:'',email:'',company:'',message:''}); }, 4000);
  };
  const info = [
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, title: 'Location', body: 'Mississauga and Greater Toronto Area, Ontario' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8l10 6 10-6" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Email', body: 'info.sima@gmail.com' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.55 5.55l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, title: 'Phone', body: 'Available on request' },
  ];
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2 style={{color:'#fff',marginTop:18}}>Ready to Get Started?</h2>
            <p style={{color:'rgba(255,255,255,.7)',marginTop:16,fontSize:'1rem',fontWeight:300,lineHeight:1.72}}>Fill out the form and our team will reach out within 24 hours. Tell us what you are working on and what you are hoping to get out of a partner network. We will take it from there.</p>
            <div className="contact-items">
              {info.map((item, i) => (
                <div key={i} className="contact-item">
                  <div className="contact-item-icon">{item.icon}</div>
                  <div><h4>{item.title}</h4><p>{item.body}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="contact-form">
            {submitted ? (
              <div className="form-success show">
                <div className="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg></div>
                <h4>We will be in touch soon</h4>
                <p>Thank you. Our team will reach out within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handle}>
                <h3>Send an Inquiry</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" type="text" placeholder="Sarah Mitchell" required value={form.name} onChange={e => setForm({...form,name:e.target.value})}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="sarah@company.com" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input className="form-input" type="text" placeholder="Mitchell Consulting Group" required value={form.company} onChange={e => setForm({...form,company:e.target.value})}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Tell us about your business and what you are looking for..." required value={form.message} onChange={e => setForm({...form,message:e.target.value})}/>
                </div>
                <button type="submit" className="btn-submit">Submit Inquiry</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────
function Footer() {
  const links = { 'Quick Links': ['About','Services','Pricing','Process'], 'Contact': ['Partner With Us','info.sima@gmail.com','Mississauga, ON'] };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-brand" style={{marginBottom:4}}>
              <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#F97316" strokeWidth="1.4" opacity=".5"/>
                <path d="M12 28 L20 14 L28 28" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15 28 L20 21 L25 28" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity=".7"/>
                <circle cx="20" cy="20" r="2.4" fill="#F97316"/>
              </svg>
              <div className="nav-name" style={{fontSize:17}}>Semi <b>Group</b></div>
            </div>
            <p>Building professional networks that create real business opportunities. Mississauga and the GTA since day one.</p>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="footer-col">
              <h5>{title}</h5>
              <ul>
                {items.map(item => <li key={item}><a href="#">{item}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Semi Group Inc. All rights reserved.</span>
          <span>Mississauga &amp; Greater Toronto Area</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────
// Opt out of static generation — this page uses IntersectionObserver
export const dynamic = 'force-dynamic';

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && (e.target as HTMLElement).classList.add('in')),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Utility bar */}
      <div className="util">
        <div className="container">
          <div><span className="dot"/>Mississauga &amp; Greater Toronto Area Networking</div>
          <div className="util-right">
            <a href="mailto:info.sima@gmail.com">info.sima@gmail.com</a>
          </div>
        </div>
      </div>
      <Nav />
      <Hero />
      <HubsTicker />
      <Outcomes />
      <About />
      <Services />
      <Process />
      <Tiers />
      <Contact />
      <Footer />
    </>
  );
}
