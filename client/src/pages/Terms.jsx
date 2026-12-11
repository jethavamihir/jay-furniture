/**
 * Jay Furniture — Terms of Service
 */
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck, ShieldAlert, Award, Clock } from 'lucide-react';

export const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 pb-8 border-b border-beige-200">
        <span className="text-xs uppercase tracking-widest font-semibold text-gold-600">
          Legal & Conditions
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900">
          Terms of Service
        </h1>
        <p className="text-xs text-charcoal-500">
          Last Updated: August 2026 • Jay Furniture Studio
        </p>
      </div>

      {/* Content */}
      <div className="prose prose-stone text-xs sm:text-sm text-charcoal-700 leading-relaxed space-y-8">
        
        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-gold-600" />
            <span>1. Catalog Quotations & Estimates</span>
          </h2>
          <p>
            All prices presented on the Jay Furniture catalog represent base specifications in standard finishes. Final quotations confirmed via WhatsApp may adjust slightly based on bespoke custom dimensions, premium imported upholstery fabrics, stone choices, and regional delivery logistics.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gold-600" />
            <span>2. Production & Made-to-Order Timelines</span>
          </h2>
          <p>
            In-stock showroom designs are typically dispatched within 3 to 7 business days. Custom bespoke furniture, modular wardrobes, and tailor-made solid wood dining sets require a meticulous 2 to 4 week artisanal fabrication and finishing period.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-gold-600" />
            <span>3. 10-Year Warranty Terms</span>
          </h2>
          <p>
            Jay Furniture warrants that all structural wooden frames, joinery, and internal load-bearing hardware are free of structural defects for 10 years from the date of delivery. This warranty excludes normal fabric wear-and-tear, surface spills, or unauthorized structural modifications.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-gold-600" />
            <span>4. White-Glove Delivery & Inspection</span>
          </h2>
          <p>
            Our specialized delivery team provides full on-site room placement and assembly. Clients are requested to inspect the delivered furniture upon installation and sign the white-glove inspection acknowledgment.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900">
            5. Inquiries & Showroom Visits
          </h2>
          <p>
            For any clarifications or specialized architectural orders, please connect with us via our <Link to="/contact" className="text-gold-600 underline">Contact Page</Link> or WhatsApp concierge.
          </p>
        </section>

      </div>

    </div>
  );
};

export default Terms;
