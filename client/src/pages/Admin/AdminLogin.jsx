/**
 * Jay Furniture — Admin Login Page
 */
import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, User, ArrowRight, ShieldCheck, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminLogin = () => {
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('admin@jayfurniture.com');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect to /admin
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(identifier.trim(), password);
      const from = location.state?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = () => {
    setIdentifier('admin@jayfurniture.com');
    setPassword('Admin@123');
  };

  return (
    <div className="min-h-screen bg-grid-pattern bg-[#F6F4F0] flex items-center justify-center p-4 sm:p-6">
      
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-floating border border-sand-200/80 space-y-6 relative overflow-hidden">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-charcoal-900 text-gold-400 flex items-center justify-center font-bold text-xl mx-auto shadow-md">
            J
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
            Admin Portal Login
          </h1>
          <p className="text-xs text-charcoal-500 font-light">
            Sign in to manage Jay Furniture products, inquiries, and orders.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
              Email or Username
            </label>
            <div className="relative">
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="admin@jayfurniture.com"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 focus:ring-1 focus:ring-charcoal-900 bg-sand-50/50 font-medium"
              />
              <Mail className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 focus:ring-1 focus:ring-charcoal-900 bg-sand-50/50 font-medium"
              />
              <Lock className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

        {/* Quick Credentials Helper Card */}
        <div className="p-4 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-charcoal-700">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
              <span>Default Credentials:</span>
            </span>
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-gold-600 hover:underline text-[10px] font-bold uppercase"
            >
              Auto Fill
            </button>
          </div>
          <div className="font-mono text-[11px] text-charcoal-600 bg-white p-2 rounded-lg border border-sand-200">
            <div>User: <strong>admin@jayfurniture.com</strong></div>
            <div>Pass: <strong>Admin@123</strong></div>
          </div>
        </div>

        {/* Back to Home link */}
        <div className="text-center pt-2">
          <Link to="/" className="text-xs text-charcoal-500 hover:text-charcoal-900 font-medium">
            ← Return to Storefront
          </Link>
        </div>

      </div>

    </div>
  );
};

export default AdminLogin;
