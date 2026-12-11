/**
 * Jay Furniture — Backend Unit & Integration Tests (including Admin Tests)
 */
const { describe, it } = require('node:test');
const assert = require('node:assert');

const { validateEnquiryInput } = require('../src/validators/enquiryValidator');
const { validateProductQueryParams } = require('../src/validators/productValidator');
const categoryService = require('../src/services/categoryService');
const productService = require('../src/services/productService');
const adminService = require('../src/services/adminService');

describe('Jay Furniture Backend Validation & Admin Tests', () => {

  it('should validate and sanitize valid WhatsApp multi-order enquiry without mandatory price', () => {
    const validData = {
      name: 'Mihir Sharma',
      phone: '9876543210',
      email: 'mihir@example.com',
      city: 'Mumbai',
      enquiryType: 'whatsapp_order',
      items: [
        {
          productId: 1,
          productName: 'Aspen 3-Door Smoked Glass Sliding Wardrobe',
          sku: 'JF-WRD-001',
          quantity: 1,
          price: 0
        }
      ]
    };

    const result = validateEnquiryInput(validData);
    assert.strictEqual(result.isValid, true, 'Validation should pass for valid data');
    assert.strictEqual(result.errors.length, 0);
    assert.strictEqual(result.sanitizedData.name, 'Mihir Sharma');
    assert.strictEqual(result.sanitizedData.phone, '9876543210');
    assert.strictEqual(result.sanitizedData.items.length, 1);
    assert.strictEqual(result.sanitizedData.items[0].quantity, 1);
  });

  it('should reject enquiry with invalid Indian mobile number', () => {
    const invalidPhoneData = {
      name: 'Test Customer',
      phone: '12345', // Invalid
      items: [{ productName: 'Wardrobe', sku: 'JF-01', quantity: 1, price: 0 }]
    };

    const result = validateEnquiryInput(invalidPhoneData);
    assert.strictEqual(result.isValid, false);
    assert.ok(result.errors.some(e => e.includes('Indian mobile number')));
  });

  it('should reject empty order item list', () => {
    const emptyOrderData = {
      name: 'Test Customer',
      phone: '9876543210',
      enquiryType: 'whatsapp_order',
      items: []
    };

    const result = validateEnquiryInput(emptyOrderData);
    assert.strictEqual(result.isValid, false);
    assert.ok(result.errors.some(e => e.includes('empty')));
  });

  it('should parse and sanitize product query parameters correctly', () => {
    const params = {
      page: '2',
      limit: '15',
      sort: 'featured',
      category: 'wardrobes',
      search: 'glass',
      stockStatus: 'made_to_order'
    };

    const validated = validateProductQueryParams(params);
    assert.strictEqual(validated.page, 2);
    assert.strictEqual(validated.limit, 15);
    assert.strictEqual(validated.sort, 'featured');
    assert.strictEqual(validated.category, 'wardrobes');
    assert.strictEqual(validated.search, 'glass');
    assert.strictEqual(validated.stockStatus, 'made_to_order');
  });

  it('should fetch specific categories list successfully (Wardrobes, Beds, Dressing Tables, etc.)', async () => {
    const categories = await categoryService.getAllCategories();
    assert.ok(Array.isArray(categories));
    assert.strictEqual(categories.length, 10, 'Should have 10 specific categories');
    const wardrobes = categories.find(c => c.slug === 'wardrobes');
    const dressing = categories.find(c => c.slug === 'dressing-tables');
    const beds = categories.find(c => c.slug === 'beds');
    assert.ok(wardrobes, 'Should find wardrobes category');
    assert.ok(dressing, 'Should find dressing-tables category');
    assert.ok(beds, 'Should find beds category');
  });

  it('should fetch products catalog with filters and pagination', async () => {
    const result = await productService.getProducts({ limit: 4, page: 1 });
    assert.ok(Array.isArray(result.products));
    assert.strictEqual(result.products.length, 4);
    assert.ok(result.pagination);
    assert.strictEqual(result.pagination.currentPage, 1);
    assert.strictEqual(result.pagination.limit, 4);
  });

  it('should fetch single product by slug with images and specs', async () => {
    const product = await productService.getProductBySlug('aspen-3-door-glass-sliding-wardrobe');
    assert.ok(product, 'Product should be found');
    assert.strictEqual(product.sku, 'JF-WRD-001');
    assert.ok(product.material);
  });

  // Admin Portal Unit Tests
  it('should authenticate admin with valid credentials and return JWT token', async () => {
    const result = await adminService.login('admin@jayfurniture.com', 'Admin@123');
    assert.ok(result.token, 'JWT Token should be returned');
    assert.strictEqual(result.admin.username, 'admin');
    assert.strictEqual(result.admin.email, 'admin@jayfurniture.com');
  });

  it('should reject admin login with invalid password', async () => {
    await assert.rejects(
      async () => {
        await adminService.login('admin@jayfurniture.com', 'WrongPassword!123');
      },
      { statusCode: 401 }
    );
  });

  it('should retrieve admin dashboard stats', async () => {
    const stats = await adminService.getDashboardStats();
    assert.ok(stats.totalProducts > 0, 'Should return product count');
    assert.ok(stats.totalCategories > 0, 'Should return category count');
    assert.ok(Array.isArray(stats.recentEnquiries), 'Should return recent enquiries array');
  });

  it('should perform product creation, update, and deletion in admin service', async () => {
    // 1. Create
    const created = await adminService.createProduct({
      name: 'Test Artisan Console',
      category_id: 1,
      category_slug: 'wardrobes',
      sku: 'JF-TEST-999',
      material: 'Solid Burma Teak',
      dimensions: '180 x 40 x 85 cm',
      stock_status: 'in_stock',
      featured: true
    });
    assert.ok(created.id, 'Should generate product ID');

    // 2. Update
    const updated = await adminService.updateProduct(created.id, {
      material: 'American Walnut & Brass'
    });
    assert.ok(updated);

    // 3. Delete
    const deleted = await adminService.deleteProduct(created.id);
    assert.strictEqual(deleted.success, true);
  });

  it('should manage customer enquiries and status changes in admin service', async () => {
    const enquiries = await adminService.getEnquiries();
    assert.ok(Array.isArray(enquiries));
    if (enquiries.length > 0) {
      const firstId = enquiries[0].id;
      const statusRes = await adminService.updateEnquiryStatus(firstId, 'quote_sent');
      assert.strictEqual(statusRes.success, true);
    }
  });

});
