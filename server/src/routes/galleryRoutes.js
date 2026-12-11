/**
 * Jay Furniture — Gallery Routes
 */
const express = require('express');
const router = express.Router();
const { galleryImages } = require('../data/seedData');
const { getPool, isDbConnected } = require('../config/db');
const { successResponse } = require('../utils/apiResponse');

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;

    if (isDbConnected()) {
      try {
        const pool = getPool();
        let query = 'SELECT * FROM gallery_images';
        const params = [];

        if (category && category !== 'All') {
          query += ' WHERE category_tag LIKE ?';
          params.push(`%${category}%`);
        }
        query += ' ORDER BY sort_order ASC, id ASC';

        const [rows] = await pool.query(query, params);
        if (rows && rows.length > 0) {
          return res.json(successResponse(rows));
        }
      } catch (err) {
        // Fallback to static seed data
      }
    }

    // Static fallback
    let result = [...galleryImages];
    if (category && category !== 'All') {
      result = result.filter(g => g.category_tag.toLowerCase().includes(category.toLowerCase()));
    }

    return res.json(successResponse(result));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
