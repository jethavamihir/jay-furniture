/**
 * Jay Furniture — Style Rush & Latest Style Arrivals (Matching Reference Slide 3)
 */
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageSquare, Check, Plus } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { openWhatsApp, buildSingleProductEnquiryMessage } from '../../utils/whatsapp';

export const StyleRush = ({ products = [] }) => {
  const arrivalsRef = useRef(null);
  const { isItemSelected, toggleItem } = useOrderSelection();

  const scrollArrivals = (direction) => {
    if (arrivalsRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      arrivalsRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const styleRushTiles = [
    {
      num: '01',
      title: 'Cozy Lounge Chairs',
      subtitle: 'Living Collection',
      link: '/category/sofas',
      image: 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=600&q=80'
    },
    {
      num: '02',
      title: 'Lumen Glow Pendant',
      subtitle: 'Ambient Lighting',
      link: '/category/tv-units',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80'
    },
    {
      num: '03',
      title: 'Solid Wood Chest',
      subtitle: 'Modular Storage',
      link: '/category/wardrobes',
      image: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=600&q=80'
    },
    {
      num: '04',
      title: 'Sculptural Stool',
      subtitle: 'Artisanal Wood',
      link: '/category/custom-furniture',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const latestArrivals = [
    {
      id: 201,
      name: 'Elegant Marble Stool',
      slug: 'elegant-marble-stool',
      sku: 'JF-MAR-201',
      material: 'Calacatta Marble & Walnut',
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 202,
      name: 'Comfy Velvet Sofa Chair',
      slug: 'comfy-velvet-sofa-chair',
      sku: 'JF-CHR-202',
      material: 'Blush Velvet & Oak Legs',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 203,
      name: 'Levitating Arched Table Lamp',
      slug: 'levitating-table-lamp',
      sku: 'JF-LMP-203',
      material: 'Solid Oak Base & Warm LED',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 204,
      name: 'Curved Bouclé Pouffe',
      slug: 'curved-boucle-pouffe',
      sku: 'JF-POU-204',
      material: 'Off-White Textured Bouclé',
      image: 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. Style Rush for Premium Spaces */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              Modern Aesthetics
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight leading-tight">
              Style Rush for <br className="hidden sm:inline" />Premium Spaces
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-500 font-light leading-relaxed">
              Unleash your style with our exclusive modular furniture collection, designed to elevate every space with tailored precision.
            </p>
          </div>

          <Link
            to="/products"
            className="btn-pill-dark self-start md:self-auto"
          >
            <span>View All</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Numbered Aesthetic Tiles Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {styleRushTiles.map((tile) => (
            <Link
              key={tile.num}
              to={tile.link}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-sand-100 border border-sand-200 shadow-sm hover:shadow-md transition-all duration-300 block"
            >
              <img
                src={tile.image}
                alt={tile.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                loading="lazy"
              />

              {/* Number Badge */}
              <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-white/90 backdrop-blur-md text-charcoal-900 text-xs font-bold flex items-center justify-center shadow-sm">
                {tile.num}
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/30 to-transparent text-white">
                <span className="text-[10px] text-gold-300 uppercase tracking-wider block font-semibold">
                  {tile.subtitle}
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-gold-300 transition-colors">
                  {tile.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>

      </div>

      {/* 2. Our Latest Style Arrivals Slider */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-6">
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              New Season
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
              Our Latest Style Arrivals
            </h3>
            <p className="text-xs text-charcoal-500 font-light mt-0.5">
              Unique handcrafted silhouettes blending charm and elegance.
            </p>
          </div>

          {/* Slider Navigation Arrows */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => scrollArrivals('left')}
              className="w-9 h-9 rounded-full border border-sand-300 flex items-center justify-center text-charcoal-700 hover:bg-charcoal-900 hover:text-white transition-colors"
              aria-label="Previous arrival"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollArrivals('right')}
              className="w-9 h-9 rounded-full border border-sand-300 flex items-center justify-center text-charcoal-700 hover:bg-charcoal-900 hover:text-white transition-colors"
              aria-label="Next arrival"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Rail */}
        <div
          ref={arrivalsRef}
          className="flex gap-5 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory"
        >
          {latestArrivals.map((item) => {
            const selected = isItemSelected(item.id);

            return (
              <div
                key={item.id}
                className="flex-shrink-0 w-64 sm:w-72 rounded-2xl bg-sand-50/80 border border-sand-200 p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 snap-start"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-white mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-charcoal-900 uppercase">
                    New
                  </div>

                  <button
                    onClick={() => toggleItem(item)}
                    className={`absolute top-2 right-2 p-1.5 rounded-full text-xs shadow-md transition-all ${
                      selected
                        ? 'bg-gold-500 text-charcoal-950 ring-2 ring-white'
                        : 'bg-white/90 text-charcoal-700 hover:bg-charcoal-900 hover:text-white'
                    }`}
                    aria-label="Select item"
                  >
                    {selected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-charcoal-900 line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-xs text-charcoal-500 line-clamp-1">
                    {item.material}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-sand-200 flex items-center justify-between">
                  <span className="text-xs font-semibold text-charcoal-800">
                    Bespoke Quote
                  </span>
                  <button
                    onClick={() => openWhatsApp(buildSingleProductEnquiryMessage(item))}
                    className="text-xs text-[#25D366] font-bold hover:underline flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>Enquire</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Swipe Indicator */}
        <div className="flex items-center justify-center gap-2 pt-2 text-charcoal-400 select-none">
          <span className="font-script text-xl italic text-charcoal-600">Swipe</span>
          <span className="text-base text-charcoal-500">➦</span>
        </div>

      </div>

    </section>
  );
};

export default StyleRush;
