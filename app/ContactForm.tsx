'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0' }}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto 24px' }}>
          <circle cx="32" cy="32" r="30" stroke="#FF6B4A" strokeWidth="3"/>
          <path d="M20 32L28 40L44 24" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#0B1F4B', marginBottom: '8px' }}>Thank You!</h3>
        <p style={{ color: '#8B9AAE' }}>We will be in touch within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label htmlFor="name" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0B1F4B' }}>Full Name</label>
          <input
            type="text" id="name" value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required placeholder="Sarah Mitchell"
            style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #8B9AAE', fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label htmlFor="email" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0B1F4B' }}>Email Address</label>
          <input
            type="email" id="email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required placeholder="sarah@company.com"
            style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #8B9AAE', fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#fff' }}
          />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
        <label htmlFor="company" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0B1F4B' }}>Company Name</label>
        <input
          type="text" id="company" value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          required placeholder="Mitchell Consulting Group"
          style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #8B9AAE', fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#fff' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px' }}>
        <label htmlFor="message" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0B1F4B' }}>Message</label>
        <textarea
          id="message" value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required rows={4}
          placeholder="Tell us about your business and partnership goals..."
          style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #8B9AAE', fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#fff', resize: 'vertical' }}
        />
      </div>
      <button
        type="submit"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '14px 32px', borderRadius: '9999px', fontWeight: 600, fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#FF6B4A', color: '#fff', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e55a3a'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#FF6B4A'; e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        Submit Inquiry
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </form>
  );
}