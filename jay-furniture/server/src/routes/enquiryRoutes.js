/**
 * Jay Furniture — Enquiry and Order Routes
 */
const express = require('express');
const router = express.Router();
const enquiryController = require('../controllers/enquiryController');
const { enquiryLimiter } = require('../middleware/rateLimiter');

// POST /api/enquiries (rate limited to prevent spam)
router.post('/', enquiryLimiter, enquiryController.createEnquiry);

module.exports = router;
