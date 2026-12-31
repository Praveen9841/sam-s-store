import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist, navigate } = useStore();

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>
            {wishlist.length > 0
              ? `You have ${wishlist.length} saved ${wishlist.length === 1 ? 'gadget' : 'gadgets'} in your wishlist.`
              : 'Save your favorite electronics here to buy later.'}
          </p>
        </div>
      </section>

      <div className="container" style={{ padding: '40px 20px 64px' }}>
        {wishlist.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Heart size={30} />
            </div>
            <h2>Your wishlist is empty</h2>
            <p style={{ color: '#64748b', margin: '8px 0 22px' }}>
              Tap the heart icon on any product to save it to your wishlist.
            </p>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              Explore Products <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
