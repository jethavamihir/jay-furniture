/**
 * Jay Furniture — Product Query Parameter Validator & Sanitizer
 */

const validateProductQueryParams = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 12));
  const offset = (page - 1) * limit;

  const validSorts = ['featured', 'price_asc', 'price_desc', 'newest', 'name_asc', 'rating_desc'];
  const sort = validSorts.includes(query.sort) ? query.sort : 'featured';

  const category = query.category ? String(query.category).trim() : null;
  const search = query.search || query.q ? String(query.search || query.q).trim() : null;
  const minPrice = query.minPrice ? Math.max(0, parseFloat(query.minPrice)) : null;
  const maxPrice = query.maxPrice ? Math.max(0, parseFloat(query.maxPrice)) : null;
  const material = query.material ? String(query.material).trim() : null;
  const color = query.color ? String(query.color).trim() : null;
  const stockStatus = query.stockStatus ? String(query.stockStatus).trim() : null;
  const featured = query.featured !== undefined ? query.featured === 'true' || query.featured === '1' : null;

  return {
    page,
    limit,
    offset,
    sort,
    category,
    search,
    minPrice,
    maxPrice,
    material,
    color,
    stockStatus,
    featured
  };
};

module.exports = {
  validateProductQueryParams,
};
