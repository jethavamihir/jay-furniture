/**
 * Jay Furniture — MySQL Connection Pool & Transaction Manager
 */
const mysql = require('mysql2/promise');
const env = require('./env');
const logger = require('../utils/logger');

let pool = null;
let isConnected = false;

try {
  pool = mysql.createPool({
    host: env.DB.HOST,
    port: env.DB.PORT,
    user: env.DB.USER,
    password: env.DB.PASSWORD,
    database: env.DB.NAME,
    waitForConnections: true,
    connectionLimit: env.DB.CONNECTION_LIMIT,
    queueLimit: 0,
    charset: 'utf8mb4',
    dateStrings: true,
  });

  // Test pool connectivity
  pool.getConnection()
    .then((connection) => {
      isConnected = true;
      logger.info(`Successfully connected to MySQL database: ${env.DB.NAME} on ${env.DB.HOST}:${env.DB.PORT}`);
      connection.release();
    })
    .catch((err) => {
      isConnected = false;
      logger.warn(`MySQL connection notice: ${err.message}.`);
      logger.info('Ensure MySQL service is running and database.sql is imported into MySQL Workbench.');
    });
} catch (error) {
  logger.error('Failed to initialize MySQL pool:', error);
}

/**
 * Execute parameterized query
 * @param {string} sql - SQL query with '?' placeholders
 * @param {Array} params - Array of parameters
 */
const query = async (sql, params = []) => {
  if (!pool) {
    throw new Error('Database connection pool is not initialized.');
  }
  const [results] = await pool.query(sql, params);
  return results;
};

/**
 * Get a connection from pool (useful for transactions)
 */
const getConnection = async () => {
  if (!pool) {
    throw new Error('Database connection pool is not initialized.');
  }
  return await pool.getConnection();
};

/**
 * Check if DB is active
 */
const checkHealth = async () => {
  try {
    if (!pool) return false;
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
};

module.exports = {
  pool,
  query,
  getConnection,
  checkHealth,
  get isConnected() {
    return isConnected;
  }
};
