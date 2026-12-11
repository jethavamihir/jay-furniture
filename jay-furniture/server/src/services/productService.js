/**
 * Jay Furniture — Product Service
 */
const db = require('../config/db');
const seedData = require('../data/seedData');
const logger = require('../utils/logger');

const getProducts = async (filters) => {
  const {
    page = 1,
    limit = 12,
    offset = 0,
    sort = 'featured',
    category,
    search,
    minPrice,
    maxPrice,
    material,
    color,
    stockStatus,
    featured
  } = filters;

  try {
    const isDbAlive = await db.checkHealth();
    if (isDbAlive) {
      const whereClauses = ['p.is_active = 1'];
      const queryParams = [];

      if (category) {
        whereClauses.push('(c.slug = ? OR p.category_id = ?)');
        queryParams.push(category, isNaN(category) ? -1 : parseInt(category, 10));
      }

      if (search) {
        whereClauses.push('(p.name LIKE ? OR p.short_description LIKE ? OR p.material LIKE ? OR p.sku LIKE ?)');
        const searchPattern = `%${search}%`;
        queryParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
      }

      if (minPrice !== null && minPrice !== undefined) {
        whereClauses.push('COALESCE(p.discount_price, p.price) >= ?');
        queryParams.push(minPrice);
      }

      if (maxPrice !== null && maxPrice !== undefined) {
        whereClauses.push('COALESCE(p.discount_price, p.price) <= ?');
        queryParams.push(maxPrice);
      }

      if (material) {
        whereClauses.push('p.material LIKE ?');
        queryParams.push(`%${material}%`);
      }

      if (color) {
        whereClauses.push('p.color LIKE ?');
        queryParams.push(`%${color}%`);
      }

      if (stockStatus) {
        whereClauses.push('p.stock_status = ?');
        queryParams.push(stockStatus);
      }

      if (featured !== null && featured !== undefined) {
        whereClauses.push('p.featured = ?');
        queryParams.push(featured ? 1 : 0);
      }

      const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

      // Determine Sort Order
      let orderBySql = 'ORDER BY p.featured DESC, p.rating DESC, p.created_at DESC';
      if (sort === 'price_asc') {
        orderBySql = 'ORDER BY COALESCE(p.discount_price, p.price) ASC';
      } else if (sort === 'price_desc') {
        orderBySql = 'ORDER BY COALESCE(p.discount_price, p.price) DESC';
      } else if (sort === 'newest') {
        orderBySql = 'ORDER BY p.created_at DESC';
      } else if (sort === 'name_asc') {
        orderBySql = 'ORDER BY p.name ASC';
      } else if (sort === 'rating_desc') {
        orderBySql = 'ORDER BY p.rating DESC';
      }

      // Count Query
      const countSql = `
        SELECT COUNT(DISTINCT p.id) AS total
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        ${whereSql}
      `;
      const [countResult] = await db.query(countSql, queryParams);
      const totalCount = countResult ? countResult.total : 0;

      // Data Query with primary image
      const dataSql = `
        SELECT 
          p.id, p.category_id, c.name AS category_name, c.slug AS category_slug,
          p.name, p.slug, p.sku, p.short_description, p.description,
          p.price, p.discount_price, p.material, p.color, p.finish, p.dimensions,
          p.stock_status, p.featured, p.is_active, p.rating, p.review_count, p.created_at,
          (
            SELECT pi.image_url 
            FROM product_images pi 
            WHERE pi.product_id = p.id 
            ORDER BY pi.is_primary DESC, pi.sort_order ASC, pi.id ASC 
            LIMIT 1
          ) AS primary_image,
          (
            SELECT pi2.image_url 
            FROM product_images pi2 
            WHERE pi2.product_id = p.id AND pi2.is_primary = 0 
            ORDER BY pi2.sort_order ASC, pi2.id ASC 
            LIMIT 1
          ) AS secondary_image
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        ${whereSql}
        ${orderBySql}
        LIMIT ? OFFSET ?
      `;

      const products = await db.query(dataSql, [...queryParams, limit, offset]);

      // Normalize images format for each product
      const formattedProducts = products.map(prod => ({
        ...prod,
        price: parseFloat(prod.price),
        discount_price: prod.discount_price ? parseFloat(prod.discount_price) : null,
        rating: parseFloat(prod.rating),
        images: [
          ...(prod.primary_image ? [{ image_url: prod.primary_image, is_primary: 1 }] : []),
          ...(prod.secondary_image ? [{ image_url: prod.secondary_image, is_primary: 0 }] : [])
        ]
      }));

      return {
        products: formattedProducts,
        pagination: {
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
          currentPage: page,
          limit,
          hasNextPage: page < Math.ceil(totalCount / limit),
          hasPrevPage: page > 1
        }
      };
    }
  } catch (error) {
    logger.warn(`ProductService fallback triggered: ${error.message}`);
  }

  // Resilient fallback to seedData
  let filtered = [...seedData.products].filter(p => p.is_active === 1);

  if (category) {
    filtered = filtered.filter(p => p.category_slug === category || String(p.category_id) === String(category));
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(s) ||
      p.short_description.toLowerCase().includes(s) ||
      p.material.toLowerCase().includes(s) ||
      p.sku.toLowerCase().includes(s)
    );
  }

  if (minPrice !== null && minPrice !== undefined) {
    filtered = filtered.filter(p => (p.discount_price || p.price) >= minPrice);
  }

  if (maxPrice !== null && maxPrice !== undefined) {
    filtered = filtered.filter(p => (p.discount_price || p.price) <= maxPrice);
  }

  if (material) {
    filtered = filtered.filter(p => p.material.toLowerCase().includes(material.toLowerCase()));
  }

  if (color) {
    filtered = filtered.filter(p => p.color.toLowerCase().includes(color.toLowerCase()));
  }

  if (stockStatus) {
    filtered = filtered.filter(p => p.stock_status === stockStatus);
  }

  if (featured !== null && featured !== undefined) {
    filtered = filtered.filter(p => (featured ? p.featured === 1 : true));
  }

  // Sort
  if (sort === 'price_asc') {
    filtered.sort((a, b) => (a.discount_price || a.price) - (b.discount_price || b.price));
  } else if (sort === 'price_desc') {
    filtered.sort((a, b) => (b.discount_price || b.price) - (a.discount_price || a.price));
  } else if (sort === 'name_asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'rating_desc') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => b.featured - a.featured || b.rating - a.rating);
  }

  const totalCount = filtered.length;
  const paginatedProducts = filtered.slice(offset, offset + limit);

  return {
    products: paginatedProducts,
    pagination: {
      totalCount,
      totalPages: Math.ceil(totalCount / limit) || 1,
      currentPage: page,
      limit,
      hasNextPage: page < Math.ceil(totalCount / limit),
      hasPrevPage: page > 1
    }
  };
};

