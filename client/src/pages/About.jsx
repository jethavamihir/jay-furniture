/**
 * Jay Furniture — About & Craftsmanship Story Page
 */
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Gem, Hammer, Sparkles, ArrowRight, MessageSquare } from 'lucide-react';
import { openWhatsApp, buildCustomDesignMessage } from '../utils/whatsapp';

export const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-24 space-y-20">
      
      {/* 1. Header Story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <span className="text-xs uppercase tracking-cinematic font-semibold text-gold-600">
          The Jay Furniture Legacy
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif font-bold text-charcoal-900 leading-tight">
          Where Artisanal Heritage Meets Modern Living.
        </h1>
        <p className="text-base sm:text-lg text-charcoal-600 leading-relaxed font-light">
          We founded Jay Furniture with a singular commitment: to restore the dignity of authentic solid woodwork and thoughtful modular design in an era of disposable flat-pack furniture.
        </p>
      </section>

      {/* 2. Visual Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-beige-300">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1800&q=80"
            alt="Jay Furniture Artisanal Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 to-transparent flex items-end p-8 sm:p-12">
            <p className="text-ivory-50 text-sm sm:text-base max-w-xl font-light italic">
              "Every curve is carved with intent. Every joint is doweled to endure generations of laughter, gatherings, and quiet contemplation."
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 bg-white rounded-2xl border border-beige-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center">
              <Gem className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-charcoal-900">
              Selected Seasoned Timber
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
              We exclusively procure sustainably harvested Burma teak, American walnut, European white oak, and seasoned Sheesham. Every plank undergoes a 6-week kiln-drying protocol to achieve optimum moisture content.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl border border-beige-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center">
              <Hammer className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-charcoal-900">
              European Hardware & Joinery
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
              Our modular drawers and hydraulic lifts utilize 100% Austrian Blum and German Hafele soft-close systems, tested for over 200,000 motion cycles without degradation.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl border border-beige-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-charcoal-900">
              Direct Workshop Value
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
              By connecting our state-of-the-art manufacturing directly with homeowners and architects via WhatsApp, we eliminate distributor markups and pass pure value into materials.
            </p>
          </div>

        </div>
      </section>

      {/* 4. Craftsmanship Details */}
      <section className="bg-charcoal-900 text-ivory-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
              The Workshop
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
              Precision CNC Machining with Hand-Rubbed Finishes.
            </h2>
            <p className="text-sm text-ivory-300 leading-relaxed">
              Our hybrid production method merges the micron accuracy of CNC profiling with the warmth of master carpentry. After structural assembly, each piece is hand-sanded across 4 progressive grits and finished with organic, VOC-free oils.
            </p>
            <div className="pt-2">
              <button
                onClick={() => openWhatsApp(buildCustomDesignMessage())}
                className="btn-whatsapp text-xs py-3 px-6 rounded-md flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Consult Our Craftsmen on WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"
              alt="Upholstery Craft"
              className="rounded-xl object-cover aspect-square border border-gold-500/20"
            />
            <img
              src="https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80"
              alt="Teak Joinery"
              className="rounded-xl object-cover aspect-square border border-gold-500/20 mt-6"
            />
          </div>

        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h3 className="text-3xl font-serif font-bold text-charcoal-900">
          Experience Jay Furniture in Person or Online
        </h3>
        <p className="text-sm text-charcoal-500">
          Visit our flagship Mumbai showroom or chat with our design team for fabric swatches and customized dimensions.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link to="/products" className="btn-primary text-xs rounded-md">
            Browse All Designs
          </Link>
          <Link to="/contact" className="btn-secondary text-xs rounded-md">
            Contact Showroom
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
