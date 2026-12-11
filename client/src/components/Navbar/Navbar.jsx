/**
 * Jay Furniture — Modern Floating Minimalist Navbar (Matching Reference Slide 1 & 5)
 */
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  ChevronDown, 
  MessageSquare,
  Search,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { openWhatsApp, buildCustomDesignMessage } from '../../utils/whatsapp';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount, totalQuantity, openDrawer } = useOrderSelection();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesDropdownOpen(false);
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const categories = [
    { name: 'Wardrobes', slug: 'wardrobes' },
    { name: 'Beds', slug: 'beds' },
    { name: 'Dressing Tables', slug: 'dressing-tables' },
    { name: 'Living & Sofas', slug: 'sofas' },
    { name: 'Dining Sets', slug: 'dining' },
    { name: 'TV & Media Units', slug: 'tv-units' },
    { name: 'Modular Kitchens', slug: 'modular-kitchens' },
    { name: 'Study & Desks', slug: 'study-desks' },
    { name: 'Shoe & Entryway Units', slug: 'entryway-units' },
    { name: 'Custom Bespoke Designs', slug: 'custom-furniture' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        
        {/* Floating Navbar Container */}
        <div className={`transition-all duration-300 rounded-full px-5 sm:px-7 py-3 flex items-center justify-between border ${
          isScrolled 
            ? 'bg-charcoal-950/90 text-white backdrop-blur-md shadow-floating border-white/10' 
            : 'bg-white/90 text-charcoal-900 backdrop-blur-md shadow-soft-card border-sand-200/80'
        }`}>
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:bg-gold-500 group-hover:text-charcoal-950 transition-colors">
              J
            </div>
            <div className="flex flex-col">
              <span className={`font-bold tracking-tight text-sm sm:text-base leading-none ${isScrolled ? 'text-white' : 'text-charcoal-950'}`}>
                JAY FURNITURE
              </span>
              <span className="text-[8px] uppercase tracking-widest text-gold-600 font-semibold">
                Modular Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-bold uppercase tracking-wider">
            
            <Link 
              to="/" 
              className={`transition-colors hover:text-gold-500 ${location.pathname === '/' ? 'text-gold-500 font-extrabold' : ''}`}
            >
              Home
            </Link>

            {/* Categories Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 transition-colors hover:text-gold-500 ${
                  location.pathname.startsWith('/category') ? 'text-gold-500 font-extrabold' : ''
                }`}
                aria-expanded={categoriesDropdownOpen}
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {categoriesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white text-charcoal-900 rounded-2xl shadow-xl border border-sand-200 py-3 mt-2 animate-fadeIn z-50">
                  <div className="px-4 py-1 text-[10px] text-charcoal-400 font-bold uppercase tracking-wider border-b border-sand-200">
                    Modular Types
                  </div>
                  <div className="py-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        className="block px-4 py-1.5 text-xs text-charcoal-700 hover:text-gold-600 hover:bg-sand-50 transition-colors font-medium"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-sand-200 px-4">
                    <Link
                      to="/products"
                      className="text-[11px] text-charcoal-900 hover:text-gold-600 font-bold flex items-center justify-between"
                    >
                      <span>All Collections</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/products" 
              className={`transition-colors hover:text-gold-500 ${location.pathname === '/products' ? 'text-gold-500 font-extrabold' : ''}`}
            >
              Catalog
            </Link>

            <Link 
              to="/gallery" 
              className={`flex items-center gap-1 transition-colors hover:text-gold-500 ${location.pathname === '/gallery' ? 'text-gold-500 font-extrabold' : ''}`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-gold-500" />
              <span>Gallery</span>
            </Link>

            <Link 
              to="/about" 
              className={`transition-colors hover:text-gold-500 ${location.pathname === '/about' ? 'text-gold-500 font-extrabold' : ''}`}
            >
              About
            </Link>

            <Link 
              to="/contact" 
              className={`transition-colors hover:text-gold-500 ${location.pathname === '/contact' ? 'text-gold-500 font-extrabold' : ''}`}
            >
              Contact
            </Link>

          </nav>

          {/* Quick Search & Actions */}
          <div className="flex items-center space-x-3">
            
            {/* Search Pill Input */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className={`pl-8 pr-3 py-1.5 rounded-full text-xs transition-all w-36 focus:w-48 focus:outline-none border ${
                  isScrolled 
                    ? 'bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-gold-400' 
                    : 'bg-sand-100/80 border-sand-200 text-charcoal-900 placeholder:text-charcoal-400 focus:border-charcoal-900'
                }`}
              />
              <Search className={`w-3.5 h-3.5 absolute left-2.5 ${isScrolled ? 'text-white/60' : 'text-charcoal-400'}`} />
            </form>

            {/* WhatsApp Pill */}
            <button
              onClick={() => openWhatsApp(buildCustomDesignMessage())}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-sm hover:bg-[#1EBE5D] transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </button>

            {/* Order Selection Trigger Badge */}
            <button
              onClick={openDrawer}
              className={`relative p-2 rounded-full transition-all ${
                isScrolled 
                  ? 'bg-white/15 text-white hover:bg-gold-500 hover:text-charcoal-950' 
                  : 'bg-sand-100 text-charcoal-900 hover:bg-charcoal-900 hover:text-white'
              }`}
              aria-label="View Selected Items for Enquiry"
              title="View Selected Items"
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-charcoal-950 ring-2 ring-white">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-1.5 rounded-full transition-colors ${
                isScrolled ? 'text-white' : 'text-charcoal-900'
              }`}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-xl text-white p-6 flex flex-col justify-between pointer-events-auto overflow-y-auto animate-fadeIn">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gold-500 text-charcoal-950 flex items-center justify-center font-bold text-xs">
                  J
                </div>
                <span className="font-bold tracking-tight text-lg text-white">
                  JAY FURNITURE
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-white/10 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-sm font-semibold tracking-wider uppercase">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">Home</Link>
              <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">All Furniture Catalog</Link>
              <Link to="/gallery" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-gold-400 font-bold">Installation Gallery</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">About Us</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">Contact & Showroom</Link>
            </div>

            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold block mb-3">
                Categories
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg bg-white/5 text-ivory-200 hover:text-gold-400"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openWhatsApp(buildCustomDesignMessage());
              }}
              className="w-full btn-whatsapp py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp Design Concierge</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;
