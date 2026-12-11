/**
 * Jay Furniture — Privacy Policy
 */
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';

export const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 pb-8 border-b border-beige-200">
        <span className="text-xs uppercase tracking-widest font-semibold text-gold-600">
          Legal & Privacy
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-charcoal-500">
          Last Updated: August 2026 • Jay Furniture Studio
        </p>
      </div>

      {/* Content */}
      <div className="prose prose-stone text-xs sm:text-sm text-charcoal-700 leading-relaxed space-y-8">
        
        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold-600" />
            <span>1. Commitment to Privacy</span>
          </h2>
          <p>
            At Jay Furniture ("we", "our", or "us"), we prioritize the privacy and security of our clients. We do not require customer account creation, usernames, or passwords to browse or order through our website. All order conversations are conducted directly through WhatsApp or our registered customer contact desk.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold-600" />
            <span>2. Information We Collect</span>
          </h2>
          <p>
            When you build an order selection or submit a contact inquiry, you may provide:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-charcoal-600">
            <li><strong>Full Name:</strong> To address you accurately during design consultation.</li>
            <li><strong>Mobile Phone Number:</strong> To connect you via WhatsApp and coordinate white-glove delivery.</li>
            <li><strong>City / Delivery Address:</strong> To estimate transit times and calculate on-site assembly logistics.</li>
            <li><strong>Email Address:</strong> Optional, used to send formal PDF quotations or invoices.</li>
            <li><strong>Order Preferences & Notes:</strong> Specific dimensions, fabric codes, and finish requirements.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-gold-600" />
            <span>3. How We Use Your Information</span>
          </h2>
          <p>
            Your information is used strictly to fulfill your modular furniture inquiries, prepare accurate price quotes, coordinate factory production, and arrange doorstep installation. We never sell, rent, or trade your contact details with external third-party advertisers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-gold-600" />
            <span>4. WhatsApp Communications</span>
          </h2>
          <p>
            When you click "Order on WhatsApp" or "Enquire on WhatsApp", your browser generates a pre-formatted message and opens WhatsApp (a Meta platform). Your interactions within WhatsApp are governed by WhatsApp's End-to-End Encryption and privacy standards.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-charcoal-900">
            5. Contact Us Regarding Your Data
          </h2>
          <p>
            If you have questions about our privacy policies or wish to have your contact details updated in our workshop records, please contact us at <a href="mailto:contact@jayfurniture.com" className="text-gold-600 underline">contact@jayfurniture.com</a> or message our WhatsApp concierge.
          </p>
        </section>

      </div>

    </div>
  );
};

export default Privacy;
