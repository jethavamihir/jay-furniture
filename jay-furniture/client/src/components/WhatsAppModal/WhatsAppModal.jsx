/**
 * Jay Furniture — Customer Information & WhatsApp Order Modal (Bespoke Quote Mode)
 */
import React, { useState, useEffect } from 'react';
import { X, MessageSquare, ShieldCheck, CheckCircle, AlertCircle, Loader2, User, Phone, Mail, MapPin } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { validateCustomerForm } from '../../utils/validation';
import { buildWhatsAppOrderMessage, openWhatsApp } from '../../utils/whatsapp';
import api from '../../services/api';

export const WhatsAppModal = () => {
  const {
    isWhatsAppModalOpen,
    closeWhatsAppModal,
    selectedItems,
    totalQuantity,
  } = useOrderSelection();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isWhatsAppModalOpen) {
        closeWhatsAppModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWhatsAppModalOpen, closeWhatsAppModal]);

  if (!isWhatsAppModalOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionError(null);

    // Validate form data
    const validation = validateCustomerForm({ ...formData, items: selectedItems });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Prepare items payload for database registration
      const enquiryPayload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email ? formData.email.trim() : null,
        city: formData.city ? formData.city.trim() : null,
        address: formData.address ? formData.address.trim() : null,
        message: formData.message ? formData.message.trim() : null,
        enquiryType: 'whatsapp_order',
        items: selectedItems.map(item => ({
          productId: item.product?.id || item.id,
          productName: item.product?.name || item.name,
          sku: item.product?.sku || item.sku || 'JF-GEN',
          quantity: item.quantity || 1,
          price: 0,
          variantInfo: item.selectedVariant || item.product?.finish || null,
        }))
      };

      // 2. Persist order enquiry in MySQL backend
      const response = await api.submitEnquiry(enquiryPayload);

      if (response && response.success) {
        setSubmissionSuccess(true);

        // 3. Construct WhatsApp Message dynamically
        const whatsappMessage = buildWhatsAppOrderMessage(formData, selectedItems);

        // 4. Open WhatsApp in new tab
        setTimeout(() => {
          openWhatsApp(whatsappMessage);
          setIsSubmitting(false);
        }, 600);
      } else {
        throw new Error(response?.message || 'Database registration failed.');
      }
    } catch (err) {
      console.error('Failed to register WhatsApp order:', err);
      setSubmissionError(err.message || 'Unable to save order details. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal-950/80 backdrop-blur-md transition-opacity"
        onClick={closeWhatsAppModal}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white text-charcoal-900 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-beige-200 z-10 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={closeWhatsAppModal}
          className="absolute top-5 right-5 p-2 rounded-full text-charcoal-400 hover:text-charcoal-800 hover:bg-beige-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-[#25D366]/15 text-[#25D366]">
            <MessageSquare className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold text-charcoal-950">
              Request Quotation on WhatsApp
            </h3>
            <p className="text-xs text-charcoal-500 mt-0.5">
              Confirm your contact details to receive a customized estimate and finish options.
            </p>
          </div>
        </div>

        {/* Selected Order Summary Banner */}
        <div className="bg-ivory-100 rounded-xl p-4 mb-6 border border-beige-300/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
              {selectedItems.length} Furniture {selectedItems.length === 1 ? 'Design' : 'Designs'} Selected
            </div>
            <div className="text-xs text-charcoal-500 mt-0.5">
              {totalQuantity} total unit(s) for customized room layout
            </div>
          </div>
          <div className="text-right">
            <span className="px-2.5 py-1 rounded-md bg-charcoal-900 text-gold-300 text-[11px] font-semibold uppercase tracking-wider">
              Bespoke Quote
            </span>
          </div>
        </div>

        {/* Submission Error Alert */}
        {submissionError && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{submissionError}</span>
          </div>
        )}

        {/* Success Transition Alert */}
        {submissionSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="font-serif text-xl font-bold text-charcoal-900">
              Enquiry Registered Successfully!
            </h4>
            <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
              Redirecting you to WhatsApp with your pre-formatted enquiry details...
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  const msg = buildWhatsAppOrderMessage(formData, selectedItems);
                  openWhatsApp(msg);
                }}
                className="btn-whatsapp px-6 py-2.5 rounded-md text-xs font-bold"
              >
                Click here if WhatsApp didn't open automatically
              </button>
            </div>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Mihir Sharma"
                    required
                    className={`w-full pl-9 pr-3 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.name ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
                    }`}
                  />
                  <User className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                </div>
                {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Mobile Number (India) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit number (e.g. 9876543210)"
                    required
                    className={`w-full pl-9 pr-3 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
                    }`}
                  />
                  <Phone className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                </div>
                {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Email & City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Email Address <span className="text-charcoal-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="mihir@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 bg-ivory-50/50 ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : 'border-beige-300 focus:border-gold-500 focus:ring-gold-500'
                    }`}
                  />
                  <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                </div>
                {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  City / Location
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai, Pune, Delhi..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-beige-300 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
                  />
                  <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                Delivery Address <span className="text-charcoal-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Apartment, Street name, Locality"
                className="w-full px-3 py-2.5 rounded-lg border border-beige-300 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
              />
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                Room Dimensions & Finish Preferences
              </label>
              <textarea
                name="message"
                rows="2"
                value={formData.message}
                onChange={handleChange}
                placeholder="Specific wardrobe length, fabric colors (Velvet, Bouclé), or room blueprints..."
                className="w-full px-3 py-2 rounded-lg border border-beige-300 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
              />
            </div>

            {/* Privacy Note */}
            <div className="flex items-center gap-2 text-[11px] text-charcoal-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-gold-600 flex-shrink-0" />
              <span>Direct WhatsApp conversation with Jay Furniture design team only.</span>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-whatsapp py-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Enquiry & Preparing WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Continue to WhatsApp</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export default WhatsAppModal;
