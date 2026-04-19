import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { createOrder } from '../lib/api';
import { Button } from '../components/ui/button';
import StripeWrapper from '../components/StripeWrapper';

const Checkout = () => {
  const { t } = useLanguage();
  const { cartItems, subtotal, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    address: '',
    city: '',
    postal_code: '',
    country: 'Spain',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const taxRate = 0.07;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Create order first (pending payment)
      const orderData = {
        ...formData,
        total_amount: total.toFixed(2),
        status: 'Pending',
        items: cartItems.map(item => ({
          wine: item.id,
          quantity: item.quantity
        }))
      };

      const response = await createOrder(orderData);
      setOrderId(response.id);
      setShowPayment(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = async (paymentIntent) => {
    // Payment successful, navigate to confirmation
    clearCart();
    navigate(`/track/${orderId}?success=true`);
  };

  const handlePaymentError = (errorMessage) => {
    setError(errorMessage);
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 lg:py-20">
      <h1 className="text-5xl font-headline font-bold text-on-background mb-12 tracking-tight">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Shipping Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleShippingSubmit} className="space-y-8">
            <div className="macos-window p-8 rounded-xl">
              <h2 className="text-2xl font-headline font-bold mb-8 text-on-background">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Full Name</label>
                  <input 
                    required
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Enrique Velázquez"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Email Address</label>
                  <input 
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="enrique@lanzarote.es"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Shipping Address</label>
                  <textarea 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Calle Volcán 42"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">City</label>
                  <input 
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Arrecife"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Postal Code</label>
                  <input 
                    required
                    name="postal_code"
                    value={formData.postal_code}
                    onChange={handleChange}
                    className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="35500"
                  />
                </div>
              </div>
            </div>

            {!showPayment ? (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 rounded-xl text-lg font-bold shadow-2xl hover:brightness-110 active:scale-[0.98] transition-all bg-primary text-on-primary h-auto"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">lock</span>
                    Continue to Payment
                  </span>
                )}
              </Button>
            ) : (
              <div className="macos-window p-8 rounded-xl">
                <h2 className="text-2xl font-headline font-bold mb-4 text-on-background">Payment</h2>
                <p className="text-on-background/60 text-sm mb-6">
                  Complete your purchase securely with Stripe
                </p>
                <StripeWrapper
                  amount={total}
                  orderId={orderId}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                />
              </div>
            )}

            {error && (
              <div className="p-4 bg-error/10 border border-error/20 text-error rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined">error</span>
                <span className="text-sm">{error}</span>
              </div>
            )}
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 macos-window p-8 rounded-xl bg-surface-variant/10">
            <h2 className="text-2xl font-headline font-bold mb-8 text-on-background">Order Summary</h2>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 mb-8 scrollbar-thin">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-16 h-20 bg-surface-variant/50 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal" />
                    ) : (
                      <span className="material-symbols-outlined text-2xl text-on-surface-variant/50">wine_bar</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-on-background text-sm">{item.name}</h4>
                    <p className="text-xs text-on-background/60">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-bold text-on-background">€{(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            
            <div className="space-y-4 pt-6 border-t border-outline/10">
              <div className="flex justify-between text-sm">
                <span className="text-on-background/60">Subtotal</span>
                <span className="font-bold text-on-background">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-on-background/60">Shipping</span>
                <span className="text-primary font-bold">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-on-background/60">Tax (IGIC)</span>
                <span className="font-bold text-on-background">€{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl pt-4 border-t border-outline/20">
                <span className="font-headline font-bold text-on-background">Total</span>
                <span className="font-headline font-bold text-primary">€{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
