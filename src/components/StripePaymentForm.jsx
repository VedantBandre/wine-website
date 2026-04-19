import React, { useState, useEffect } from 'react';
import {
  useStripe,
  useElements,
  PaymentElement,
} from '@stripe/react-stripe-js';
import { Button } from './ui/button';

const StripePaymentForm = ({ amount, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
      redirect: 'if_required',
    });

    if (error) {
      setMessage(error.message);
      onError?.(error.message);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess?.(paymentIntent);
    } else {
      setMessage('Payment processing...');
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border border-outline/20 rounded-lg bg-surface-variant/20">
        <PaymentElement
          options={{
            layout: {
              type: 'tabs',
              defaultCollapsed: false,
            },
            business: {
              name: 'Heritage Digital Wines',
            },
          }}
        />
      </div>

      {message && (
        <div className={`p-4 rounded-lg text-sm ${
          message.includes('success') || message.includes('processing')
            ? 'bg-green-600/10 text-green-600 border border-green-600/20'
            : 'bg-error/10 text-error border border-error/20'
        }`}>
          {message}
        </div>
      )}

      <Button
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full h-14 rounded-lg font-bold text-lg bg-primary text-on-primary hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            Processing...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">lock</span>
            Pay €{amount.toFixed(2)}
          </span>
        )}
      </Button>

      <p className="text-center text-xs text-on-background/40 flex items-center justify-center gap-1">
        <span className="material-symbols-outlined text-sm">shield</span>
        Secure payment by Stripe
      </p>
    </form>
  );
};

export default StripePaymentForm;
