import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { getStripeConfig, createPaymentIntent } from '../lib/api';
import StripePaymentForm from './StripePaymentForm';
import { Button } from './ui/button';

// Global stripe promise
let stripePromise = null;

const getStripe = async () => {
  if (!stripePromise) {
    const config = await getStripeConfig();
    stripePromise = loadStripe(config.publishable_key);
  }
  return stripePromise;
};

const StripeWrapper = ({ amount, orderId, onSuccess, onError }) => {
  const [stripe, setStripe] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initStripe = async () => {
      try {
        setLoading(true);
        
        // Load Stripe
        const stripeInstance = await getStripe();
        setStripe(stripeInstance);
        
        // Create payment intent
        const { client_secret } = await createPaymentIntent({
          amount: Math.round(amount * 100), // Convert to cents
          currency: 'eur',
          order_id: orderId,
        });
        
        setClientSecret(client_secret);
      } catch (err) {
        console.error('Stripe initialization error:', err);
        setError('Failed to initialize payment. Please try again.');
        onError?.(err);
      } finally {
        setLoading(false);
      }
    };

    initStripe();
  }, [amount, orderId, onError]);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-on-background/60">Initializing secure payment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <span className="material-symbols-outlined text-6xl text-error mb-4">error</span>
        <p className="text-error mb-4">{error}</p>
        <Button onClick={() => window.location.reload()} variant="macos">
          Retry
        </Button>
      </div>
    );
  }

  const options = {
    clientSecret,
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#800020',
        colorBackground: '#fdfcfb',
        colorText: '#1a1a1a',
        colorDanger: '#b3261e',
        borderRadius: '8px',
        fontFamily: 'Manrope, sans-serif',
      },
    },
  };

  return (
    <Elements stripe={stripe} options={options}>
      <StripePaymentForm
        amount={amount}
        onSuccess={onSuccess}
        onError={onError}
      />
    </Elements>
  );
};

export default StripeWrapper;
