import React from 'react';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, navigate } = useStore();
  const wishlisted = isInWishlist(product.id);

  const openDetails = () => {
    navigate('product', { productId: product.id });
  };

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
          onClick={openDetails}
          style={{ cursor: 'pointer' }}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />

        <div className="product-badges">
          {product.discount > 0 && (
            <span className="discount-badge">{product.discount}% OFF</span>
          )}
          {product.badge && <span className="tag-badge">{product.badge}</span>}
        </div>

        <button
          className={`wishlist-float-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={wishlisted ? '#e11d48' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-cat">{product.category}</div>
        <h3 className="product-title" onClick={openDetails}>
          {product.name}
        </h3>

        <div className="product-rating">
          <Star size={14} className="star-filled" />
          <strong>{product.rating}</strong>
          <span style={{ color: '#94a3b8' }}>({product.reviewsCount})</span>
        </div>

        <div className="product-price-row">
          <span className="product-price">{formatINR(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="product-original-price">{formatINR(product.originalPrice)}</span>
          )}
        </div>

        <div className="product-actions">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingCart size={15} />
            Add to Cart
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={openDetails}
            aria-label="View product details"
            title="View Details"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
