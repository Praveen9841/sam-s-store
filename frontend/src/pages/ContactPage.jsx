import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      showToast('Please fill out your name, valid email, and message');
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Message received! Our support team will reply shortly.');
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have questions about a product, warranty, or order? We&apos;re here to help.</p>
        </div>
      </section>

      <div className="container section">
        <div className="cart-layout">
          <div className="card-panel">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: '#ecfdf5',
                    color: '#059669',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <CheckCircle2 size={34} />
                </div>
                <h2 style={{ marginBottom: 8 }}>Message Sent!</h2>
                <p style={{ color: '#64748b', marginBottom: 20 }}>
                  Thank you for reaching out to Sam&apos;s Store. Our team typically responds within
                  2–4 business hours.
                </p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontSize: '1.35rem', marginBottom: 18 }}>Send Us a Message</h2>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="cnt-name">Your Name *</label>
                    <input
                      id="cnt-name"
                      type="text"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cnt-email">Email Address *</label>
                    <input
                      id="cnt-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label htmlFor="cnt-subject">Subject</label>
                    <input
                      id="cnt-subject"
                      type="text"
                      placeholder="Product inquiry, bulk order, support..."
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label htmlFor="cnt-msg">Message *</label>
                    <textarea
                      id="cnt-msg"
                      rows={5}
                      placeholder="How can we help you today?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 18 }}>
                  <Send size={17} /> Send Message
                </button>
              </form>
            )}
          </div>

          <aside className="card-panel" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h2 style={{ fontSize: '1.25rem' }}>Get in Touch</h2>

            <div style={{ display: 'flex', gap: 14 }}>
              <div className="trust-icon">
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#0b1426' }}>Store Headquarters</div>
                <div style={{ fontSize: '0.88rem', color: '#64748b' }}>
                  42Tech Plaza, MG Road, Indiranagar, Bengaluru, Karnataka 560038
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 14 }}>
              <div className="trust-icon">
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#0b1426' }}>Phone Support</div>
                <div style={{ fontSize: '0.88rem', color: '#64748b' }}>+91 98765 43210</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 14 }}>
              <div className="trust-icon">
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#0b1426' }}>Email</div>
                <div style={{ fontSize: '0.88rem', color: '#64748b' }}>support@samsstore.in</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 14 }}>
              <div className="trust-icon">
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#0b1426' }}>Support Hours</div>
                <div style={{ fontSize: '0.88rem', color: '#64748b' }}>
                  Mon – Sun: 9:00 AM – 9:00 PM IST
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
