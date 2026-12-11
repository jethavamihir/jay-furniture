/**
 * Jay Furniture — Category Controller
 */
const categoryService = require('../services/categoryService');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories();
    return sendSuccess(res, categories, 'Categories fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getCategory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await categoryService.getCategoryBySlug(slug);

    if (!category) {
      return sendError(res, `Category not found with slug: ${slug}`, 404);
    }

    return sendSuccess(res, category, 'Category fetched successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategory,
};
