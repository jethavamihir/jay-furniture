/**
 * Jay Furniture — Contact & Flagship Showroom Page (with Interactive Google Maps)
 */
import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2, ChevronDown, ChevronUp, Navigation, Car, Layers, Sparkles } from 'lucide-react';
import { openWhatsApp, buildCustomDesignMessage } from '../utils/whatsapp';
import { validateCustomerForm } from '../utils/validation';
import api from '../services/api';

export const Contact = () => {
  const phone = import.meta.env.VITE_BUSINESS_PHONE || '+91 98765 43210';
  const email = import.meta.env.VITE_BUSINESS_EMAIL || 'care@jayfurniture.com';
  const address = import.meta.env.VITE_BUSINESS_ADDRESS || 'Jay Furniture Showroom & Studio, Industrial Design Area, S.V. Road, Bandra West, Mumbai, Maharashtra 400053';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    // Validate form without requiring items for general contact
    const validation = validateCustomerForm(formData, false);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email ? formData.email.trim() : null,
        city: formData.city ? formData.city.trim() : null,
        message: formData.message ? formData.message.trim() : null,
        enquiryType: 'general_contact',
        items: []
      };

      const result = await api.submitEnquiry(payload);
      if (result?.success) {
        setSubmitSuccess(true);
        setFormData({ name: '', phone: '', email: '', city: '', message: '' });
      } else {
        throw new Error(result?.message || 'Failed to submit enquiry.');
      }
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "How does ordering through WhatsApp work?",
      a: "Browse our catalog, select one or more furniture designs, and click 'Order Selected Items on WhatsApp'. Fill in your delivery city and details, and our system will generate a pre-formatted message. You'll connect immediately with our master design team on WhatsApp to confirm custom wood finishes, dimensions, and schedule white-glove delivery."
    },
    {
      q: "Can I request custom dimensions or specific upholstery fabrics?",
      a: "Yes! Every Jay Furniture design can be tailored in length, width, depth, wood finishes (Teak, Walnut, Oak, Sheesham), and upholstered in over 50+ imported velvet, bouclé, linen, and leather options."
    },
    {
      q: "Can I visit the showroom studio in person to touch materials?",
      a: "Absolutely! Our Bandra West flagship showroom is open 7 days a week from 10:00 AM to 8:30 PM. Walk in or book a private consultation to experience our full-scale sliding wardrobes, motorized beds, fluted dressing consoles, and material swatch library."
    },
    {
      q: "What warranty is included with Jay Furniture?",
      a: "All our solid hardwood frames, structural joints, German hydraulic storage beds, and Austrian Blum drawer runners come with our comprehensive 10-Year Frame Warranty."
    },
    {
      q: "Do you offer Pan-India delivery and installation?",
      a: "Yes. We provide white-glove doorstep delivery and expert on-site assembly across Mumbai, Pune, Delhi NCR, Bengaluru, Hyderabad, Chennai, Ahmedabad, Kolkata, and other major cities."
    }
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-semibold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5" />
          <span>Showroom & Headquarters</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
          Visit Our Studio or Connect
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-500 font-light leading-relaxed">
          Experience our full-scale modular wardrobes, hydraulic beds, and fluted dressing consoles in person, or chat with our design architects on WhatsApp.
        </p>
      </div>

      {/* Main Contact Grid (Details & Form) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Info Cards (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Info Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand-200 shadow-soft-card space-y-6">
            <h3 className="font-bold text-xl text-charcoal-900">
              Office & Studio Details
            </h3>

            <div className="space-y-4 text-xs text-charcoal-600">
              
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-sand-100 text-gold-600 flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-charcoal-900 font-bold mb-0.5">Office & Showroom Address</strong>
                  <span>{address}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-sand-100 text-gold-600 flex-shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-charcoal-900 font-bold mb-0.5">Direct Helpline</strong>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-gold-600 transition-colors">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-sand-100 text-gold-600 flex-shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-charcoal-900 font-bold mb-0.5">Email Inquiries</strong>
                  <a href={`mailto:${email}`} className="hover:text-gold-600 transition-colors">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-sand-100 text-gold-600 flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-charcoal-900 font-bold mb-0.5">Visiting Hours</strong>
                  <span>Monday – Sunday: 10:00 AM – 8:30 PM (Open 7 Days)</span>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp Action */}
            <div className="pt-4 border-t border-sand-200">
              <button
                onClick={() => openWhatsApp(buildCustomDesignMessage())}
                className="w-full btn-whatsapp py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Chat Instantly on WhatsApp</span>
              </button>
            </div>

          </div>

          {/* Showroom Amenities Card */}
          <div className="bg-sand-50/80 p-6 rounded-3xl border border-sand-200 shadow-sm space-y-3 text-xs text-charcoal-700">
            <span className="text-[10px] text-gold-700 font-bold uppercase tracking-wider block">
              Showroom Amenities
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-gold-600" />
                <span>Valet Parking</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-gold-600" />
                <span>50+ Fabric Library</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>3D Room Preview</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-600" />
                <span>Master Architects</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-sand-200 shadow-soft-card space-y-6">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              Direct Inquiry
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight mt-1">
              Let's Discuss Your Project
            </h2>
            <p className="text-xs text-charcoal-500 font-light mt-1">
              Your inquiry will be logged directly into our system and attended to within 2 business hours.
            </p>
          </div>

          {submitSuccess ? (
            <div className="p-8 bg-green-50 border border-green-200 rounded-2xl text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
              <h3 className="text-xl font-bold text-green-900">
                Thank You! Your Inquiry Has Been Received.
              </h3>
              <p className="text-xs text-green-700 max-w-sm mx-auto">
                A Jay Furniture design specialist will reach out to you via WhatsApp / Phone shortly.
              </p>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="btn-secondary text-xs mt-3 py-2 px-5 rounded-full"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Mihir Sharma"
                    required
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.name ? 'border-red-400 focus:ring-red-400' : 'border-sand-300 focus:border-charcoal-900 focus:ring-charcoal-900'
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit number (e.g. 9876543210)"
                    required
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-sand-300 focus:border-charcoal-900 focus:ring-charcoal-900'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Email Address <span className="text-charcoal-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="mihir@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 bg-ivory-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai, Pune, Delhi..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 bg-ivory-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  How can we help you? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the wardrobes, beds, dressing tables, or modular furniture you wish to customize..."
                  required
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                    errors.message ? 'border-red-400 focus:ring-red-400' : 'border-sand-300 focus:border-charcoal-900 focus:ring-charcoal-900'
                  }`}
                />
                {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-3.5 text-xs font-bold rounded-full flex items-center justify-center gap-2 shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

      {/* FULL-WIDTH INTERACTIVE GOOGLE MAP SHOWCASE SECTION */}
      <section className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-sand-200/80 shadow-soft-card space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
              Interactive Map & Navigation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
              Locate Our Office & Flagship Showroom
            </h2>
            <p className="text-xs text-charcoal-500 font-light mt-1">
              Located in Bandra West, Mumbai. Get turn-by-turn directions directly via Google Maps.
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Linking+Road+Bandra+West+Mumbai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-dark self-start sm:self-auto text-xs py-2 px-5 flex items-center gap-2 shadow-md"
          >
            <Navigation className="w-3.5 h-3.5 text-gold-400" />
            <span>Open in Google Maps ↗</span>
          </a>
        </div>

        {/* Embedded Google Maps Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-sand-300 shadow-sm aspect-[16/9] sm:aspect-[21/9] w-full bg-sand-100">
          <iframe
            title="Jay Furniture Showroom Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4410940388147!2d72.83151477598858!3d19.04432135296811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c93bb923dfdb%3A0x6a0c5c4e9cb72b38!2sLinking%20Rd%2C%20Bandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full filter contrast-[1.02]"
          />

          {/* Floating Location Overlay Badge */}
          <div className="absolute top-4 left-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-sand-300 max-w-xs hidden sm:block">
            <div className="flex items-center gap-2 text-charcoal-900 font-bold text-xs">
              <div className="w-2.5 h-2.5 rounded-full bg-gold-500 animate-ping" />
              <span>Jay Furniture Experience Centre</span>
            </div>
            <p className="text-[11px] text-charcoal-600 mt-1 leading-relaxed">
              Industrial Design Area, S.V. Road, Bandra West, Mumbai 400053
            </p>
            <div className="mt-2 pt-2 border-t border-sand-200 flex items-center justify-between text-[10px] text-charcoal-500">
              <span>Open Today: 10am – 8:30pm</span>
              <span className="text-green-600 font-bold">Showroom Open</span>
            </div>
          </div>
        </div>

      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-sand-200/80 shadow-soft-card space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] uppercase tracking-widest font-semibold text-charcoal-400">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight">
            Everything You Need to Know
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-sand-200 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-charcoal-900 hover:bg-sand-50/50 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-xs text-charcoal-600 leading-relaxed font-light bg-sand-50/30">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Contact;
