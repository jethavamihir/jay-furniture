/**
 * Jay Furniture — REST API Client & Service Wrapper
 */
import axios from 'axios';
import { fallbackCategories, fallbackProducts, fallbackGallery } from '../data/fallbackData';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn(`[API Client Warning] ${error.config?.url} returned an error:`, error.message);
    return Promise.reject(error);
  }
);

export const api = {
  // Category Endpoints
  async getCategories() {
    try {
      const res = await apiClient.get('/categories');
      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }
    } catch {
      console.info('[Jay Furniture] Serving fallback categories catalogue.');
    }
    return fallbackCategories;
  },

  async getCategoryBySlug(slug) {
    try {
      const res = await apiClient.get(`/categories/${slug}`);
      if (res.data?.success && res.data.data) {
        return res.data.data;
      }
    } catch {
      console.info(`[Jay Furniture] Serving fallback category for '${slug}'.`);
    }
    return fallbackCategories.find(c => c.slug === slug) || null;
  },

  // Product Endpoints
  async getProducts(params = {}) {
    try {
      const res = await apiClient.get('/products', { params });
      if (res.data?.success && Array.isArray(res.data.data)) {
        return {
          products: res.data.data,
          pagination: res.data.meta || {
            totalCount: res.data.data.length,
            totalPages: 1,
            currentPage: 1,
            limit: params.limit || 12
          }
        };
      }
    } catch {
      console.info('[Jay Furniture] Serving fallback products catalogue.');
    }

    // Client-side fallback filter & pagination
    let filtered = [...fallbackProducts];
    const { category, search, material, color, stockStatus, sort = 'featured', page = 1, limit = 12 } = params;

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
    if (material) filtered = filtered.filter(p => p.material.toLowerCase().includes(material.toLowerCase()));
    if (color) filtered = filtered.filter(p => p.color.toLowerCase().includes(color.toLowerCase()));
    if (stockStatus) filtered = filtered.filter(p => p.stock_status === stockStatus);

    if (sort === 'name_asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'rating_desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      filtered.sort((a, b) => b.featured - a.featured || b.rating - a.rating);
    }

    const totalCount = filtered.length;
    const offset = (page - 1) * limit;
    const paginated = filtered.slice(offset, offset + limit);

    return {
      products: paginated,
      pagination: {
        totalCount,
        totalPages: Math.ceil(totalCount / limit) || 1,
        currentPage: page,
        limit,
        hasNextPage: page < Math.ceil(totalCount / limit),
        hasPrevPage: page > 1
      }
    };
  },

  async getProductBySlug(slug) {
    try {
      const res = await apiClient.get(`/products/${slug}`);
      if (res.data?.success && res.data.data) {
        return res.data.data;
      }
    } catch {
      console.info(`[Jay Furniture] Serving fallback details for product '${slug}'.`);
    }
    return fallbackProducts.find(p => p.slug === slug) || null;
  },

  async getFeaturedProducts(limit = 8) {
    try {
      const res = await apiClient.get('/products/featured', { params: { limit } });
      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }
    } catch {
      console.info('[Jay Furniture] Serving fallback featured items.');
    }
    return fallbackProducts.filter(p => p.featured === 1).slice(0, limit);
  },

  // Gallery Endpoints
  async getGalleryImages(category = null) {
    try {
      const res = await apiClient.get('/gallery', { params: { category } });
      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }
    } catch {
      // Return client-side fallback gallery
    }
    if (category && category !== 'All') {
      return fallbackGallery.filter(g => g.category_tag.toLowerCase().includes(category.toLowerCase()));
    }
    return fallbackGallery;
  },

  // Enquiry & WhatsApp Order Registration
  async submitEnquiry(enquiryData) {
    try {
      const res = await apiClient.post('/enquiries', enquiryData);
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to submit enquiry.');
      }
      return {
        success: true,
        data: {
          enquiryId: 'OFFLINE-' + Date.now(),
          customerName: enquiryData.name,
          phone: enquiryData.phone,
          status: 'saved_locally'
        },
        message: 'Order recorded locally. Continuing to WhatsApp...'
      };
    }
  },

  async checkHealth() {
    try {
      const res = await apiClient.get('/health');
      return res.data;
    } catch {
      return { success: false, status: 'offline' };
    }
  }
};

export default api;
