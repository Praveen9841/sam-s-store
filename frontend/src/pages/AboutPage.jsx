import React from 'react';
import { ShieldCheck, Cpu, Truck, Award, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AboutPage() {
  const { navigate } = useStore();

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>About Sam&apos;s Store</h1>
          <p>
            Empowering everyday life with curated, genuine, and high-performance electronics.
          </p>
        </div>
      </section>

      <div className="container section">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 36,
            alignItems: 'center',
            marginBottom: 56,
          }}
        >
          <div>
            <span className="section-eyebrow">Our Story</span>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              Built for Tech Enthusiasts &amp; Everyday Shoppers
            </h2>
            <p style={{ color: '#475569', marginBottom: 14 }}>
              Founded with a simple mission, <strong>Sam&apos;s Store</strong> brings together the
              latest smartphones, laptops, studio audio gear, wearables, gaming peripherals, and
              smart home devices in one clean, transparent shopping destination.
            </p>
            <p style={{ color: '#475569', marginBottom: 22 }}>
              Every gadget in our catalog is carefully vetted for build quality, performance, and
              long-term reliability—backed by official brand warranties and responsive customer
              support across India.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              Browse Our Catalog <ArrowRight size={17} />
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80"
            alt="Modern electronics showcase"
            style={{
              width: '100%',
              height: 360,
              objectFit: 'cover',
              borderRadius: 20,
              boxShadow: '0 16px 40px rgba(11, 20, 38, 0.12)',
            }}
          />
        </div>

        <div className="testimonials-grid">
          <div className="card-panel">
            <div className="trust-icon" style={{ marginBottom: 14 }}>
              <ShieldCheck size={22} />
            </div>
            <h3 style={{ marginBottom: 8 }}>100% Authentic Tech</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>
              We source directly from authorized distributors so every device arrives factory-sealed
              with full manufacturer warranty.
            </p>
          </div>

          <div className="card-panel">
            <div className="trust-icon" style={{ marginBottom: 14 }}>
              <Cpu size={22} />
            </div>
            <h3 style={{ marginBottom: 8 }}>Curated Specifications</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>
              Clear, honest technical specs and transparent INR pricing so you can pick the right
              gadget without guesswork.
            </p>
          </div>

          <div className="card-panel">
            <div className="trust-icon" style={{ marginBottom: 14 }}>
              <Truck size={22} />
            </div>
            <h3 style={{ marginBottom: 8 }}>Fast Pan-India Delivery</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>
              Insured express shipping to 19,000+ PIN codes with complimentary delivery on orders
              above ₹2,999.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
