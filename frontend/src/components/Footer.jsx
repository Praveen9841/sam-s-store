import React from 'react';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <button className="brand-logo" onClick={() => navigate('home')}>
              <span className="brand-icon">
                <Zap size={20} strokeWidth={2.5} />
              </span>
              <span>
                Sam&apos;s <span className="brand-accent">Store</span>
              </span>
            </button>
            <p style={{ marginTop: 14, color: '#94a3b8', fontSize: '0.9rem', maxWidth: 320 }}>
              Your trusted destination for genuine smartphones, laptops, audio gear, smartwatches,
              gaming accessories, and smart home electronics across India.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => navigate('home')}>Home</button>
              </li>
              <li>
                <button onClick={() => navigate('shop', { category: 'All', search: '' })}>
                  Shop All Products
                </button>
              </li>
              <li>
                <button onClick={() => navigate('wishlist')}>Wishlist</button>
              </li>
              <li>
                <button onClick={() => navigate('cart')}>Shopping Cart</button>
              </li>
              <li>
                <button onClick={() => navigate('about')}>About Us</button>
              </li>
              <li>
                <button onClick={() => navigate('contact')}>Contact Us</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Top Categories</h4>
            <ul className="footer-links">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.name}>
                  <button onClick={() => navigate('shop', { category: cat.name, search: '' })}>
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Customer Support</h4>
            <ul className="footer-links" style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={16} color="#3b82f6" />
                <span>MG Road, Indiranagar, Bengaluru 560038</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} color="#3b82f6" />
                <span>+91 98765 43210</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} color="#3b82f6" />
                <span>support@samsstore.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sam&apos;s Store. All rights reserved.</span>
          <span>Frontend Demo • Prices in Indian Rupees (₹)</span>
        </div>
      </div>
    </footer>
  );
}
