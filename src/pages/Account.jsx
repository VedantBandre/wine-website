import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getMyOrders } from '../lib/api';
import { Button } from '../components/ui/button';

const Account = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getMyOrders();
      setOrders(data);
      setShowOrders(true);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-8 py-20 text-center">
        <span className="material-symbols-outlined text-6xl text-on-background/20 mb-6">lock</span>
        <h1 className="text-4xl font-headline font-bold mb-4">{t('account.signIn')}</h1>
        <p className="text-on-background/60 mb-8">{t('account.signInDesc')}</p>
        <Button asChild className="px-12 py-6 h-auto text-lg">
          <Link to="/login">{t('account.signInButton')}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-headline font-bold text-on-background mb-4">{t('account.title')}</h1>
        <p className="text-on-background/60">{t('account.subtitle')}</p>
      </div>

      {/* Account Info Card */}
      <div className="macos-window rounded-xl overflow-hidden mb-12">
        <div className="macos-window-header flex justify-between items-center px-4">
          <span className="text-xs font-bold uppercase tracking-widest text-on-background/40">{t('account.profileInfo')}</span>
        </div>
        <div className="p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-primary">person</span>
            </div>
            <div>
              <h2 className="text-2xl font-headline font-bold text-on-background">
                {user?.first_name} {user?.last_name}
              </h2>
              <p className="text-on-background/60">{user?.email}</p>
              <p className="text-sm text-on-background/40">@{user?.username}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">{t('account.username')}</label>
              <p className="text-on-background font-medium">{user?.username}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">{t('account.email')}</label>
              <p className="text-on-background font-medium">{user?.email}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">{t('account.firstName')}</label>
              <p className="text-on-background font-medium">{user?.first_name || '-'}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">{t('account.lastName')}</label>
              <p className="text-on-background font-medium">{user?.last_name || '-'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <Button
          variant="macos"
          size="macos"
          onClick={fetchOrders}
          disabled={loading}
          className="flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">receipt_long</span>
          {loading ? '...' : t('account.viewOrders')}
        </Button>
        <Button
          variant="outline"
          size="macos"
          onClick={handleLogout}
          className="flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          {t('account.signOut')}
        </Button>
      </div>

      {/* Orders Section */}
      {showOrders && (
        <div className="macos-window rounded-xl overflow-hidden">
          <div className="macos-window-header px-4">
            <span className="text-xs font-bold uppercase tracking-widest text-on-background/40">{t('account.orderHistory')}</span>
          </div>
          <div className="p-8">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-on-background/20 mb-4">shopping_basket</span>
                <p className="text-on-background/60">{t('account.noOrders')}</p>
                <Button asChild variant="macos" className="mt-4">
                  <Link to="/wines">{t('account.startShopping')}</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-outline/10 rounded-lg">
                    <div>
                      <p className="font-bold text-on-background">Order #{order.id}</p>
                      <p className="text-sm text-on-background/60">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-primary">{order.status}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-headline font-bold text-on-background">
                        €{parseFloat(order.total_amount).toFixed(2)}
                      </p>
                      <Button asChild variant="ghost" size="sm">
                        <Link to={`/track/${order.id}`}>{t('account.trackOrder')}</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;
