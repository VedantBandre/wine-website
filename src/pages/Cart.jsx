import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';

const Cart = () => {
  const { language, t } = useLanguage();
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    subtotal, 
    totalItems 
  } = useCart();

  const shipping = 0; // Free shipping
  const taxRate = 0.07; // 7% IGIC (Canary Islands tax)
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 text-center">
        <span className="material-symbols-outlined text-6xl text-on-background/20 mb-6">shopping_basket</span>
        <h1 className="text-4xl font-headline font-bold mb-4">{t('cart.emptyTitle') || 'Your cellar is empty'}</h1>
        <p className="text-on-background/60 mb-12 max-w-md mx-auto">{t('cart.emptyDesc') || 'Explore our unique collection of volcanic wines and start building your selection.'}</p>
        <Button asChild variant="macos" className="px-12 py-6 h-auto text-lg">
          <Link to="/wines">{t('nav.wines')}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 lg:py-20">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Content Area */}
        <div className="flex-1">
          <div className="mb-12">
            <h1 className="font-headline text-5xl font-bold text-on-background tracking-tight mb-4">{t('cart.title')}</h1>
            <p className="font-body text-on-background/70 max-w-lg">{t('cart.subtitle')}</p>
          </div>

          {/* Cart List */}
          <div className="space-y-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-4 sm:gap-6 pb-8 border-b border-outline/10">
                {/* Image */}
                <div className="w-full sm:w-32 h-48 sm:h-40 bg-surface-variant/50 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0">
                  {item.imageUrl ? (
                    <img
                      alt={item.name}
                      className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal"
                      src={item.imageUrl}
                    />
                  ) : (
                    <span className="material-symbols-outlined text-5xl sm:text-4xl text-on-surface-variant/50">wine_bar</span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Product Info */}
                  <div>
                    <span className="font-label text-xs uppercase tracking-widest text-primary font-bold">
                      {item.region}
                    </span>
                    <h3 className="font-headline text-xl sm:text-2xl font-semibold text-on-background mt-1">{item.name}</h3>
                    <p className="text-on-background/60 text-sm mt-1 font-body">750ml • {typeof item.variety === 'object' ? item.variety[language] : item.variety}</p>
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between gap-4 mt-auto">
                    {/* Quantity Controls */}
                    <div className="flex items-center bg-surface-variant/30 rounded-lg p-1 ambient-lift border border-outline/10">
                      <button
                        className="w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-background rounded-md transition-all text-on-background"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="w-12 sm:w-10 text-center font-headline font-bold text-lg text-on-background">{item.quantity}</span>
                      <button
                        className="w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-background rounded-md transition-all text-on-background"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-headline text-xl font-bold text-on-background">€{(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-on-background/40">€{parseFloat(item.price).toFixed(2)} ea</p>
                      )}
                    </div>

                    {/* Delete */}
                    <button
                      className="w-10 h-10 flex items-center justify-center text-on-background/40 hover:text-error transition-colors rounded-lg hover:bg-error/10"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gift Options Section */}
          <div className="mt-16 p-8 bg-surface-variant/30 rounded-xl border border-outline/10">
            <div className="flex items-start gap-6">
              <div className="bg-primary/10 p-3 rounded-full">
                <span className="material-symbols-outlined text-primary text-2xl">edit_note</span>
              </div>
              <div className="flex-1">
                <h4 className="font-headline text-xl font-semibold mb-2 text-on-background">{t('cart.personalTouch')}</h4>
                <p className="text-sm text-on-background/60 mb-6 font-body leading-relaxed">{t('cart.personalDesc')}</p>
                <textarea className="w-full bg-background border border-outline/20 rounded-lg p-4 text-sm focus:ring-primary focus:border-primary transition-all min-h-[100px] font-body text-on-background" placeholder={t('cart.placeholder')}></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="w-full lg:w-[400px]">
          <div className="sticky top-24 bg-surface-variant/20 p-8 rounded-2xl ambient-lift border border-outline/10">
            <h2 className="font-headline text-2xl font-bold mb-8 text-on-background">{t('cart.total')}</h2>
            <div className="space-y-6">
              <div className="flex justify-between items-center font-body">
                <span className="text-on-background/70">{t('cart.subtotal')} ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                <span className="font-headline font-semibold text-on-background">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center font-body">
                <span className="text-on-background/70">{t('cart.shipping')}</span>
                <span className="text-primary font-bold">{shipping === 0 ? t('cart.free') : `€${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center font-body">
                <span className="text-on-background/70">{t('cart.tax')}</span>
                <span className="font-headline font-semibold text-on-background">€{tax.toFixed(2)}</span>
              </div>
              <div className="pt-6 mt-6 border-t border-outline/10 flex justify-between items-end">
                <span className="font-headline text-lg font-bold text-on-background">{t('cart.total')}</span>
                <div className="text-right">
                  <p className="font-headline text-3xl font-bold text-primary">€{total.toFixed(2)}</p>
                  <p className="text-[10px] text-on-background/40 uppercase tracking-tighter">{t('cart.vatIncluded')}</p>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <Button asChild className="w-full bg-primary text-on-primary py-6 rounded-lg font-bold mac-bezel shadow-lg hover:brightness-110 active:scale-[0.98] transition-all h-auto">
                  <Link to="/checkout">
                    {t('cart.checkout')}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full py-3 rounded-lg font-bold h-auto">
                  <Link to="/wines">
                    <span className="material-symbols-outlined text-sm mr-2">arrow_back</span>
                    Continue Shopping
                  </Link>
                </Button>
                <div className="flex items-center justify-center gap-2 text-on-background/40 text-xs font-label opacity-70">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  {t('cart.secure')}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
