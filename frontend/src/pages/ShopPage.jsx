import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-5k', label: 'Under ₹5,000', min: 0, max: 5000 },
  { id: '5k-20k', label: '₹5,000 – ₹20,000', min: 5000, max: 20000 },
  { id: '20k-50k', label: '₹20,000 – ₹50,000', min: 20000, max: 50000 },
  { id: 'above-50k', label: 'Above ₹50,000', min: 50000, max: Infinity },
];

export default function ShopPage() {
  const { shopCategory, setShopCategory, searchQuery, setSearchQuery } = useStore();
  const [sortBy, setSortBy] = useState('featured');
  const [priceRangeId, setPriceRangeId] = useState('all');

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];

    let list = PRODUCTS.filter((product) => {
      const matchesCat = shopCategory === 'All' || product.category === shopCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q);
      const matchesPrice = product.price >= range.min && product.price <= range.max;
      return matchesCat && matchesSearch && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'discount') {
      list = [...list].sort((a, b) => b.discount - a.discount);
    }

    return list;
  }, [shopCategory, searchQuery, sortBy, priceRangeId]);

  const resetFilters = () => {
    setShopCategory('All');
    setSearchQuery('');
    setPriceRangeId('all');
    setSortBy('featured');
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>
            {shopCategory === 'All' ? 'All Electronics & Gadgets' : shopCategory}
          </h1>
          <p>
            Browse our complete catalog of {PRODUCTS.length} verified tech products with fast
            pan-India delivery.
          </p>
        </div>
      </section>

      <div className="container shop-layout">
        {/* Sidebar Filters */}
        <aside className="filter-sidebar">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
              <SlidersHorizontal size={17} color="#2563eb" /> Filters
            </span>
            <button
              onClick={resetFilters}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div className="filter-group">
            <div className="filter-title">Search</div>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search by name or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 34px 9px 12px',
                  borderRadius: 8,
                  border: '1px solid #cbd5e1',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
              <Search
                size={15}
                color="#64748b"
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}
              />
            </div>
          </div>

          <div className="filter-group">
            <div className="filter-title">Categories</div>
            <button
              className={`filter-cat-btn ${shopCategory === 'All' ? 'active' : ''}`}
              onClick={() => setShopCategory('All')}
            >
              <span>All Categories</span>
              <span>{PRODUCTS.length}</span>
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.name).length;
              return (
                <button
                  key={cat.name}
                  className={`filter-cat-btn ${shopCategory === cat.name ? 'active' : ''}`}
                  onClick={() => setShopCategory(cat.name)}
                >
                  <span>{cat.name}</span>
                  <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="filter-group">
            <div className="filter-title">Price Range</div>
            {PRICE_RANGES.map((range) => (
              <button
                key={range.id}
                className={`filter-cat-btn ${priceRangeId === range.id ? 'active' : ''}`}
                onClick={() => setPriceRangeId(range.id)}
              >
                <span>{range.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Product Grid Area */}
        <main>
          <div className="shop-toolbar">
            <div style={{ fontSize: '0.92rem', color: '#475569' }}>
              Showing <strong>{filteredProducts.length}</strong> of{' '}
              <strong>{PRODUCTS.length}</strong> products
              {searchQuery && (
                <span>
                  {' '}
                  for &ldquo;<strong>{searchQuery}</strong>&rdquo;
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <label htmlFor="sort-select" style={{ fontSize: '0.86rem', color: '#64748b' }}>
                Sort by:
              </label>
              <select
                id="sort-select"
                className="shop-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Search size={28} />
              </div>
              <h3>No matching products found</h3>
              <p style={{ color: '#64748b', margin: '8px 0 20px' }}>
                Try clearing your search term or selecting a broader price range.
              </p>
              <button className="btn btn-primary" onClick={resetFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className="products-grid"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
