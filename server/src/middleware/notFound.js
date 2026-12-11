/**
 * Jay Furniture — 404 Route Not Found Handler
 */
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.method} ${req.originalUrl}`,
    errors: ['The requested API endpoint does not exist.']
  });
};

module.exports = notFound;
