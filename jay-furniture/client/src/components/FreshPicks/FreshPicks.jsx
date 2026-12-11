/**
 * Jay Furniture — Fresh Picks Horizontal Card Showcase (Matching Reference Slide 2 & 5)
 */
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, Plus, MessageSquare } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { openWhatsApp, buildSingleProductEnquiryMessage } from '../../utils/whatsapp';

export const FreshPicks = ({ products = [] }) => {
  const scrollContainerRef = useRef(null);
  const { isItemSelected, toggleItem } = useOrderSelection();

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const displayProducts = products.length > 0 ? products : [
    {
      id: 101,
      name: 'Aurelia Sculpted Stool',
      slug: 'aurelia-sculpted-stool',
      sku: 'JF-STL-101',
      material: 'Solid Reclaimed Pine',
      category_name: 'Accent Furniture',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 102,
      name: 'Cushioned Pouffe',
      slug: 'cushioned-pouffe',
      sku: 'JF-POU-102',
      material: 'Soft and Comfy Bouclé',
      category_name: 'Living Room',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 103,
      name: 'Soft Cushioned Accent Chair',
      slug: 'soft-cushioned-chair',
      sku: 'JF-CHR-103',
      material: 'Walnut Wood & Suede',
      category_name: 'Living Room',
      image: 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 104,
      name: 'Bubbled Pendant Chandelier',
      slug: 'bubbled-pendant-lamp',
      sku: 'JF-LMP-104',
      material: 'Smoked Glass & Brass',
      category_name: 'Lighting & Decor',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 1,
      name: 'Aspen 3-Door Smoked Glass Wardrobe',
      slug: 'aspen-3-door-glass-sliding-wardrobe',
      sku: 'JF-WRD-001',
      material: 'Fluted Glass & Marine Ply',
      category_name: 'Wardrobes',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      name: 'Windsor Royal Winged King Bed',
      slug: 'windsor-royal-king-bed',
      sku: 'JF-BED-004',
      material: 'Slate Velvet & Solid Pine',
      category_name: 'Beds',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 7,
      name: 'Vogue Fluted Vanity Dresser',
      slug: 'vogue-fluted-vanity-dresser',
      sku: 'JF-DRS-007',
      material: 'Ash Wood & Champagne Gold',
      category_name: 'Dressing Tables',
      image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=600&q=80',
    }
  ];

  return (
    <section className="relative py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Floating Card Wrapper */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-6">
        
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              Curated Selection
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
              Jay Fresh Picks
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Scroll navigation arrows */}
            <div className="hidden sm:flex items-center space-x-1 mr-2">
              <button
                onClick={() => scroll('left')}
                className="w-8 h-8 rounded-full border border-sand-300 flex items-center justify-center text-charcoal-600 hover:bg-charcoal-900 hover:text-white transition-colors"
                aria-label="Previous picks"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-8 h-8 rounded-full border border-sand-300 flex items-center justify-center text-charcoal-600 hover:bg-charcoal-900 hover:text-white transition-colors"
                aria-label="Next picks"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/products"
              className="btn-pill-dark text-xs py-2 px-5"
            >
              <span>View All</span>
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable Rail */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory"
        >
          {displayProducts.map((item) => {
            const selected = isItemSelected(item.id);
            const imgUrl = item.image || item.images?.[0]?.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80';

            return (
              <div
                key={item.id}
                className="group relative flex-shrink-0 w-60 sm:w-64 rounded-2xl bg-sand-50/80 border border-sand-200/80 hover:border-charcoal-900/30 p-3 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md snap-start"
              >
                {/* Image */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white mb-3">
                  <Link to={`/products/${item.slug || 'aspen-3-door-glass-sliding-wardrobe'}`} className="block w-full h-full">
                    <img
                      src={imgUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </Link>

                  {/* Selection Button */}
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

                {/* Subtitle & Title */}
                <div className="space-y-1">
                  <span className="text-[10px] text-charcoal-400 uppercase tracking-wider block font-medium">
                    {item.material || item.category_name}
                  </span>
                  <Link
                    to={`/products/${item.slug || 'aspen-3-door-glass-sliding-wardrobe'}`}
                    className="font-bold text-xs sm:text-sm text-charcoal-900 hover:text-gold-600 transition-colors line-clamp-1 block"
                  >
                    {item.name}
                  </Link>
                </div>

                {/* Card Action */}
                <div className="pt-3 mt-2 border-t border-sand-200/60 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-charcoal-700">
                    Bespoke Quote
                  </span>
                  <button
                    onClick={() => openWhatsApp(buildSingleProductEnquiryMessage(item))}
                    className="text-xs text-charcoal-600 hover:text-[#25D366] font-semibold flex items-center gap-1 transition-colors"
                  >
                    <MessageSquare className="w-3 h-3 fill-current text-[#25D366]" />
                    <span>Enquire</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Playful Handwritten Swipe Indicator */}
        <div className="flex items-center justify-center gap-2 pt-2 text-charcoal-400 select-none">
          <span className="font-script text-xl italic text-charcoal-600">Swipe</span>
          <span className="text-base text-charcoal-500">➦</span>
        </div>

      </div>

    </section>
  );
};

export default FreshPicks;
