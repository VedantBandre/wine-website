import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(formData);
      navigate('/');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-8 py-20">
      <div className="macos-window p-8 rounded-xl shadow-2xl">
        <h1 className="text-4xl font-headline font-bold text-on-background mb-8 tracking-tight">Login</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Username</label>
            <input 
              required
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              placeholder="Username"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-on-background/40 mb-2">Password</label>
            <input 
              required
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-surface-variant/30 border border-outline/10 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="p-4 bg-error/10 border border-error/20 text-error rounded-lg flex items-center gap-3 text-sm">
              <span className="material-symbols-outlined text-base">error</span>
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            disabled={loading}
            className="w-full py-6 rounded-xl text-lg font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all bg-primary text-on-primary h-auto"
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-on-background/60">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-bold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
