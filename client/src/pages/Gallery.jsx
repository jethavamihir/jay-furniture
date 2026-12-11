/**
 * Jay Furniture — Luxury Showroom & Installation Gallery Page
 */
import React, { useState, useEffect } from 'react';
import { Sparkles, Maximize2, X, MessageSquare, ArrowRight } from 'lucide-react';
import { fallbackGallery } from '../data/fallbackData';
import { openWhatsApp, buildGalleryEnquiryMessage } from '../utils/whatsapp';
import api from '../services/api';

export const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const filterTabs = [
    'All',
    'Wardrobes',
    'Beds',
    'Dressing Tables',
    'Living & Sofas',
    'Dining Sets',
    'TV & Media Units',
    'Modular Kitchens',
    'Custom Bespoke'
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadGallery = async () => {
      try {
        setLoading(true);
        const data = await api.getGalleryImages();
        setGalleryItems(data || fallbackGallery);
      } catch (err) {
        console.error('Error fetching gallery:', err);
        setGalleryItems(fallbackGallery);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, []);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category_tag.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Showroom & Project Showcase</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900 leading-tight">
          Design Gallery & Installations
        </h1>
        <p className="text-sm text-charcoal-500 font-light leading-relaxed">
          Explore completed bespoke projects, master bedroom wardrobes, luxury vanity dressing tables, solid teak dining suites, and architectural modular kitchens.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveCategory(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
              activeCategory === tab
                ? 'bg-charcoal-900 text-white shadow-md'
                : 'bg-white text-charcoal-600 border border-beige-300 hover:border-gold-400 hover:bg-gold-50/50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-2xl overflow-hidden bg-white border border-beige-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <button
                  onClick={() => setActiveLightboxItem(item)}
                  className="p-2 rounded-full bg-white/20 hover:bg-gold-500 hover:text-charcoal-950 text-white backdrop-blur-md transition-all shadow-md ml-auto"
                  title="Expand image"
                  aria-label="Expand image"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Tag */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-charcoal-950/80 backdrop-blur-md text-gold-300 text-[10px] font-semibold uppercase tracking-wider border border-gold-500/20">
                {item.category_tag}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-500 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-beige-200/80 flex items-center justify-between">
                <button
                  onClick={() => openWhatsApp(buildGalleryEnquiryMessage(item))}
                  className="btn-whatsapp py-2 px-3.5 text-xs rounded-md flex items-center gap-1.5 font-bold"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>Enquire Design</span>
                </button>

                <button
                  onClick={() => setActiveLightboxItem(item)}
                  className="text-xs text-charcoal-600 hover:text-gold-600 font-semibold flex items-center gap-1"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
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
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <div className="text-center space-y-2 max-w-xl">
              <span className="text-[10px] font-semibold text-gold-400 uppercase tracking-widest">
                {activeLightboxItem.category_tag} Showcase
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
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
                  className="btn-whatsapp px-6 py-2.5 rounded-md text-xs font-bold inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Discuss This Installation on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Gallery;
