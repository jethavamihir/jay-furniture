/**
 * Jay Furniture — Admin API Routes
 */
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

// Public Admin Login
router.post('/login', adminController.login);

// Protected Admin Endpoints
router.use(requireAdminAuth);

router.get('/me', adminController.getProfile);
router.get('/stats', adminController.getStats);

// Product CRUD
router.get('/products', adminController.getProducts);
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

// Customer Enquiries & WhatsApp Orders
router.get('/enquiries', adminController.getEnquiries);
router.put('/enquiries/:id/status', adminController.updateEnquiryStatus);
router.delete('/enquiries/:id', adminController.deleteEnquiry);

module.exports = router;
