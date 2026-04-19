import React, { useState, useMemo, useEffect } from 'react';
import WineCard from '../components/WineCard';
import { useLanguage } from '../context/LanguageContext';
import { getWines } from '../lib/api';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Button } from '../components/ui/button';

const Wines = () => {
  const { t } = useLanguage();
  const [wines, setWines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const fetchWines = async () => {
      try {
        setLoading(true);
        const data = await getWines();
        setWines(data);
      } catch (err) {
        console.error('Error fetching wines:', err);
        setError('Failed to load wines. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchWines();
  }, []);

  const categories = [
    { key: 'all', label: t('wines.categories.all') },
    { key: 'Red', label: t('wines.categories.red') },
    { key: 'White', label: t('wines.categories.white') },
    { key: 'Rosé', label: t('wines.categories.rose') }
  ];

  const filteredAndSortedWines = useMemo(() => {
    let result = [...wines];

    // Filter using stable keys that match the data category
    if (categoryFilter !== 'all') {
      result = result.filter(wine => wine.category === categoryFilter);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [wines, categoryFilter, sortBy]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-on-background/60 font-body">Loading our collection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 text-center text-error">
        <span className="material-symbols-outlined text-6xl mb-4">error</span>
        <p className="font-body">{error}</p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      {/* Header Section */}
      <div className="mb-12">
        <h1 className="text-5xl font-headline font-bold text-on-background mb-4">
          {t('wines.headline')}
        </h1>
        <p className="text-on-background/60 font-body leading-relaxed w-full">
          {t('wines.subheadline')}
        </p>
      </div>

      {/* Filter Bar Section */}
      <div className="flex flex-col sm:flex-row gap-8 items-center justify-center mb-16 pb-8 border-b border-outline/10">
        {/* Category Filter */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-background/30 h-4">
            {t('wines.category')}
          </span>
          <div className="flex bg-surface-variant/30 p-1 rounded-lg border border-outline/10 min-h-[40px] items-center">
            {categories.map(cat => (
              <Button
                key={cat.key}
                variant="ghost"
                size="sm"
                onClick={() => setCategoryFilter(cat.key)}
                className={`px-5 py-1.5 h-8 text-[11px] font-bold transition-all hover:bg-transparent min-w-[80px] ${
                  categoryFilter === cat.key
                    ? 'bg-background text-primary shadow-sm' 
                    : 'text-on-background/60 hover:text-on-background'
                }`}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Sort Filter */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-background/30 h-4">
            {t('wines.sortBy')}
          </span>
          <Select 
            value={sortBy}
            onValueChange={setSortBy}
          >
            <SelectTrigger className="w-[200px] h-10 bg-surface-variant/30 border-outline/10 text-xs font-bold">
              <SelectValue placeholder={t('wines.sortBy')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">{t('wines.sortOptions.featured')}</SelectItem>
              <SelectItem value="newest">{t('wines.sortOptions.newest')}</SelectItem>
              <SelectItem value="price-asc">{t('wines.sortOptions.lowHigh')}</SelectItem>
              <SelectItem value="price-desc">{t('wines.sortOptions.highLow')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredAndSortedWines.map((wine) => (
          <WineCard key={wine.id} {...wine} />
        ))}
      </div>

      {filteredAndSortedWines.length === 0 && (
        <div className="py-20 text-center">
          <span className="material-symbols-outlined text-6xl text-on-background/20 mb-4">search_off</span>
          <p className="text-on-background/60 font-body">{t('wines.noResults')}</p>
        </div>
      )}
    </div>
  );
};

export default Wines;
