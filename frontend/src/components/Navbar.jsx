import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Zap,
  ChevronDown,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Speaker,
  Gamepad2,
  Monitor,
  Camera,
  Tablet,
  Home,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';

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
  Home,
};

export default function Navbar() {
  const {
    currentPage,
    navigate,
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(localSearch.trim());
    navigate('shop', { search: localSearch.trim(), category: 'All' });
    setMobileOpen(false);
  };

  const handleNavClick = (page, opts = {}) => {
    navigate(page, opts);
    setMobileOpen(false);
    setCatOpen(false);
  };

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>
            Free Express Delivery across India on orders above{' '}
            <span className="top-strip-highlight">₹2,999</span>
          </span>
          <span>100% Genuine Electronics • 1-Year Brand Warranty • 24/7 Support</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <button
            className="brand-logo"
            onClick={() => handleNavClick('home')}
            aria-label="Sam's Store Home"
          >
            <span className="brand-icon">
              <Zap size={20} strokeWidth={2.5} />
            </span>
            <span>
              Sam&apos;s <span className="brand-accent">Store</span>
            </span>
          </button>

          <form className="nav-search" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search smartphones, laptops, headphones..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              aria-label="Search products"
            />
            <button type="submit" className="nav-search-btn" aria-label="Submit search">
              <Search size={17} />
            </button>
          </form>

          <nav className="nav-links" aria-label="Main navigation">
            <button
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              Home
            </button>
            <button
              className={`nav-link ${currentPage === 'shop' ? 'active' : ''}`}
              onClick={() => handleNavClick('shop', { category: 'All', search: '' })}
            >
              Shop
            </button>

            <div className="nav-dropdown-wrap" ref={dropdownRef}>
              <button
                className="nav-link"
                onClick={() => setCatOpen((prev) => !prev)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                Categories <ChevronDown size={15} />
              </button>

              {catOpen && (
                <div className="categories-dropdown">
                  {CATEGORIES.map((cat) => {
                    const IconComp = ICON_MAP[cat.icon] || Smartphone;
                    return (
                      <button
                        key={cat.name}
                        className="cat-dropdown-item"
                        onClick={() =>
                          handleNavClick('shop', { category: cat.name, search: '' })
                        }
                      >
                        <IconComp size={17} color="#2563eb" />
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
            >
              About
            </button>
            <button
              className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => handleNavClick('contact')}
            >
              Contact
            </button>
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => handleNavClick('wishlist')}
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </button>

            <button
              className="icon-btn"
              onClick={() => handleNavClick('cart')}
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <form onSubmit={handleSearchSubmit} style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search electronics & gadgets..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              style={{
                width: '100%',
                height: 42,
                padding: '0 42px 0 14px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.18)',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              className="nav-search-btn"
              aria-label="Search"
              style={{ right: 6 }}
            >
              <Search size={17} />
            </button>
          </form>

          <div className="mobile-nav-list">
            <button
              className={`mobile-nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              Home
            </button>
            <button
              className={`mobile-nav-link ${currentPage === 'shop' ? 'active' : ''}`}
              onClick={() => handleNavClick('shop', { category: 'All', search: '' })}
            >
              Shop All Products
            </button>
            <button
              className={`mobile-nav-link ${currentPage === 'wishlist' ? 'active' : ''}`}
              onClick={() => handleNavClick('wishlist')}
            >
              Wishlist ({wishlist.length})
            </button>
            <button
              className={`mobile-nav-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => handleNavClick('cart')}
            >
              Shopping Cart ({cartCount})
            </button>
            <button
              className={`mobile-nav-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
            >
              About Us
            </button>
            <button
              className={`mobile-nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => handleNavClick('contact')}
            >
              Contact Us
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
