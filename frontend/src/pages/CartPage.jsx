import React, { useState } from 'react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Delhi',
  'Gujarat',
  'Karnataka',
  'Kerala',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
  'Other',
];

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
    showToast,
  } = useStore();

  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'confirmed'
  const [orderDetails, setOrderDetails] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
  });
  const [errors, setErrors] = useState({});

  const handleField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateCheckout = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim() || !form.email.includes('@'))
      errs.email = 'Valid email address is required';
    if (!/^\d{10}$/.test(form.mobile.trim()))
      errs.mobile = 'Enter a valid 10-digit mobile number';
    if (!form.address.trim()) errs.address = 'Delivery address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.state.trim()) errs.state = 'State is required';
    if (!/^\d{6}$/.test(form.pincode.trim()))
      errs.pincode = 'Enter a valid 6-digit PIN code';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateCheckout()) {
      showToast('Please fix the highlighted checkout fields');
      return;
    }
    const orderId = 'SAM-' + Math.floor(100000 + Math.random() * 900000);
    setOrderDetails({
      orderId,
      customer: { ...form },
      items: [...cart],
      subtotal: cartSubtotal,
      shipping: shippingFee,
      total: cartTotal,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
    clearCart();
    setStep('confirmed');
    showToast('Demo order placed successfully!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (step === 'confirmed' && orderDetails) {
    return (
      <div className="container" style={{ padding: '48px 20px 72px' }}>
        <div
          className="card-panel"
          style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', padding: 40 }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: '#ecfdf5',
              color: '#059669',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
            }}
          >
            <CheckCircle2 size={38} />
          </div>
          <span
            style={{
              display: 'inline-block',
              background: '#eff6ff',
              color: '#2563eb',
              fontSize: '0.78rem',
              fontWeight: 700,
              padding: '4px 12px',
              borderRadius: 999,
              marginBottom: 12,
            }}
          >
            DEMO ORDER CONFIRMATION
          </span>
          <h1 style={{ fontSize: '1.85rem', marginBottom: 8 }}>
            Thank you, {orderDetails.customer.name}!
          </h1>
          <p style={{ color: '#64748b', marginBottom: 24 }}>
            Your frontend demo order <strong>{orderDetails.orderId}</strong> has been recorded on{' '}
            {orderDetails.date}. No real payment was charged.
          </p>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: 20,
              textAlign: 'left',
              marginBottom: 24,
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 8, color: '#0b1426' }}>
              Delivery Details
            </div>
            <p style={{ fontSize: '0.9rem', color: '#475569' }}>
              {orderDetails.customer.address}, {orderDetails.customer.city},{' '}
              {orderDetails.customer.state} - {orderDetails.customer.pincode}
            </p>
            <p style={{ fontSize: '0.88rem', color: '#475569', marginTop: 4 }}>
              Mobile: +91 {orderDetails.customer.mobile} • Email: {orderDetails.customer.email}
            </p>

            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                marginTop: 14,
                paddingTop: 14,
              }}
            >
              {orderDetails.items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.9rem',
                    marginBottom: 6,
                  }}
                >
                  <span>
                    {item.name} ({item.selectedColor}) × {item.quantity}
                  </span>
                  <strong>{formatINR(item.price * item.quantity)}</strong>
                </div>
              ))}
              <div className="summary-total">
                <span>Total Paid (Demo)</span>
                <span>{formatINR(orderDetails.total)}</span>
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('shop', { category: 'All', search: '' })}
          >
            Continue Shopping <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>{step === 'checkout' ? 'Checkout Demo' : 'Shopping Cart'}</h1>
          <p>
            {step === 'checkout'
              ? 'Complete your delivery details to place a demo order.'
              : `You have ${cartCount} ${cartCount === 1 ? 'item' : 'items'} in your cart.`}
          </p>
        </div>
      </section>

      <div className="container" style={{ padding: '40px 20px 64px' }}>
        {cart.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <ShoppingCart size={30} />
            </div>
            <h2>Your shopping cart is empty</h2>
            <p style={{ color: '#64748b', margin: '8px 0 22px' }}>
              Explore our latest smartphones, laptops, headphones, and smart gadgets.
            </p>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate('shop', { category: 'All', search: '' })}
            >
              Start Shopping <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Left Column: Cart Items or Checkout Form */}
            {step === 'cart' ? (
              <div className="card-panel">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: 14,
                    borderBottom: '1px solid #e2e8f0',
                  }}
                >
                  <h2 style={{ fontSize: '1.25rem' }}>Cart Items ({cartCount})</h2>
                  <button
                    onClick={() => navigate('shop')}
                    style={{ color: '#2563eb', fontWeight: 600, fontSize: '0.88rem' }}
                  >
                    + Add More Items
                  </button>
                </div>

                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedColor}`} className="cart-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                      onClick={() => navigate('product', { productId: item.id })}
                      style={{ cursor: 'pointer' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600 }}>
                        {item.category}
                      </div>
                      <h3
                        style={{ fontSize: '1rem', margin: '2px 0 4px', cursor: 'pointer' }}
                        onClick={() => navigate('product', { productId: item.id })}
                      >
                        {item.name}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: 10 }}>
                        Color: {item.selectedColor}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                        <div className="qty-control">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedColor, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedColor, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id, item.selectedColor)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            color: '#e11d48',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                          }}
                        >
                          <Trash2 size={15} /> Remove
                        </button>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 800, fontSize: '1.08rem', color: '#0b1426' }}>
                        {formatINR(item.price * item.quantity)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {formatINR(item.price)} each
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <form className="card-panel" onSubmit={handlePlaceOrder} noValidate>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 20,
                  }}
                >
                  <h2 style={{ fontSize: '1.25rem' }}>Shipping &amp; Contact Details</h2>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setStep('cart')}
                  >
                    <ArrowLeft size={15} /> Back to Cart
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-field full">
                    <label htmlFor="chk-name">Customer Name *</label>
                    <input
                      id="chk-name"
                      type="text"
                      placeholder="e.g. Samarth Verma"
                      value={form.name}
                      onChange={(e) => handleField('name', e.target.value)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="chk-email">Email Address *</label>
                    <input
                      id="chk-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleField('email', e.target.value)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="chk-mobile">Mobile Number *</label>
                    <input
                      id="chk-mobile"
                      type="tel"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) => handleField('mobile', e.target.value)}
                    />
                    {errors.mobile && <span className="form-error">{errors.mobile}</span>}
                  </div>

                  <div className="form-field full">
                    <label htmlFor="chk-address">Delivery Address *</label>
                    <textarea
                      id="chk-address"
                      rows={3}
                      placeholder="House/Flat No., Street, Landmark"
                      value={form.address}
                      onChange={(e) => handleField('address', e.target.value)}
                    />
                    {errors.address && <span className="form-error">{errors.address}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="chk-city">City *</label>
                    <input
                      id="chk-city"
                      type="text"
                      placeholder="e.g. Bengaluru"
                      value={form.city}
                      onChange={(e) => handleField('city', e.target.value)}
                    />
                    {errors.city && <span className="form-error">{errors.city}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="chk-state">State *</label>
                    <select
                      id="chk-state"
                      value={form.state}
                      onChange={(e) => handleField('state', e.target.value)}
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && <span className="form-error">{errors.state}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="chk-pin">PIN Code *</label>
                    <input
                      id="chk-pin"
                      type="text"
                      maxLength={6}
                      placeholder="6-digit PIN code"
                      value={form.pincode}
                      onChange={(e) => handleField('pincode', e.target.value)}
                    />
                    {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 22,
                    padding: 14,
                    borderRadius: 10,
                    background: '#eff6ff',
                    color: '#1e40af',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <ShieldCheck size={18} />
                  <span>
                    Frontend Checkout Demo: No real payment gateway or backend is connected.
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: 20 }}
                >
                  Place Order ({formatINR(cartTotal)})
                </button>
              </form>
            )}

            {/* Right Column: Order Summary */}
            <aside className="card-panel" style={{ position: 'sticky', top: 92 }}>
              <h2 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Order Summary</h2>

              {step === 'checkout' && (
                <div
                  style={{
                    borderBottom: '1px solid #e2e8f0',
                    paddingBottom: 12,
                    marginBottom: 14,
                  }}
                >
                  {cart.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedColor}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.86rem',
                        color: '#475569',
                        marginBottom: 6,
                      }}
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <strong>{formatINR(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
              )}

              <div className="summary-row">
                <span>Subtotal ({cartCount} items)</span>
                <strong>{formatINR(cartSubtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <strong style={{ color: shippingFee === 0 ? '#059669' : undefined }}>
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </strong>
              </div>
              {shippingFee > 0 && (
                <div style={{ fontSize: '0.8rem', color: '#2563eb', marginBottom: 10 }}>
                  Add {formatINR(2999 - cartSubtotal)} more for free express shipping!
                </div>
              )}

              <div className="summary-total">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>

              {step === 'cart' && (
                <button
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: 20 }}
                  onClick={() => setStep('checkout')}
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
