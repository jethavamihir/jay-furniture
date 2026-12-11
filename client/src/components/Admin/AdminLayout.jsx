/**
 * Jay Furniture — Admin Portal Layout with Luxury Sidebar & Header
 */
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Armchair, 
  PlusCircle, 
  MessageSquareText, 
  ExternalLink, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck, 
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminLayout = ({ children, title = 'Dashboard' }) => {
  const { adminUser, logout } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    {
      name: 'Overview Dashboard',
      path: '/admin',
      icon: LayoutDashboard,
      exact: true
    },
    {
      name: 'Products Manager',
      path: '/admin/products',
      icon: Armchair,
      exact: true
    },
    {
      name: 'Add New Product',
      path: '/admin/products/new',
      icon: PlusCircle,
      exact: true
    },
    {
      name: 'Customer Enquiries',
      path: '/admin/enquiries',
      icon: MessageSquareText,
      exact: true
    },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <div className="min-h-screen bg-[#F6F4F0] flex flex-col lg:flex-row text-charcoal-900">
      
      {/* Mobile Top Header */}
      <header className="lg:hidden bg-charcoal-950 text-white px-5 py-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-40">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gold-500 text-charcoal-950 flex items-center justify-center font-bold text-xs">
            J
          </div>
          <span className="font-bold text-sm tracking-tight text-white">
            JAY ADMIN
          </span>
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-white hover:bg-white/10"
          aria-label="Toggle Sidebar"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Admin Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#141312] text-white p-6 flex flex-col justify-between border-r border-white/10 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="space-y-8">
          
          {/* Brand Header */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <Link to="/admin" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gold-500 text-charcoal-950 flex items-center justify-center font-bold text-base shadow-md group-hover:bg-gold-400 transition-colors">
                J
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-tight text-base text-white">
                  JAY FURNITURE
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold">
                  Admin Control Portal
                </span>
              </div>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <span className="text-[10px] text-charcoal-400 uppercase tracking-widest font-bold px-3 block mb-2">
              Management
            </span>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-gold-500 text-charcoal-950 shadow-md font-extrabold'
                      : 'text-ivory-200 hover:bg-white/5 hover:text-gold-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {active && <ChevronRight className="w-4 h-4" />}
                </Link>
              );
            })}
          </nav>

          {/* Quick Shortcuts */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <span className="text-[10px] text-charcoal-400 uppercase tracking-widest font-bold px-3 block mb-1">
              Storefront
            </span>

            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs text-ivory-300 hover:text-white hover:bg-white/5 transition-colors font-medium"
            >
              <ExternalLink className="w-4 h-4 text-gold-400" />
              <span>Live Website ↗</span>
            </Link>
          </div>

        </div>

        {/* Admin Profile & Logout */}
        <div className="pt-6 border-t border-white/10 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-gold-500/30 flex items-center justify-center text-gold-400 font-bold text-xs">
              {adminUser?.username?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-white truncate">
                {adminUser?.username || 'Admin'}
              </span>
              <span className="text-[10px] text-ivory-400 truncate">
                {adminUser?.email || 'admin@jayfurniture.com'}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-red-400 text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

      </aside>

      {/* Main Content View Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Desktop Bar */}
        <header className="hidden lg:flex items-center justify-between px-8 py-5 bg-white border-b border-sand-200 shadow-sm sticky top-0 z-30">
          <div>
            <h1 className="text-xl font-bold text-charcoal-900 tracking-tight">
              {title}
            </h1>
            <span className="text-[11px] text-charcoal-400">
              Jay Furniture Management Console
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>System Online</span>
            </div>

            <Link
              to="/"
              target="_blank"
              className="btn-pill-dark py-1.5 px-4 text-xs flex items-center gap-1.5"
            >
              <span>View Storefront</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Content Children */}
        <main className="p-4 sm:p-8 space-y-6 flex-1">
          {children}
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;
