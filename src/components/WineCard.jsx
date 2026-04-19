import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

const WineCard = ({ id, variety, name, description, price, imageUrl, image, category, region }) => {
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  // Use imageUrl if provided, otherwise fall back to image (API returns imageUrl)
  const finalImageUrl = imageUrl || image;

  const displayVariety = typeof variety === 'object' ? variety[language] : (language === 'es' ? variety : variety);
  const displayDescription = typeof description === 'object' ? description[language] : (language === 'es' ? description : description);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, imageUrl: finalImageUrl, variety, region });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="macos-window group flex flex-col h-full rounded-xl transition-all hover:ambient-lift">
      <Link to={`/product/${id}`}>
        <div className="macos-window-header flex justify-center">
          <span className="text-[9px] font-bold uppercase tracking-widest text-on-background/40">{displayVariety}</span>
        </div>
      </Link>
      <div className="p-8 flex flex-col h-full">
        <Link to={`/product/${id}`}>
          <div className="relative mb-8 overflow-hidden rounded bg-surface-variant h-80 flex items-center justify-center">
            {finalImageUrl ? (
              <img
                className="h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-multiply dark:mix-blend-normal"
                alt={`${name} bottle label`}
                src={finalImageUrl}
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-on-surface-variant/50">
                <span className="material-symbols-outlined text-6xl mb-2">wine_bar</span>
                <span className="text-sm">{name}</span>
              </div>
            )}
          </div>
          <h3 className="text-2xl font-headline text-primary mb-3">{name}</h3>
        </Link>
        <p className="text-on-background/60 text-sm mb-8 leading-relaxed font-light line-clamp-3">
          {displayDescription}
        </p>
        <div className="mt-auto pt-6 border-t border-outline/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xl font-headline text-on-background">€{parseFloat(price).toFixed(2)}</span>
          <Button
            variant={added ? "default" : "macos"}
            size="macos"
            className={`w-full sm:w-[9rem] h-9 py-0 px-2 text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center ${
              added ? 'bg-green-600 text-white border-green-600' : 'text-primary'
            }`}
            onClick={handleAddToCart}
            disabled={added}
          >
            <span className="flex items-center justify-center">
              {added ? (
                <span className="material-symbols-outlined text-lg">check_circle</span>
              ) : (
                <span>{t('common.addToCart')}</span>
              )}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WineCard;
