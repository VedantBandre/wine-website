import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';

const Layout = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { toggleLanguage, t } = useLanguage();
  const { totalItems } = useCart();
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-background text-on-surface transition-colors duration-300">
      <div className="fixed inset-0 texture-overlay z-50 pointer-events-none"></div>
      
      {/* TopNavBar: Premium Desktop Style */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-outline/20">
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-lg font-bold text-primary font-headline flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">landscape</span>
              Heritage Digital
            </Link>
            <div className="hidden md:flex gap-6 items-center font-label text-sm font-medium tracking-tight">
              <Link to="/" className="text-on-background/70 hover:text-primary transition-colors">{t('nav.story')}</Link>
              <Link to="/wines" className="text-on-background/70 hover:text-primary transition-colors">{t('nav.wines')}</Link>
              <a href="#" className="text-on-background/70 hover:text-primary transition-colors">{t('nav.visit')}</a>
              <a href="#" className="text-on-background/70 hover:text-primary transition-colors">{t('nav.heritage')}</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-on-background/80 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full text-primary hover:bg-surface-variant dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
              >
                <span className="material-symbols-outlined text-xl">
                  {isDarkMode ? 'light_mode' : 'dark_mode'}
                </span>
              </Button>
              <Button
                variant="macos"
                size="macos"
                onClick={toggleLanguage}
                className="min-w-[3.5rem] text-primary"
              >
                {t('common.switchLang')}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="w-8 h-8 rounded-full text-primary hover:bg-surface-variant dark:hover:bg-white/10 transition-colors"
                aria-label="My Account"
              >
                <Link to={isAuthenticated ? "/account" : "/login"}>
                  <span className="material-symbols-outlined text-xl">
                    {isAuthenticated ? 'person' : 'login'}
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
