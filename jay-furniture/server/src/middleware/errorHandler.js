/**
 * Jay Furniture — Centralized Global Error Handler
 */
const logger = require('../utils/logger');
const env = require('../config/env');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);

  // Log error with structured information
  logger.error(`[${req.method}] ${req.originalUrl} - ${err.message}`, {
    stack: err.stack,
    ip: req.ip,
  });

  // Clean error message that never leaks sensitive database internals or paths
  let clientMessage = err.message || 'An unexpected internal error occurred.';
  let errors = [];

  if (err.name === 'ValidationError') {
    clientMessage = 'Validation failed.';
    errors = err.errors || [err.message];
  } else if (err.code && (err.code.startsWith('ER_') || err.code === 'ECONNREFUSED')) {
    // Mask raw MySQL errors
    clientMessage = 'Database service encountered an issue. Please try again.';
    errors = ['Database operation failed'];
  } else if (statusCode === 500 && env.NODE_ENV === 'production') {
    clientMessage = 'Internal Server Error. Please contact support.';
  }

  res.status(statusCode).json({
    success: false,
    message: clientMessage,
    errors: errors.length > 0 ? errors : [clientMessage],
    ...(env.NODE_ENV === 'development' && statusCode === 500 ? { devDetails: err.message } : {})
  });
};

module.exports = errorHandler;
