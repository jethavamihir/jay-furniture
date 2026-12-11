/**
 * Jay Furniture — Admin Authentication & JWT Verification Middleware
 */
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { errorResponse } = require('../utils/apiResponse');

const requireAdminAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(errorResponse('Access denied. No authentication token provided.', 401));
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json(errorResponse('Invalid token format.', 401));
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json(errorResponse('Session expired. Please log in again.', 401));
    }
    return res.status(401).json(errorResponse('Invalid authentication token.', 401));
  }
};

module.exports = {
  requireAdminAuth
};
