import React, { useState } from 'react';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Flame,
  TrendingUp,
  Award,
  Tag,
  Star,
  Smartphone,
  Laptop,
  Watch,
  Speaker,
  Gamepad2,
  Monitor,
  Camera,
  Tablet,
  Home as HomeIcon,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const ICON_MAP = {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Speaker,
  Gamepad2,
  Monitor,
  Camera,
  Tablet,
  Home: HomeIcon,
};

const TESTIMONIALS = [
  {
    name: 'Aarav Sharma',
    city: 'Bengaluru',
    rating: 5,
    text: 'Ordered the AeroBook Pro 14 and SoundCore ANC headphones. Both arrived next day in sealed packaging with genuine brand warranty. Best electronics store experience!',
  },
  {
    name: 'Priya Nair',
    city: 'Mumbai',
    rating: 5,
    text: 'Clean website, super easy to compare specs and filter by budget. The ChronoFit Ultra watch looks even better in person and battery easily lasts 12+ days.',
  },
  {
    name: 'Rohan Kulkarni',
    city: 'Pune',
    rating: 5,
    text: 'Grabbed a mechanical keyboard and gaming mouse during the special offers sale. Instant savings and prompt customer support when I had a question.',
  },
];

export default function HomePage() {
  const { navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const trendingProducts = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
  const bestSellingProducts = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const specialOffers = PRODUCTS.filter((p) => p.isSpecialOffer).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast("Subscribed to Sam's Store tech deals!");
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-pill">
              <Flame size={15} />
              New 2026 Tech Collection Live
            </span>
            <h1 className="hero-title">
              Upgrade Your <span>Tech Lifestyle</span>
            </h1>
            <p className="hero-desc">
              Discover flagship smartphones, ultra-thin laptops, studio-grade audio, and smart
              home essentials curated for performance, reliability, and everyday value.
            </p>
            <div className="hero-cta">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate('shop', { category: 'All', search: '' })}
              >
                Shop Now <ArrowRight size={18} />
              </button>
              <button
                className="btn btn-outline-white btn-lg"
                onClick={() => navigate('shop', { category: 'Smartphones', search: '' })}
              >
                Explore Products
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-val">25+</div>
                <div className="hero-stat-label">Curated Gadgets</div>
              </div>
              <div>
                <div className="hero-stat-val">50,000+</div>
                <div className="hero-stat-label">Happy Customers</div>
              </div>
              <div>
                <div className="hero-stat-val">4.8 ★</div>
                <div className="hero-stat-label">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-showcase-card">
              <img
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80"
                alt="Modern flagship laptop and tech setup"
                className="hero-showcase-img"
              />
            </div>
            <div className="hero-float-badge">
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldCheck size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>Up to 31% Off</div>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  Verified Tech Deals
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="container trust-grid">
          <div className="trust-item">
            <div className="trust-icon">
              <Truck size={22} />
            </div>
            <div>
              <div className="trust-title">Free Pan-India Shipping</div>
              <div className="trust-sub">On orders above ₹2,999</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="trust-title">100% Genuine Products</div>
              <div className="trust-sub">Official brand warranty</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <RotateCcw size={22} />
            </div>
            <div>
              <div className="trust-title">7-Day Easy Returns</div>
              <div className="trust-sub">Hassle-free replacement</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <Headphones size={22} />
            </div>
            <div>
              <div className="trust-title">Expert Tech Support</div>
              <div className="trust-sub">Dedicated help 7 days a week</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Browse By Category</span>
              <h2 className="section-title">Featured Categories</h2>
              <p className="section-subtitle">
                Explore 10 specialized electronics categories tailored for work, play, and home.
              </p>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              View All Categories <ArrowRight size={16} />
            </button>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || Smartphone;
              const count = PRODUCTS.filter((p) => p.category === cat.name).length;
              return (
                <button
                  key={cat.name}
                  className="category-card"
                  onClick={() => navigate('shop', { category: cat.name, search: '' })}
                >
                  <div className="category-icon-box">
                    <IconComp size={24} />
                  </div>
                  <div className="category-name">{cat.name}</div>
                  <div className="category-count">{count} Products</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <TrendingUp size={14} /> Hot Right Now
              </span>
              <h2 className="section-title">Trending Products</h2>
              <p className="section-subtitle">
                Most-viewed gadgets and newly launched tech favorites this week.
              </p>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              Explore All <ArrowRight size={16} />
            </button>
          </div>

          <div className="products-grid">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="promo-banner">
            <div>
              <span
                className="hero-pill"
                style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
              >
                Limited Time Tech Fest
              </span>
              <h2>Save Up to 31% on Studio Audio &amp; Wearables</h2>
              <p>
                Elevate your daily commute and workouts with adaptive noise cancellation headphones
                and AMOLED smartwatches at unbeatable prices.
              </p>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate('shop', { category: 'Headphones & Earbuds', search: '' })}
              >
                Shop Audio Deals <ArrowRight size={18} />
              </button>
            </div>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
              alt="Premium wireless headphones promotion"
              className="promo-img"
            />
          </div>
        </div>
      </section>

      {/* Best-Selling Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <Award size={14} /> Customer Favorites
              </span>
              <h2 className="section-title">Best-Selling Products</h2>
              <p className="section-subtitle">
                Top-rated electronics trusted by thousands of shoppers across India.
              </p>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div className="products-grid">
            {bestSellingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <Tag size={14} /> Price Drops
              </span>
              <h2 className="section-title">Special Offers</h2>
              <p className="section-subtitle">
                Handpicked markdowns on laptops, gaming gear, and smart home devices.
              </p>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              See All Deals <ArrowRight size={16} />
            </button>
          </div>

          <div className="products-grid">
            {specialOffers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Verified Reviews</span>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div style={{ display: 'flex', gap: 4 }}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={16} className="star-filled" />
                  ))}
                </div>
                <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#0b1426' }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-sm">
        <div className="container">
          <div className="newsletter-box">
            <div>
              <h2>Stay Ahead with Tech Drops</h2>
              <p>
                Subscribe for early access to flash sales, new gadget launches, and exclusive
                coupons.
              </p>
            </div>

            {subscribed ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  padding: '14px 20px',
                  borderRadius: 12,
                  color: '#6ee7b7',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={20} />
                Thanks for subscribing to Sam&apos;s Store!
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
