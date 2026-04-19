import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { getWine } from '../lib/api';
import { Button } from '../components/ui/button';

const ProductDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [wine, setWine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchWine = async () => {
      try {
        setLoading(true);
        const data = await getWine(id);
        setWine(data);
      } catch (err) {
        console.error('Error fetching wine:', err);
        setError('Failed to load wine details.');
      } finally {
        setLoading(false);
      }
    };
    fetchWine();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-on-background/60 font-body">Discovering the vintage...</p>
      </div>
    );
  }

  if (error || !wine) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 text-center text-error">
        <span className="material-symbols-outlined text-6xl mb-4">error</span>
        <p className="font-body">{error || 'Wine not found'}</p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => window.history.back()}
        >
          {t('common.goBack')}
        </Button>
      </div>
    );
  }

  const displayVariety = language === 'es' ? wine.variety_es : wine.variety_en;
  const displayDescription = language === 'es' ? wine.description_es : wine.description_en;

  const handleAddToCart = () => {
    addToCart({
      id: wine.id,
      name: wine.name,
      price: wine.price,
      imageUrl: wine.imageUrl || wine.image,
      variety: language === 'es' ? wine.variety_es : wine.variety_en,
      region: wine.region
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8">
      {/* Breadcrumbs */}
      <nav className="mb-12 flex gap-3 text-label-md text-on-background/50 uppercase tracking-widest font-medium text-xs">
        <Link to="/" className="hover:text-primary transition-colors">{t('nav.story')}</Link>
        <span className="text-outline">/</span>
        <Link to="/wines" className="hover:text-primary transition-colors">{t('nav.wines')}</Link>
        <span className="text-outline">/</span>
        <span className="text-on-background">{wine.name}</span>
      </nav>

      {/* Product Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
        {/* Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="relative bg-surface-variant overflow-hidden rounded-xl aspect-[4/5] flex items-center justify-center group shadow-2xl shadow-on-background/5">
            {(wine.image || wine.imageUrl) ? (
              <img
                alt={`${wine.name} Bottle`}
                className="h-full w-full object-cover mix-blend-multiply dark:mix-blend-normal"
                src={wine.imageUrl || wine.image}
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-on-surface-variant/50">
                <span className="material-symbols-outlined text-8xl mb-4">wine_bar</span>
                <span className="text-lg font-headline">{wine.name}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/10 to-transparent"></div>
          </div>
        </div>

        {/* Purchase Sidebar */}
        <div className="lg:col-span-5 sticky top-32">
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-4 text-on-background">{wine.name}</h1>
              <p className="text-headline-md italic text-primary mb-6">{displayVariety} • {wine.region}</p>
              <div className="flex items-center gap-2 mb-8">
                <div className="flex text-primary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>star_half</span>
                </div>
                <span className="text-label-md text-on-background/50">(48 {t('product.reviews')})</span>
              </div>
              <div className="text-4xl font-headline font-bold text-on-background">€{parseFloat(wine.price).toFixed(2)}</div>
            </div>

            {/* Purchase Card */}
            <div className="bg-surface-variant/30 p-8 rounded-xl flex flex-col gap-6 shadow-sm border border-outline/10">
              <div className="flex items-center gap-3 text-green-700 dark:text-green-400 font-semibold">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>{wine.stock > 0 ? t('product.available') : t('product.outOfStock')}</span>
              </div>
              <div className="space-y-4">
                <Button
                  className={`w-full h-14 px-8 rounded-lg font-bold flex items-center justify-center gap-2 active:opacity-80 active:scale-[0.98] transition-all ${
                    added
                      ? 'bg-green-600 hover:bg-green-600 text-white border-green-600'
                      : 'macos-button-primary'
                  }`}
                  onClick={handleAddToCart}
                  disabled={added}
                >
                  <span className="flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">
                      {added ? 'check_circle' : 'shopping_cart'}
                    </span>
                    {!added && <span>{t('common.addToCart')}</span>}
                  </span>
                </Button>
                <div className="relative py-4 px-6 border border-outline/30 rounded-lg flex items-center justify-between cursor-pointer hover:bg-surface-variant transition-colors">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{t('product.subscribe')}</span>
                    <span className="text-xs text-on-background/60">{t('product.subscribeDesc')}</span>
                  </div>
                  <div className="text-primary font-bold">{t('product.save')}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-outline/20 flex items-center justify-between text-xs text-on-background/40 uppercase tracking-widest font-bold">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                  {t('product.freeShipping')}
                </div>
              </div>
            </div>

            {/* Specs Summary */}
            <div className="grid grid-cols-2 gap-y-6 pt-4 border-t border-outline-variant/20">
              <div>
                <div className="text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Vintage</div>
                <div className="font-bold">2021</div>
              </div>
              <div>
                <div className="text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Region</div>
                <div className="font-bold">{wine.region}</div>
              </div>
              <div>
                <div className="text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Body</div>
                <div className="font-bold italic">Full & Earthy</div>
              </div>
              <div>
                <div className="text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Alcohol</div>
                <div className="font-bold">14.5%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Narrative Section */}
      <section className="mb-32 py-24 bg-tertiary text-on-tertiary -mx-6 md:-mx-12 px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative h-[600px] rounded-xl overflow-hidden shadow-2xl">
          <img 
            alt="Volcanic Soil" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1506306573027-dac213c32f77?q=80&w=2000&auto=format&fit=crop" 
          />
          <div className="absolute inset-0 bg-primary/10"></div>
        </div>
        <div className="max-w-xl">
          <h2 className="text-5xl font-bold mb-8 italic">Born from Fire</h2>
          <p className="text-lg leading-relaxed mb-8 font-body opacity-90">
            {displayDescription}
          </p>
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-on-tertiary-container flex items-center gap-3">
                <span className="h-[1px] w-12 bg-on-tertiary-container"></span>
                Tasting Profile
              </h3>
              <div className="flex gap-12">
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-4xl mb-2">flare</span>
                  <span className="text-xs uppercase font-bold tracking-tighter">Mineral</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-4xl mb-2">nutrition</span>
                  <span className="text-xs uppercase font-bold tracking-tighter">Dark Cherry</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-4xl mb-2">grain</span>
                  <span className="text-xs uppercase font-bold tracking-tighter">Pepper</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
