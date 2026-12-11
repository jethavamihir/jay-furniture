/**
 * Jay Furniture — Category Service
 */
const db = require('../config/db');
const seedData = require('../data/seedData');
const logger = require('../utils/logger');

const getAllCategories = async () => {
  try {
    const isDbAlive = await db.checkHealth();
    if (isDbAlive) {
      const sql = `
        SELECT id, name, slug, description, image_url, sort_order, is_active, created_at
        FROM categories
        WHERE is_active = 1
        ORDER BY sort_order ASC, name ASC
      `;
      const categories = await db.query(sql);
      return categories;
    }
  } catch (error) {
    logger.warn(`CategoryService fallback triggered: ${error.message}`);
  }

  // Graceful fallback to static seed data
  return seedData.categories.filter(c => c.is_active === 1).sort((a, b) => a.sort_order - b.sort_order);
};

const getCategoryBySlug = async (slug) => {
  try {
    const isDbAlive = await db.checkHealth();
    if (isDbAlive) {
      const sql = `
        SELECT id, name, slug, description, image_url, sort_order, is_active, created_at
        FROM categories
        WHERE slug = ? AND is_active = 1
        LIMIT 1
      `;
      const results = await db.query(sql, [slug]);
      return results.length > 0 ? results[0] : null;
    }
  } catch (error) {
    logger.warn(`CategoryService fallback for slug '${slug}': ${error.message}`);
  }

  const found = seedData.categories.find(c => c.slug === slug && c.is_active === 1);
  return found || null;
};

module.exports = {
  getAllCategories,
  getCategoryBySlug,
};
