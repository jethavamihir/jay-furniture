/**
 * Jay Furniture — Main Server Entrypoint
 */
const app = require('./src/app');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');
const db = require('./src/config/db');

const server = app.listen(env.PORT, () => {
  logger.info(`=======================================================`);
  logger.info(` Jay Furniture API Server running in [${env.NODE_ENV}] mode`);
  logger.info(` Listening on Port : http://localhost:${env.PORT}`);
  logger.info(` Client URL Allowed : ${env.CLIENT_URL}`);
  logger.info(` Database Name     : ${env.DB.NAME}`);
  logger.info(`=======================================================`);
});

// Graceful shutdown handling
const gracefulShutdown = (signal) => {
  logger.info(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    logger.info('HTTP server closed.');
    if (db.pool) {
      try {
        await db.pool.end();
        logger.info('MySQL connection pool closed.');
      } catch (err) {
        logger.error('Error closing MySQL pool:', err);
      }
    }
    process.exit(0);
  });

  // Force close after 10s if hung
  setTimeout(() => {
    logger.error('Forced shutdown due to timeout.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

module.exports = server;
