/**
 * Jay Furniture — WhatsApp Message Builder & URL Generator
 */

const DEFAULT_WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';

/**
 * Formats a multi-product enquiry into a structured, elegant WhatsApp message without fixed price dependency.
 * @param {object} customerData - { name, phone, city, address, message }
 * @param {Array} items - Array of { product, quantity, selectedVariant }
 * @returns {string} Plaintext message ready for URL encoding
 */
export const buildWhatsAppOrderMessage = (customerData, items = []) => {
  const customerName = customerData.name || 'Valued Customer';
  const customerPhone = customerData.phone || 'N/A';
  const customerCity = customerData.city ? customerData.city.trim() : null;
  const customerAddress = customerData.address ? customerData.address.trim() : null;
  const customNotes = customerData.message ? customerData.message.trim() : null;

  const itemLines = items.map((item, index) => {
    const product = item.product || item;
    const qty = item.quantity || 1;

    let line = `${index + 1}. *${product.name}*\n`;
    line += `   • SKU: ${product.sku || 'N/A'}\n`;
    line += `   • Category: ${product.category_name || 'Bespoke Furniture'}\n`;
    line += `   • Quantity: ${qty} unit(s)\n`;
    if (product.material) {
      line += `   • Material: ${product.material}\n`;
    }
    if (product.dimensions) {
      line += `   • Dimensions: ${product.dimensions}\n`;
    }
    if (product.finish || item.selectedVariant) {
      line += `   • Finish/Variant: ${item.selectedVariant || product.finish}`;
    }
    return line;
  }).join('\n\n');

  let message = `Hello *Jay Furniture* Team,\n\n`;
  message += `I would like to enquire and request a custom quotation for the following furniture designs:\n\n`;
  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `${itemLines}\n`;
  message += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
  message += `*Customer Details:*\n`;
  message += `• *Name:* ${customerName}\n`;
  message += `• *Phone:* ${customerPhone}\n`;
  if (customerCity) {
    message += `• *City:* ${customerCity}\n`;
  }
  if (customerAddress) {
    message += `• *Delivery Address:* ${customerAddress}\n`;
  }
  if (customNotes) {
    message += `• *Customization Notes:* ${customNotes}\n`;
  }
  message += `\nPlease share customized quotation, finish/fabric sample catalogue, and delivery timeline for my space.\n\n`;
  message += `Thank you,\n${customerName}`;

  return message;
};

/**
 * Builds a single-product quick enquiry WhatsApp message
 * @param {object} product 
 * @returns {string}
 */
export const buildSingleProductEnquiryMessage = (product) => {
  let message = `Hello *Jay Furniture*,\n\n`;
  message += `I am interested in placing an enquiry for:\n`;
  message += `• *Design:* ${product.name}\n`;
  message += `• *SKU:* ${product.sku || 'N/A'}\n`;
  message += `• *Category:* ${product.category_name || 'Bespoke Furniture'}\n`;
  if (product.material) message += `• *Material:* ${product.material}\n`;
  if (product.dimensions) message += `• *Dimensions:* ${product.dimensions}\n`;
  if (product.finish) message += `• *Finish:* ${product.finish}\n\n`;
  message += `Please provide custom size quotation, material options, and showroom availability.\n\nThank you!`;
  return message;
};

/**
 * Builds a gallery design enquiry WhatsApp message
 * @param {object} galleryItem
 * @returns {string}
 */
export const buildGalleryEnquiryMessage = (galleryItem) => {
  let message = `Hello *Jay Furniture*,\n\n`;
  message += `I saw your installation showcase on your website and would like details for:\n`;
  message += `• *Showcase Title:* ${galleryItem.title}\n`;
  message += `• *Category:* ${galleryItem.category_tag}\n\n`;
  message += `Please connect me with your design team to discuss tailored measurements and finishes for my room.\n\nThank you!`;
  return message;
};

/**
 * Builds a custom design enquiry message
 * @returns {string}
 */
export const buildCustomDesignMessage = () => {
  let message = `Hello *Jay Furniture*,\n\n`;
  message += `I would like to discuss a *Custom / Bespoke Furniture Design* for my home / space.\n\n`;
  message += `I have specific floorplan dimensions and material preferences (Wardrobes, Beds, Dressing Tables, Sofas, Modular Kitchens, etc.). Please connect me with your design team.\n\nThank you!`;
  return message;
};

/**
 * Generates the full WhatsApp URL with URL-encoded parameters
 * @param {string} rawMessage 
 * @param {string} [phone] 
 * @returns {string}
 */
export const createWhatsAppUrl = (rawMessage, phone = DEFAULT_WHATSAPP_NUMBER) => {
  const cleanPhone = String(phone).replace(/\D/g, '');
  const encodedText = encodeURIComponent(rawMessage);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
};

/**
 * Opens WhatsApp in a new tab safely
 * @param {string} rawMessage 
 * @param {string} [phone] 
 */
export const openWhatsApp = (rawMessage, phone = DEFAULT_WHATSAPP_NUMBER) => {
  const url = createWhatsAppUrl(rawMessage, phone);
  window.open(url, '_blank', 'noopener,noreferrer');
};
