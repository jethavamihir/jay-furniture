/**
 * Jay Furniture — Product Controller
 */
const productService = require('../services/productService');
const { validateProductQueryParams } = require('../validators/productValidator');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getProducts = async (req, res, next) => {
  try {
    const validatedFilters = validateProductQueryParams(req.query);
    const result = await productService.getProducts(validatedFilters);

    return sendSuccess(
      res,
      result.products,
      'Products fetched successfully',
      200,
      result.pagination
    );
  } catch (error) {
    next(error);
  }
};

const getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const product = await productService.getProductBySlug(slug);

    if (!product) {
      return sendError(res, `Product not found with slug: ${slug}`, 404);
    }

    return sendSuccess(res, product, 'Product fetched successfully');
  } catch (error) {
    next(error);
  }
};

const getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = Math.min(20, Math.max(1, parseInt(req.query.limit, 10) || 8));
    const result = await productService.getFeaturedProducts(limit);

    return sendSuccess(res, result.products, 'Featured products fetched successfully');
  } catch (error) {
    next(error);
  }
};

const searchProducts = async (req, res, next) => {
  try {
    const search = req.query.q || req.query.search || '';
    const filters = validateProductQueryParams({ ...req.query, search });
    const result = await productService.getProducts(filters);

    return sendSuccess(
      res,
      result.products,
      `Search results for "${search}"`,
      200,
      result.pagination
    );
  } catch (error) {
    next(error);
  }
};

const getProductsByCategory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const filters = validateProductQueryParams({ ...req.query, category: slug });
    const result = await productService.getProducts(filters);

    return sendSuccess(
      res,
      result.products,
      `Products in category "${slug}" fetched successfully`,
      200,
      result.pagination
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
  searchProducts,
  getProductsByCategory,
};
