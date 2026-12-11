/**
 * Jay Furniture — Modern Modular Homepage (Matching Visual Reference Slides 1-5 with Office Map)
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero/Hero';
import { FreshPicks } from '../components/FreshPicks/FreshPicks';
import { StyleRush } from '../components/StyleRush/StyleRush';
import { ModernClassics } from '../components/ModernClassics/ModernClassics';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { ProductGridSkeleton } from '../components/Loading/LoadingSkeleton';
import { ArrowUpRight, MessageSquare, ShieldCheck, Sparkles, Gem, Hammer, Ruler, Image as ImageIcon, Star, Maximize2, X, MapPin, Navigation, Phone, Clock } from 'lucide-react';
import api from '../services/api';
import { fallbackGallery } from '../data/fallbackData';
import { openWhatsApp, buildCustomDesignMessage, buildGalleryEnquiryMessage } from '../utils/whatsapp';

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [cats, prods, gallery] = await Promise.all([
          api.getCategories(),
          api.getFeaturedProducts(8),
          api.getGalleryImages()
        ]);
        setCategories(cats || []);
        setFeaturedProducts(prods || []);
        setGalleryItems(gallery || fallbackGallery);
      } catch (err) {
        console.error('Error loading homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const trustPillars = [
    {
      icon: Gem,
      title: 'A-Grade Seasoned Hardwoods',
      description: 'Burma teak, American walnut, and white oak treated for lifetime resistance against warping and termites.'
    },
    {
      icon: Hammer,
      title: 'Master Artisanal Craft',
      description: 'Double-doweled joinery, German hydraulic systems, and precision CNC finishes hand-assembled by master craftsmen.'
    },
    {
      icon: Ruler,
      title: 'Bespoke Customization',
      description: 'Tailor wardrobes, beds, dressing tables, and kitchens to the exact centimeter of your room blueprint.'
    },
    {
      icon: ShieldCheck,
      title: '10-Year Comprehensive Warranty',
      description: 'Every internal wooden carcass, hydraulic lift mechanism, and Blum hardware component is certified for longevity.'
    }
  ];

  return (
    <div className="bg-grid-pattern min-h-screen space-y-8 sm:space-y-12 pb-20">
      
      {/* 1. Split-Canvas Interactive Hero (Slide 1 & 5) */}
      <Hero />

      {/* 2. "Jay Fresh Picks" Horizontal Card Rail (Slide 2 & 5) */}
      <FreshPicks products={featuredProducts} />

      {/* 3. "Style Rush for Premium Spaces" & "Our Latest Style Arrivals" (Slide 3) */}
      <StyleRush products={featuredProducts} />

      {/* 4. "Modern Wooden Classics" Showcase + 2x2 Grid (Slide 4) */}
      <ModernClassics />

      {/* 5. Curated Modular Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
                Architectural Catalog
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
                Explore By Furniture Type
              </h2>
            </div>

            <Link
              to="/products"
              className="btn-pill-dark self-start md:self-auto text-xs py-2 px-5"
            >
              <span>View All ({categories.length} Categories)</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>

        </div>
      </section>

      {/* 6. Signature Creations Catalog Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
                Showroom Spotlight
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
                Featured Modular Designs
              </h2>
            </div>

            <Link
              to="/products"
              className="btn-pill-dark text-xs py-2 px-5"
            >
              <span>Explore All</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 7. Installation Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-charcoal-900 text-white rounded-3xl sm:rounded-4xl p-6 sm:p-12 shadow-floating border border-white/10 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-gold-400 text-xs font-semibold uppercase tracking-wider border border-white/10">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Showroom & Project Showcase</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Installation Gallery
              </h2>
              <p className="text-xs sm:text-sm text-ivory-300 font-light leading-relaxed max-w-xl">
                Witness our finished master wardrobes, hydraulic storage beds, vanity dressers, and custom kitchen architecture.
              </p>
            </div>

            <Link
              to="/gallery"
              className="btn-pill-gold self-start md:self-auto text-xs py-2 px-5"
            >
              <span>View Full Gallery</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Gallery Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
            {galleryItems.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal-950 border border-white/10 shadow-lg"
              >
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.85] group-hover:brightness-[0.7]"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-gold-400 mb-1">
                    {item.category_tag}
                  </span>
                  <h3 className="font-bold text-base text-white line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ivory-200 line-clamp-2 mt-0.5 font-light">
                    {item.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => openWhatsApp(buildGalleryEnquiryMessage(item))}
                      className="btn-whatsapp py-1.5 px-3 text-[11px] font-bold rounded-full flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3 h-3 fill-current" />
                      <span>Enquire</span>
                    </button>

                    <button
                      onClick={() => setActiveLightboxItem(item)}
                      className="p-1.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-charcoal-900 transition-colors"
                      title="Enlarge"
                      aria-label="Enlarge"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. Trust Pillars & Craftsmanship */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-8">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              The Jay Guarantee
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
              Why Discerning Homes Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-sand-50/80 border border-sand-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-charcoal-900 text-white flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <h3 className="font-bold text-sm text-charcoal-900">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-charcoal-500 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. Interactive Office & Showroom Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-sand-200/80 shadow-soft-card space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
                Flagship Experience Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
                Our Office & Showroom Location
              </h2>
              <p className="text-xs text-charcoal-500 font-light mt-1">
                Industrial Design Area, S.V. Road, Bandra West, Mumbai, Maharashtra 400053
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Linking+Road+Bandra+West+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-dark text-xs py-2 px-5 flex items-center gap-2 shadow-sm"
              >
                <Navigation className="w-3.5 h-3.5 text-gold-400" />
                <span>Get Directions ↗</span>
              </a>

              <Link
                to="/contact"
                className="btn-pill-outline text-xs py-2 px-5"
              >
                <span>Full Contact Info</span>
              </Link>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="relative rounded-2xl overflow-hidden border border-sand-300 shadow-sm aspect-[16/9] sm:aspect-[24/9] w-full bg-sand-100">
            <iframe
              title="Jay Furniture Showroom Map Preview"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4410940388147!2d72.83151477598858!3d19.04432135296811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c93bb923dfdb%3A0x6a0c5c4e9cb72b38!2sLinking%20Rd%2C%20Bandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter contrast-[1.02]"
            />
          </div>

        </div>
      </section>

      {/* 10. Custom Floorplan Consultation CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden bg-charcoal-950 text-white p-8 sm:p-14 lg:p-16 border border-white/10 shadow-floating">
          <div className="relative z-10 max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold uppercase tracking-wider border border-gold-500/30">
              <Ruler className="w-3.5 h-3.5" />
              <span>Bespoke Floorplans</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight tracking-tight">
              Designed Around Your Floorplan.
            </h2>
            
            <p className="text-xs sm:text-sm text-ivory-200 font-light leading-relaxed">
              Have specific bedroom wardrobe lengths, custom bed headboards, or fluted dressing vanity preferences in mind? Our master designers create 3D renders and quotes over WhatsApp.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => openWhatsApp(buildCustomDesignMessage())}
                className="btn-whatsapp px-6 py-3.5 text-xs font-bold rounded-full flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Discuss Design on WhatsApp</span>
              </button>
              
              <Link to="/gallery" className="btn-secondary text-white border-white/20 hover:bg-white/10 py-3.5 px-6 rounded-full text-xs">
                Browse Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <button
            onClick={() => setActiveLightboxItem(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[90vh] w-full flex flex-col items-center justify-center space-y-4">
            <img
              src={activeLightboxItem.image_url}
              alt={activeLightboxItem.title}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="text-center space-y-2 max-w-xl">
              <span className="text-[10px] font-semibold text-gold-400 uppercase tracking-widest">
                {activeLightboxItem.category_tag} Showcase
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activeLightboxItem.title}
              </h3>
              <p className="text-xs text-ivory-200 font-light">
                {activeLightboxItem.description}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    openWhatsApp(buildGalleryEnquiryMessage(activeLightboxItem));
                    setActiveLightboxItem(null);
                  }}
                  className="btn-whatsapp px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Enquire This Installation on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;
