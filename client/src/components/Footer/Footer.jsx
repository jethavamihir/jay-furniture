/**
 * Jay Furniture — Luxury Footer (with Gallery & Modular Categories)
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';
import { openWhatsApp, buildCustomDesignMessage } from '../../utils/whatsapp';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="bg-charcoal-950 text-ivory-100 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand Philosophy (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-flex flex-col group">
              <span className="font-serif text-2xl font-bold tracking-widest text-white group-hover:text-gold-400 transition-colors">
                JAY FURNITURE
              </span>
              <span className="text-[10px] tracking-cinematic text-gold-400 font-semibold uppercase">
                BESPOKE & MODULAR INTERIORS
              </span>
            </Link>

            <p className="text-xs text-ivory-300 font-light leading-relaxed max-w-sm">
              Artisanal furniture engineered for modern Indian living. Specialized in custom sliding wardrobes, storage beds, fluted dressing tables, seasoned Burma teak dining suites, and modular kitchens.
            </p>

            {/* Direct WhatsApp Action Button */}
            <div className="pt-2">
              <button
                onClick={() => openWhatsApp(buildCustomDesignMessage())}
                className="btn-whatsapp px-5 py-3 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Enquire via WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Column 2: Categories (1 Col) */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-widest text-gold-400 uppercase">
              Modular Furniture
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory-300 font-light">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link 
                    to={`/category/${cat.slug}`}
                    className="hover:text-gold-400 transition-colors flex items-center space-x-1"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: More Categories & Gallery (1 Col) */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-widest text-gold-400 uppercase">
              Showroom & Bespoke
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory-300 font-light">
              {categories.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link 
                    to={`/category/${cat.slug}`}
                    className="hover:text-gold-400 transition-colors flex items-center space-x-1"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link 
                  to="/gallery"
                  className="text-gold-400 hover:underline font-semibold flex items-center gap-1"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Installation Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Showroom (1 Col) */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-widest text-gold-400 uppercase">
              Factory
            </h4>
            <ul className="space-y-3 text-xs text-ivory-300 font-light">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>Jay Furniture Showroom & Studio, Industrial Design Area, S.V. Road, Mumbai, Maharashtra 400053</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>+91 8735986077</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>care@jayfurniture.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Mon – Sun: 10:00 AM – 8:30 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory-400 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <span>© {currentYear} Jay Furniture. All rights reserved.</span>
            <span>•</span>
            <span className="text-gold-400">Handcrafted for Timeless Spaces</span>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/gallery" className="hover:text-gold-400 transition-colors">
              Design Gallery
            </Link>
            <Link to="/privacy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin/login" className="text-gold-400/80 hover:text-gold-300 transition-colors font-semibold">
              Admin Portal
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
