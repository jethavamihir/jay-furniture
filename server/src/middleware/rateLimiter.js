/**
 * Jay Furniture — Rate Limiting Middlewares
 */
const rateLimit = require('express-rate-limit');

// General API rate limiter (150 requests per 15 minutes)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again later.',
    errors: ['Rate limit exceeded']
  }
});

// Stricter rate limiter for enquiry submissions (10 submissions per 15 minutes)
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many order or enquiry submissions from this IP. Please try again shortly.',
    errors: ['Submission rate limit exceeded']
  }
});

module.exports = {
  apiLimiter,
  enquiryLimiter,
};
