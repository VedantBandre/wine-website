import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { getDeliveryUpdates } from '../lib/api';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';

const TrackOrder = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const success = searchParams.get('success');
  const { language, t } = useLanguage();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchUpdates();
    }
  }, [id]);

  const fetchUpdates = async () => {
    try {
      setLoading(true);
      const data = await getDeliveryUpdates(id);
      setUpdates(data);
    } catch (err) {
      console.error('Error fetching updates:', err);
      setError('Failed to load delivery updates.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-8 py-20">
      {success && (
        <div className="mb-8 p-6 bg-green-600/10 border border-green-600/20 rounded-xl flex items-center gap-4">
          <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
          <div>
            <p className="font-bold text-green-600">Payment Successful!</p>
            <p className="text-green-600/70">Your order has been placed and is being processed.</p>
          </div>
        </div>
      )}

      <div className="text-center mb-16">
        <h1 className="text-5xl font-headline font-bold text-on-background mb-4">Track Order</h1>
        <p className="text-on-background/60">Order #{id}</p>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-background/60">Fetching updates...</p>
        </div>
      ) : error ? (
        <div className="text-center py-20 text-error">
          <span className="material-symbols-outlined text-6xl mb-4">error</span>
          <p>{error}</p>
        </div>
      ) : updates.length === 0 ? (
        <div className="macos-window p-12 text-center rounded-xl bg-surface-variant/10">
          <span className="material-symbols-outlined text-6xl text-on-background/20 mb-6">local_shipping</span>
          <h2 className="text-2xl font-headline font-bold mb-4">No updates yet</h2>
          <p className="text-on-background/60 mb-8 max-w-md mx-auto">Your order has been received and is being prepared for shipment. Check back soon for tracking updates.</p>
          <Button asChild variant="outline">
            <Link to="/">Return to Story</Link>
          </Button>
        </div>
      ) : (
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-outline/20"></div>
          
          <div className="space-y-12">
            {updates.map((update, index) => (
              <div key={update.id} className="relative flex items-start gap-12 group">
                {/* Dot */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center z-10 border-4 border-background shadow-lg transition-all ${
                  index === 0 ? 'bg-primary text-on-primary scale-110' : 'bg-surface-variant text-on-surface-variant'
                }`}>
                  <span className="material-symbols-outlined">
                    {index === 0 ? 'stars' : 'check'}
                  </span>
                </div>
                
                <div className="flex-1 pt-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h3 className={`text-xl font-bold ${index === 0 ? 'text-primary' : 'text-on-background'}`}>
                      {update.status_update}
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-widest text-on-background/30">
                      {new Date(update.timestamp).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="text-on-background/60 leading-relaxed max-w-2xl">
                    {language === 'es' ? update.description_es : update.description_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
