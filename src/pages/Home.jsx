import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import WineCard from '../components/WineCard';
import { getWines } from '../lib/api';
import { useLanguage } from '../context/LanguageContext';
import heroBg from '../assets/hero-bg.jpg';
import heritageBg from '../assets/heritage-bg.jpg';

const Home = () => {
  const { t } = useLanguage();
  const [featuredWines, setFeaturedWines] = useState([]);

  useEffect(() => {
    const fetchFeaturedWines = async () => {
      try {
        const data = await getWines();
        setFeaturedWines(data.slice(0, 3));
      } catch (err) {
        console.error('Error fetching featured wines:', err);
      }
    };
    fetchFeaturedWines();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            alt="Cinematic wide shot of a volcanic vineyard in Lanzarote at sunset" 
            src={heroBg} 
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white font-label text-[10px] uppercase tracking-[0.3em] mb-8 rounded">{t('home.hero.est')}</span>
            <h1 className="text-6xl md:text-8xl font-headline text-white leading-[1.1] mb-8">
              {t('home.hero.headline')}
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-body max-w-xl mb-12 leading-relaxed font-light">
              {t('home.hero.subheadline')}
            </p>
            <div className="flex gap-4">
              <Link to="/wines" className="macos-button-primary px-10 py-4 rounded-lg font-label uppercase tracking-widest text-xs font-bold text-center">
                {t('home.hero.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="macos-window rounded-xl">
                <div className="macos-window-header">
                </div>
                <img 
                  className="w-full object-cover aspect-[4/5] dark:opacity-90" 
                  alt="Extreme close-up of dark volcanic soil with a single vine leaf" 
                  src={heritageBg} 
                />
              </div>
            </div>
            <div className="flex flex-col">
              <h2 className="text-5xl font-headline text-on-background mb-10 leading-tight">{t('home.heritage.headline')}</h2>
              <div className="space-y-8 text-on-background/70 leading-relaxed font-body font-light text-lg">
                <p>
                  {t('home.heritage.p1')}
                </p>
                <p>
                  {t('home.heritage.p2')}
                </p>
              </div>
              <div className="mt-12 pt-12 border-t border-outline/30 flex gap-12">
                <div className="flex flex-col">
                  <span className="text-4xl font-headline text-primary">300</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-on-background/50 font-bold mt-1">{t('home.heritage.stat1')}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-headline text-primary">100%</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-on-background/50 font-bold mt-1">{t('home.heritage.stat2')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection: Signature Vintages */}
      <section className="py-32 bg-surface-variant/30 border-y border-outline/10">
        <div className="max-w-7xl mx-auto px-8 mb-20">
          <span className="text-primary font-label text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">{t('home.collection.subtitle')}</span>
          <h2 className="text-5xl font-headline text-on-background">{t('home.collection.headline')}</h2>
        </div>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredWines.map((wine, index) => (
            <WineCard key={index} {...wine} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