const getProductBySlug = async (slug) => {
  try {
    const isDbAlive = await db.checkHealth();
    if (isDbAlive) {
      const productSql = `
        SELECT 
          p.id, p.category_id, c.name AS category_name, c.slug AS category_slug,
          p.name, p.slug, p.sku, p.short_description, p.description,
          p.price, p.discount_price, p.material, p.color, p.finish, p.dimensions,
          p.stock_status, p.featured, p.is_active, p.rating, p.review_count, p.created_at
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.slug = ? AND p.is_active = 1
        LIMIT 1
      `;
      const products = await db.query(productSql, [slug]);
      if (products.length === 0) return null;

      const product = products[0];

      // Fetch images
      const imagesSql = `
        SELECT id, image_url, alt_text, is_primary, sort_order
        FROM product_images
        WHERE product_id = ?
        ORDER BY is_primary DESC, sort_order ASC, id ASC
      `;
      const images = await db.query(imagesSql, [product.id]);

      // Fetch specifications
      const specsSql = `
        SELECT id, specification_name, specification_value, sort_order
        FROM product_specifications
        WHERE product_id = ?
        ORDER BY sort_order ASC, id ASC
      `;
      const specifications = await db.query(specsSql, [product.id]);

      return {
        ...product,
        price: parseFloat(product.price),
        discount_price: product.discount_price ? parseFloat(product.discount_price) : null,
        rating: parseFloat(product.rating),
        images,
        specifications
      };
    }
  } catch (error) {
    logger.warn(`ProductService getBySlug fallback for '${slug}': ${error.message}`);
  }

  const found = seedData.products.find(p => p.slug === slug && p.is_active === 1);
  return found || null;
};

const getFeaturedProducts = async (limit = 8) => {
  return await getProducts({ featured: true, limit, page: 1 });
};

module.exports = {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
};
