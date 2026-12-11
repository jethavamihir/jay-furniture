/**
 * Jay Furniture — Category Routes
 */
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// GET /api/categories
router.get('/', categoryController.getCategories);

// GET /api/categories/:slug
router.get('/:slug', categoryController.getCategory);

module.exports = router;
