/**
 * Jay Furniture — Product Routes
 */
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products/featured
router.get('/featured', productController.getFeaturedProducts);

// GET /api/products/search
router.get('/search', productController.searchProducts);

// GET /api/products/category/:slug
router.get('/category/:slug', productController.getProductsByCategory);

// GET /api/products (with query params: search, category, minPrice, maxPrice, material, color, sort, page, limit)
router.get('/', productController.getProducts);

// GET /api/products/:slug
router.get('/:slug', productController.getProductBySlug);

module.exports = router;
