/**
 * Jay Furniture — Indian Rupee (INR) Currency Formatter
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric price into INR currency representation (e.g. ₹45,000)
 * @param {number|string} amount
 * @returns {string} Formatted INR currency string
 */
export const formatINR = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹0';
  }
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  return inrFormatter.format(numericAmount);
};

/**
 * Calculates discount percentage
 * @param {number} originalPrice
 * @param {number} discountPrice
 * @returns {number} Percentage saved
 */
export const calculateDiscountPercentage = (originalPrice, discountPrice) => {
  if (!discountPrice || discountPrice >= originalPrice || originalPrice <= 0) {
    return 0;
  }
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
};
