/**
 * Jay Furniture — Admin HTTP Request Controller
 */
const adminService = require('../services/adminService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

class AdminController {

  async login(req, res, next) {
    try {
      const { email, username, password } = req.body;
      const identifier = email || username;

      if (!identifier || !password) {
        return res.status(400).json(errorResponse('Email/Username and Password are required.', 400));
      }

      const result = await adminService.login(identifier, password);
      return res.json(successResponse(result, 'Login successful'));
    } catch (error) {
      if (error.statusCode === 401) {
        return res.status(401).json(errorResponse(error.message, 401));
      }
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      return res.json(successResponse({ admin: req.admin }, 'Admin profile retrieved'));
    } catch (error) {
      next(error);
    }
  }

  async getStats(req, res, next) {
    try {
      const stats = await adminService.getDashboardStats();
      return res.json(successResponse(stats));
    } catch (error) {
      next(error);
    }
  }

  async getProducts(req, res, next) {
    try {
      const products = await adminService.getProducts(req.query);
      return res.json(successResponse(products));
    } catch (error) {
      next(error);
    }
  }

  async createProduct(req, res, next) {
    try {
      const { name } = req.body;
      if (!name || !name.trim()) {
        return res.status(400).json(errorResponse('Product name is required.', 400));
      }

      const created = await adminService.createProduct(req.body);
      return res.status(201).json(successResponse(created, 'Product created successfully'));
    } catch (error) {
      next(error);
    }
  }

  async updateProduct(req, res, next) {
    try {
      const { id } = req.params;
      const result = await adminService.updateProduct(id, req.body);
      return res.json(successResponse(result, 'Product updated successfully'));
    } catch (error) {
      next(error);
    }
  }

  async deleteProduct(req, res, next) {
    try {
      const { id } = req.params;
      await adminService.deleteProduct(id);
      return res.json(successResponse(null, 'Product deleted successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getEnquiries(req, res, next) {
    try {
      const enquiries = await adminService.getEnquiries(req.query);
      return res.json(successResponse(enquiries));
    } catch (error) {
      next(error);
    }
  }

  async updateEnquiryStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json(errorResponse('Status is required.', 400));
      }

      const result = await adminService.updateEnquiryStatus(id, status);
      return res.json(successResponse(result, 'Enquiry status updated'));
    } catch (error) {
      next(error);
    }
  }

  async deleteEnquiry(req, res, next) {
    try {
      const { id } = req.params;
      await adminService.deleteEnquiry(id);
      return res.json(successResponse(null, 'Enquiry deleted successfully'));
    } catch (error) {
      next(error);
    }
  }

}

module.exports = new AdminController();
