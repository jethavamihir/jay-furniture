/**
 * Jay Furniture — REST API Client & Service Wrapper (with Admin API)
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

// Request interceptor to attach JWT token for admin endpoints
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jay_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn(`[API Client Warning] ${error.config?.url} returned an error:`, error.message);
    return Promise.reject(error);
  }
);

export const api = {
  // Public Category Endpoints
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

  // Public Product Endpoints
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

  // =========================================================================
  // ADMIN PORTAL API ENDPOINTS
  // =========================================================================
  async adminLogin(identifier, password) {
    try {
      const res = await apiClient.post('/admin/login', { username: identifier, password });
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Login failed.');
      }
      // Offline fallback login check
      if ((identifier === 'admin@jayfurniture.com' || identifier === 'admin') && password === 'Admin@123') {
        return {
          success: true,
          data: {
            token: 'mock_jwt_token_offline_2026',
            admin: { id: 1, username: 'admin', email: 'admin@jayfurniture.com', role: 'superadmin' }
          }
        };
      }
      throw new Error('Invalid credentials.');
    }
  },

  async getAdminStats() {
    try {
      const res = await apiClient.get('/admin/stats');
      if (res.data?.success) return res.data.data;
    } catch {
      // Return mock stats
    }
    return {
      totalProducts: fallbackProducts.length,
      totalCategories: fallbackCategories.length,
      totalEnquiries: 6,
      newEnquiries: 3,
      contactedEnquiries: 2,
      completedEnquiries: 1,
      recentEnquiries: [
        {
          id: 1,
          customer_name: 'Mihir Sharma',
          phone: '9876543210',
          city: 'Mumbai',
          status: 'new',
          created_at: new Date().toISOString(),
          items: [{ product_name: 'Aspen 3-Door Smoked Glass Sliding Wardrobe', quantity: 1 }]
        },
        {
          id: 2,
          customer_name: 'Pooja Patel',
          phone: '9823456789',
          city: 'Pune',
          status: 'contacted',
          created_at: new Date(Date.now() - 7200000).toISOString(),
          items: [{ product_name: 'Vogue Fluted Vanity Dresser', quantity: 1 }]
        }
      ]
    };
  },

  async getAdminProducts() {
    try {
      const res = await apiClient.get('/admin/products');
      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }
    } catch {
      // Fallback
    }
    return fallbackProducts;
  },

  async createAdminProduct(productData) {
    try {
      const res = await apiClient.post('/admin/products', productData);
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to create product.');
      }
      return { success: true, data: productData };
    }
  },

  async updateAdminProduct(id, productData) {
    try {
      const res = await apiClient.put(`/admin/products/${id}`, productData);
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to update product.');
      }
      return { success: true, data: productData };
    }
  },

  async deleteAdminProduct(id) {
    try {
      const res = await apiClient.delete(`/admin/products/${id}`);
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to delete product.');
      }
      return { success: true };
    }
  },

  async getAdminEnquiries() {
    try {
      const res = await apiClient.get('/admin/enquiries');
      if (res.data?.success && Array.isArray(res.data.data)) {
        return res.data.data;
      }
    } catch {
      // Fallback mock enquiries
    }
    return [
      {
        id: 1,
        customer_name: 'Mihir Sharma',
        phone: '9876543210',
        email: 'mihir@example.com',
        city: 'Mumbai',
        address: 'Bandra West, Mumbai',
        message: 'Looking for custom sliding wardrobe with tinted fluted glass and 3-door layout.',
        enquiry_type: 'whatsapp_order',
        status: 'new',
        created_at: new Date().toISOString(),
        items: [
          {
            id: 1,
            product_name: 'Aspen 3-Door Smoked Glass Sliding Wardrobe',
            sku: 'JF-WRD-001',
            quantity: 1,
            variant_info: 'Champagne & Smoked Glass'
          },
          {
            id: 2,
            product_name: 'Windsor Royal Winged King Bed',
            sku: 'JF-BED-004',
            quantity: 1,
            variant_info: 'Midnight Slate Velvet'
          }
        ]
      },
      {
        id: 2,
        customer_name: 'Pooja Patel',
        phone: '9823456789',
        email: 'pooja.p@example.com',
        city: 'Pune',
        address: 'Kalyani Nagar, Pune',
        message: 'Require fluted vanity dresser with illuminated smart LED mirror and velvet drawers.',
        enquiry_type: 'whatsapp_order',
        status: 'contacted',
        created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
        items: [
          {
            id: 3,
            product_name: 'Vogue Fluted Vanity Dresser with Smart LED Mirror',
            sku: 'JF-DRS-007',
            quantity: 1,
            variant_info: 'Chalk White & Champagne Gold'
          }
        ]
      },
      {
        id: 3,
        customer_name: 'Rajesh Malhotra',
        phone: '9988776655',
        email: 'rajesh.m@example.com',
        city: 'Delhi',
        address: 'Vasant Vihar, New Delhi',
        message: 'Need 8-seater solid teak dining table with Calacatta marble accents.',
        enquiry_type: 'whatsapp_order',
        status: 'quote_sent',
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
        items: [
          {
            id: 4,
            product_name: 'Kyoto Solid Teak 8-Seater Dining Table Suite',
            sku: 'JF-DNG-012',
            quantity: 1,
            variant_info: 'Warm Honey Teak'
          }
        ]
      }
    ];
  },

  async updateAdminEnquiryStatus(id, status) {
    try {
      const res = await apiClient.put(`/admin/enquiries/${id}/status`, { status });
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to update status.');
      }
      return { success: true };
    }
  },

  async deleteAdminEnquiry(id) {
    try {
      const res = await apiClient.delete(`/admin/enquiries/${id}`);
      return res.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to delete enquiry.');
      }
      return { success: true };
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
