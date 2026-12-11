/**
 * Jay Furniture — Modern Wooden Classics Section (Matching Reference Slide 4)
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Check, Plus } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { openWhatsApp, buildSingleProductEnquiryMessage } from '../../utils/whatsapp';

export const ModernClassics = () => {
  const { isItemSelected, toggleItem } = useOrderSelection();

  const heroItem = {
    id: 300,
    name: 'Aurelia Sculpted Baroque Console',
    slug: 'aurelia-sculpted-console',
    sku: 'JF-CNS-300',
    material: 'Hand-Carved Polished Teak & Oak',
    category_name: 'Classic Furniture',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
  };

  const gridItems = [
    {
      id: 301,
      name: 'Volterra Rustic Stool',
      slug: 'volterra-rustic-stool',
      sku: 'JF-STL-301',
      material: 'Solid Oak Wood',
      category_name: 'Living Room',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 302,
      name: 'Lyonnais Bar Stool',
      slug: 'lyonnais-bar-stool',
      sku: 'JF-STL-302',
      material: 'Reclaimed Oak Wood',
      category_name: 'Dining & Bar',
      image: 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 303,
      name: 'Trento Round Side Table',
      slug: 'trento-round-side-table',
      sku: 'JF-TBL-303',
      material: 'Oak Veneer & Brass',
      category_name: 'Living Room',
      image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 304,
      name: 'Valencia Accent Table',
      slug: 'valencia-accent-table',
      sku: 'JF-TBL-304',
      material: 'Solid Oak with Lacquered Top',
      category_name: 'Living Room',
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Container Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 shadow-soft-card border border-sand-200/80 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              Timeless Woodwork
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
              Modern Wooden Classics
            </h2>
          </div>

          <Link
            to="/products"
            className="btn-pill-dark text-xs py-2 px-5"
          >
            <span>View All</span>
          </Link>
        </div>

        {/* Layout: Hero Card (Left) + 2x2 Grid (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Portrait Hero Showcase (5 Cols) */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#EAE0D5] p-6 sm:p-8 flex flex-col justify-between border border-sand-300 min-h-[420px] group shadow-sm">
            
            {/* Top Bar with circle button */}
            <div className="flex justify-between items-start z-10">
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-[10px] font-bold text-charcoal-900 uppercase tracking-wider">
                Signature Woodwork
              </span>

              <Link
                to={`/products/${heroItem.slug}`}
                className="w-10 h-10 rounded-full bg-white/90 text-charcoal-950 flex items-center justify-center shadow-md group-hover:bg-charcoal-900 group-hover:text-white transition-colors"
                aria-label="View design"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Central Product Image */}
            <div className="my-auto py-6 flex justify-center">
              <img
                src={heroItem.image}
                alt={heroItem.name}
                className="max-h-64 object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
              />
            </div>

            {/* Bottom Caption & WhatsApp Trigger */}
            <div className="z-10 pt-4 border-t border-charcoal-900/10 flex items-end justify-between">
              <div>
                <h3 className="font-bold text-base sm:text-lg text-charcoal-950 line-clamp-1">
                  {heroItem.name}
                </h3>
                <p className="text-xs text-charcoal-600">
                  {heroItem.material}
                </p>
              </div>

              <button
                onClick={() => openWhatsApp(buildSingleProductEnquiryMessage(heroItem))}
                className="btn-whatsapp py-1.5 px-3.5 text-xs font-bold shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>Enquire</span>
              </button>
            </div>

          </div>

          {/* Right Column: 2x2 Clean Product Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gridItems.map((item) => {
              const selected = isItemSelected(item.id);

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-sand-50/80 border border-sand-200/80 p-4 flex flex-col justify-between hover:border-charcoal-900/30 hover:bg-white transition-all shadow-sm group"
                >
                  {/* Image */}
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white mb-3 flex items-center justify-center p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Quick Select Button */}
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

                  {/* Title & Material */}
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-charcoal-900 line-clamp-1 group-hover:text-gold-600 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-xs text-charcoal-500 line-clamp-1">
                      {item.material}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="pt-3 mt-2 border-t border-sand-200/80 flex items-center justify-between">
                    <span className="text-xs font-semibold text-charcoal-700">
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

        </div>

      </div>

    </section>
  );
};

export default ModernClassics;
