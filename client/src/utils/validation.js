/**
 * Jay Furniture — Form Validation Utilities
 */

/**
 * Validates Indian 10-digit mobile number
 * @param {string} phone 
 * @returns {boolean}
 */
export const isValidIndianPhone = (phone) => {
  if (!phone || typeof phone !== 'string') return false;
  const cleanPhone = phone.replace(/[\s\-()]/g, '');
  const indianPhoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
  return indianPhoneRegex.test(cleanPhone);
};

/**
 * Validates email format
 * @param {string} email 
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  if (!email) return true; // Optional field
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validates customer WhatsApp order or enquiry form
 * @param {object} formData
 * @param {boolean} requireItems
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export const validateCustomerForm = (formData, requireItems = true) => {
  const errors = {};

  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!formData.phone || !isValidIndianPhone(formData.phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
  }

  if (formData.email && !isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (requireItems && (!formData.items || formData.items.length === 0)) {
    errors.items = 'Your order selection is empty. Please select furniture items to order.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitizes input string to prevent injection
 * @param {string} input 
 * @returns {string}
 */
export const sanitizeInput = (input) => {
  if (!input || typeof input !== 'string') return '';
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 500);
};
