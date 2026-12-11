/**
 * Jay Furniture — Enquiry and Order Input Validator
 */

const validateEnquiryInput = (data) => {
  const errors = [];

  // Customer Name
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push('Full Name is required and must be at least 2 characters.');
  } else if (data.name.trim().length > 100) {
    errors.push('Full Name cannot exceed 100 characters.');
  }

  // Mobile Number (Indian 10-digit mobile number)
  // Accepts: 9876543210, +919876543210, +91-9876543210, 09876543210
  if (!data.phone || typeof data.phone !== 'string') {
    errors.push('Mobile Number is required.');
  } else {
    const cleanPhone = data.phone.replace(/[\s\-()]/g, '');
    const indianPhoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
    if (!indianPhoneRegex.test(cleanPhone)) {
      errors.push('Please provide a valid 10-digit Indian mobile number.');
    }
  }

  // Email (Optional)
  if (data.email && typeof data.email === 'string' && data.email.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.push('Please provide a valid email address or leave it empty.');
    }
  }

  // Items validation for orders
  if (data.enquiryType === 'whatsapp_order' || (data.items && Array.isArray(data.items))) {
    if (!Array.isArray(data.items) || data.items.length === 0) {
      errors.push('Your selection is empty. Please select at least one furniture product.');
    } else {
      data.items.forEach((item, index) => {
        if (!item.productName && !item.name) {
          errors.push(`Item #${index + 1} is missing a product title.`);
        }
        if (!item.quantity || typeof item.quantity !== 'number' || item.quantity < 1) {
          errors.push(`Item #${index + 1} has an invalid quantity (must be 1 or more).`);
        }
        if (item.price === undefined || typeof item.price !== 'number' || item.price < 0) {
          errors.push(`Item #${index + 1} has an invalid price.`);
        }
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitizedData: {
      name: data.name ? String(data.name).trim().slice(0, 100) : '',
      phone: data.phone ? String(data.phone).replace(/[\s\-()]/g, '').slice(-10) : '',
      email: data.email ? String(data.email).trim().toLowerCase().slice(0, 150) : null,
      city: data.city ? String(data.city).trim().slice(0, 100) : null,
      address: data.address ? String(data.address).trim().slice(0, 500) : null,
      message: data.message ? String(data.message).trim().slice(0, 1000) : null,
      enquiryType: data.enquiryType || (data.items && data.items.length > 0 ? 'whatsapp_order' : 'general_contact'),
      items: Array.isArray(data.items) ? data.items.map(i => ({
        productId: i.productId || i.id || null,
        productName: String(i.productName || i.name || '').trim().slice(0, 200),
        sku: String(i.sku || 'JF-GEN').trim().slice(0, 60),
        quantity: Math.max(1, parseInt(i.quantity, 10) || 1),
        price: parseFloat(i.price) || 0,
        variantInfo: i.variantInfo || i.color || i.finish || null
      })) : []
    }
  };
};

module.exports = {
  validateEnquiryInput,
};
