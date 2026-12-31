import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  ShieldCheck,
  Truck,
  Check,
  Minus,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatINR } from '../data/products';
import ProductCard from '../components/ProductCard';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80';

export default function ProductDetailsPage() {
  const { selectedProductId, navigate, addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0].name : 'Default'
  );

  useEffect(() => {
    setQuantity(1);
    setSelectedColor(
      product.colors && product.colors.length > 0 ? product.colors[0].name : 'Default'
    );
  }, [product]);

  const wishlisted = isInWishlist(product.id);
  const savings = product.originalPrice - product.price;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="container" style={{ padding: '32px 20px 64px' }}>
      <button
        className="btn btn-outline btn-sm"
        onClick={() => navigate('shop')}
        style={{ marginBottom: 22 }}
      >
        <ArrowLeft size={16} /> Back to Shop
      </button>

      <div className="details-grid">
        {/* Product Image */}
        <div className="details-img-box">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
        </div>

        {/* Product Info */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span className="product-cat" style={{ marginBottom: 0 }}>
              {product.category}
            </span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <span style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 600 }}>
              {product.brand}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: 12 }}>
            {product.name}
          </h1>

          <div className="product-rating" style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(product.rating) ? 'star-filled' : ''}
                  color="#f59e0b"
                />
              ))}
            </div>
            <strong>{product.rating}</strong>
            <span style={{ color: '#64748b' }}>({product.reviewsCount} verified reviews)</span>
          </div>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: 16,
              marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: '#0b1426',
                }}
              >
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span
                    style={{
                      fontSize: '1.05rem',
                      color: '#94a3b8',
                      textDecoration: 'line-through',
                    }}
                  >
                    {formatINR(product.originalPrice)}
                  </span>
                  <span
                    style={{
                      background: '#ecfdf5',
                      color: '#059669',
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    Save {formatINR(savings)} ({product.discount}% OFF)
                  </span>
                </>
              )}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>
              Inclusive of all taxes • Free shipping on orders above ₹2,999
            </div>
          </div>

          <p style={{ color: '#334155', fontSize: '0.96rem', marginBottom: 22 }}>
            {product.description}
          </p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0b1426' }}>
                Color: <span style={{ color: '#2563eb' }}>{selectedColor}</span>
              </div>
              <div className="color-swatches">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    className={`color-chip ${selectedColor === c.name ? 'active' : ''}`}
                    onClick={() => setSelectedColor(c.name)}
                  >
                    <span className="color-dot" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 24 }}>
            <div className="qty-control" aria-label="Quantity selector">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              className="btn btn-primary btn-lg"
              style={{ flex: 1, minWidth: 180 }}
              onClick={() => addToCart(product, quantity, selectedColor)}
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              className="btn btn-outline btn-lg"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              style={{
                borderColor: wishlisted ? '#e11d48' : undefined,
                color: wishlisted ? '#e11d48' : undefined,
              }}
            >
              <Heart size={18} fill={wishlisted ? '#e11d48' : 'none'} />
            </button>
          </div>

          {/* Highlights */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 18,
              borderTop: '1px solid #e2e8f0',
              fontSize: '0.85rem',
              color: '#334155',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={17} color="#2563eb" />
              <span>Express Delivery in 2–4 Days</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={17} color="#2563eb" />
              <span>1-Year Manufacturer Warranty</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Check size={17} color="#059669" />
              <span>In Stock &amp; Ready to Ship</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="card-panel" style={{ marginBottom: 48 }}>
        <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Technical Specifications</h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Detailed hardware and feature specifications for {product.name}.
        </p>
        <table className="specs-table">
          <tbody>
            {Object.entries(product.specs).map(([key, val]) => (
              <tr key={key}>
                <th>{key}</th>
                <td>{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Related Products */}
      <section>
        <div className="section-header">
          <div>
            <span className="section-eyebrow">You May Also Like</span>
            <h2 className="section-title">Related Products</h2>
          </div>
        </div>
        <div className="products-grid">
          {fallbackRelated.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
