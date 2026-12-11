/**
 * Jay Furniture — Contact & Flagship Showroom Page
 */
import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { openWhatsApp, buildCustomDesignMessage } from '../utils/whatsapp';
import { validateCustomerForm } from '../utils/validation';
import api from '../services/api';

export const Contact = () => {
  const phone = import.meta.env.VITE_BUSINESS_PHONE || '+91 98765 43210';
  const email = import.meta.env.VITE_BUSINESS_EMAIL || 'contact@jayfurniture.com';
  const address = import.meta.env.VITE_BUSINESS_ADDRESS || 'Showroom 4B, Signature Avenue, Linking Road, Bandra West, Mumbai, 400050';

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
      q: "What warranty is included with Jay Furniture?",
      a: "All our solid hardwood frames, structural joints, German hydraulic storage beds, and Austrian Blum drawer runners come with our comprehensive 10-Year Frame Warranty."
    },
    {
      q: "Do you offer Pan-India delivery and installation?",
      a: "Yes. We provide white-glove doorstep delivery and expert on-site assembly across Mumbai, Pune, Delhi NCR, Bengaluru, Hyderabad, Chennai, Ahmedabad, Kolkata, and other major cities."
    }
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-cinematic font-semibold text-gold-600">
          Connect With Our Studio
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900">
          Contact Jay Furniture
        </h1>
        <p className="text-sm text-charcoal-500 font-light leading-relaxed">
          Whether you need a custom furniture quote, showroom consultation, or interior design collaboration, our team is at your service.
        </p>
      </div>

      {/* Main Grid: Contact Cards & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Direct Contact & Showroom Details (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* WhatsApp Direct Card */}
          <div className="p-6 bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#25D366]">
              <div className="p-3 bg-[#25D366] text-white rounded-xl">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-charcoal-900">
                  Instant WhatsApp Concierge
                </h3>
                <p className="text-xs text-charcoal-600">Fastest response for design & quotes</p>
              </div>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Message us directly on WhatsApp for real-time inventory checks, fabric video swatches, and custom quotes.
            </p>
            <button
              onClick={() => openWhatsApp(buildCustomDesignMessage())}
              className="w-full btn-whatsapp py-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Start WhatsApp Chat Now</span>
            </button>
          </div>

          {/* Showroom Details Box */}
          <div className="p-6 bg-white border border-beige-200 rounded-2xl space-y-5 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-charcoal-900 pb-2 border-b border-beige-200">
              Showroom & Workshop
            </h3>

            <div className="flex items-start gap-3.5 text-xs text-charcoal-600">
              <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-charcoal-900 block mb-0.5">Flagship Studio</strong>
                <span>{address}</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-xs text-charcoal-600">
              <Phone className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-charcoal-900 block mb-0.5">Direct Line</strong>
                <span>{phone}</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-xs text-charcoal-600">
              <Mail className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-charcoal-900 block mb-0.5">Email Inquiries</strong>
                <span>{email}</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-xs text-charcoal-600">
              <Clock className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-charcoal-900 block mb-0.5">Visiting Hours</strong>
                <span>Monday – Saturday: 10:30 AM – 8:30 PM (IST)</span>
                <span className="block text-charcoal-400">Sunday: By Prior Appointment Only</span>
              </div>
            </div>
          </div>

          {/* Map Preview Placeholder */}
          <div className="rounded-2xl overflow-hidden border border-beige-300 aspect-[16/9] relative bg-ivory-200 shadow-sm">
            <div className="absolute inset-0 bg-charcoal-900/10 flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-8 h-8 text-gold-600 mb-2 animate-bounce" />
              <strong className="font-serif text-sm text-charcoal-900">Jay Furniture Experience Centre</strong>
              <span className="text-[11px] text-charcoal-600 mt-1">Linking Road, Bandra West, Mumbai</span>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-beige-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-600">
              Send an Inquiry
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-1">
              Let's Discuss Your Project
            </h2>
            <p className="text-xs text-charcoal-500 mt-1">
              Your inquiry will be logged directly into our system and attended to within 2 business hours.
            </p>
          </div>

          {submitSuccess ? (
            <div className="p-8 bg-green-50 border border-green-200 rounded-xl text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
              <h3 className="font-serif text-xl font-bold text-green-900">
                Thank You! Your Inquiry Has Been Received.
              </h3>
              <p className="text-xs text-green-700 max-w-sm mx-auto">
                A Jay Furniture design specialist will reach out to you via WhatsApp / Phone shortly.
              </p>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="btn-secondary text-xs mt-3 py-2 px-4 rounded-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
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
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.name ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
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
                    placeholder="10-digit Indian phone (e.g. 9876543210)"
                    required
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="mihir@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    City / Locality
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai, Pune, Delhi"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-beige-300 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  How can we help with your furniture requirement?
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details on designs of interest, room dimensions, or customization preferences..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-beige-300 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Inquiry...</span>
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

      {/* FAQ Accordion Section */}
      <div className="max-w-4xl mx-auto space-y-6 pt-12 border-t border-beige-300">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-600">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-beige-200 overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-ivory-50 transition-colors"
                >
                  <span className="font-serif font-bold text-sm text-charcoal-900">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-gold-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-charcoal-400 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-charcoal-600 leading-relaxed border-t border-beige-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Contact;
