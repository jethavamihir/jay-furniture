/**
 * Jay Furniture — Split-Canvas Interactive Hero Component (Matching Reference Slide 1 & 5)
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Sparkles, Plus, Check } from 'lucide-react';
import { openWhatsApp, buildCustomDesignMessage } from '../../utils/whatsapp';

export const Hero = () => {
  const [activePin, setActivePin] = useState(null);

  const hotspotPins = [
    {
      id: 'cloth',
      x: '38%',
      y: '58%',
      title: 'Comfort in Every Cloth',
      description: 'Water-repellent 45-density memory foam & Italian velvet fabric.'
    },
    {
      id: 'wood',
      x: '62%',
      y: '48%',
      title: 'Warmth in Every Touch',
      description: 'Kiln-dried solid hardwood carcass with 10-year anti-warp warranty.'
    },
    {
      id: 'joinery',
      x: '78%',
      y: '68%',
      title: 'Precision in Every Joint',
      description: 'German Blumotion hardware & laser-cut CNC modular joinery.'
    }
  ];

  return (
    <section className="relative pt-24 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Main Floating Split Card Canvas */}
      <div className="relative w-full rounded-3xl sm:rounded-4xl overflow-hidden shadow-floating border border-sand-200/80 bg-white">
        
        {/* Split Background Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] sm:min-h-[620px] lg:min-h-[640px]">
          
          {/* Left Panel: Crisp Light Ivory (7 Columns) */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between z-10 bg-white relative">
            
            {/* Top Tag */}
            <div className="space-y-4 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-100 text-charcoal-800 text-[11px] font-semibold uppercase tracking-wider border border-sand-200">
                <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                <span>Bespoke & Modular Architecture</span>
              </div>

              {/* Bold Minimalist Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-charcoal-900 leading-[1.1]">
                Comfort Crafted <br />
                <span className="text-charcoal-800 font-normal">— For Corners</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-charcoal-500 font-light leading-relaxed pt-2 max-w-md">
                Where comfort meets charm — Jay Furniture offers timeless modular wardrobes, beds, dressing tables, and living suites tailored to elevate your lifestyle.
              </p>

              {/* Action Button */}
              <div className="pt-4 flex items-center gap-3">
                <Link
                  to="/products"
                  className="btn-pill-dark group"
                >
                  <span>View All Collections</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <button
                  onClick={() => openWhatsApp(buildCustomDesignMessage())}
                  className="btn-pill-outline flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                  <span>WhatsApp Quote</span>
                </button>
              </div>
            </div>

            {/* Bottom Floating Mini Feature Cards */}
            <div className="pt-8 sm:pt-12 grid grid-cols-2 gap-3 max-w-md">
              
              {/* Mini Card 1: Wardrobes / Chairs */}
              <Link
                to="/category/wardrobes"
                className="group flex items-center gap-3 p-2.5 rounded-2xl bg-sand-50/80 border border-sand-200/80 hover:border-charcoal-900/40 hover:bg-white transition-all shadow-sm"
              >
                <img
                  src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=200&q=80"
                  alt="Modular Wardrobes"
                  className="w-12 h-12 rounded-xl object-cover bg-ivory-100 flex-shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] text-charcoal-400 font-semibold uppercase tracking-wider block truncate">
                    Bespoke System
                  </span>
                  <span className="text-xs font-bold text-charcoal-900 block truncate group-hover:text-gold-600 transition-colors">
                    Sliding Wardrobes
                  </span>
                </div>
              </Link>

              {/* Mini Card 2: Beds / Tables */}
              <Link
                to="/category/beds"
                className="group flex items-center gap-3 p-2.5 rounded-2xl bg-sand-50/80 border border-sand-200/80 hover:border-charcoal-900/40 hover:bg-white transition-all shadow-sm"
              >
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=200&q=80"
                  alt="Storage Beds"
                  className="w-12 h-12 rounded-xl object-cover bg-ivory-100 flex-shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] text-charcoal-400 font-semibold uppercase tracking-wider block truncate">
                    Hydraulic Lift
                  </span>
                  <span className="text-xs font-bold text-charcoal-900 block truncate group-hover:text-gold-600 transition-colors">
                    Storage King Beds
                  </span>
                </div>
              </Link>

            </div>

          </div>

          {/* Right Panel: Deep Espresso Charcoal (5 Columns) */}
          <div className="lg:col-span-5 bg-[#211E1C] relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 text-white min-h-[340px] lg:min-h-auto">
            
            {/* Hanging Pendant Lamps from Ceiling */}
            <div className="absolute top-0 right-16 sm:right-28 flex items-start space-x-4 z-10 pointer-events-none opacity-85">
              <div className="flex flex-col items-center">
                <div className="w-[1px] h-16 sm:h-24 bg-gold-400/40" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-charcoal-900 to-gold-700/80 shadow-lg border border-gold-400/30 -mt-1" />
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[1px] h-24 sm:h-36 bg-gold-400/40" />
                <div className="w-10 h-10 rounded-full bg-gradient-to-b from-charcoal-900 to-gold-600/90 shadow-lg border border-gold-400/40 -mt-1" />
              </div>
            </div>

            {/* Potted Green Plant in Corner */}
            <div className="absolute bottom-6 right-5 sm:right-4 z-10 opacity-90 pointer-events-none">
              <center>
                <img
                src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=300&q=80"
                alt="Indoor Plant"
                className="w-[35px] sm:w-[355px] h-[610px] sm:h-[610px] object-cover rounded-2xl"/>
              </center>
            </div>

            {/* Subtle corner badge */}
            <div className="relative z-20 flex justify-end">
              <span className="text-[10px] uppercase tracking-widest text-gold-400/80 font-mono">
                JAY FURNITURE
              </span>
            </div>

          </div>

        </div>

        {/* OVERLAPPING HERO PRODUCT IMAGE (Spanning across split boundary) */}
        <div className="absolute right-0 sm:right-6 lg:right-12 bottom-6 sm:bottom-10 lg:bottom-12 w-full sm:w-[85%] lg:w-[58%] z-20 pointer-events-none flex justify-center lg:justify-end">
          <div className="relative pointer-events-auto">
            
            {/* Centerpiece Modular Sofa / Furniture */}
            {/* <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
              alt="Milano Modular Sectional"
              className="w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[700px] h-auto object-contain rounded-2xl shadow-2xl drop-shadow-2xl border border-white/20 filter contrast-[1.02]"
            /> */}

            {/* Hotspot Interactive Callout Pins */}
            {hotspotPins.map((pin) => {
              const isSelected = activePin === pin.id;
              return (
                <div
                  key={pin.id}
                  style={{ left: pin.x, top: pin.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
                >
                  <button
                    onClick={() => setActivePin(isSelected ? null : pin.id)}
                    className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/90 text-charcoal-950 shadow-xl border border-charcoal-900/10 hotspot-pulse hover:scale-110 transition-transform"
                    aria-label={pin.title}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-charcoal-900" />
                  </button>

                  {/* Hotspot Tooltip */}
                  {isSelected && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-3 rounded-xl bg-charcoal-950/95 text-white backdrop-blur-xl border border-gold-500/30 shadow-2xl text-left animate-fadeIn z-40">
                      <div className="text-[10px] text-gold-400 font-bold uppercase tracking-wider mb-0.5">
                        {pin.title}
                      </div>
                      <p className="text-[11px] text-ivory-200 font-light leading-relaxed">
                        {pin.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
