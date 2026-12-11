/**
 * Jay Furniture — Centralized Environment Configuration
 */
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER || '919876543210',
  BUSINESS_NAME: process.env.BUSINESS_NAME || 'Jay Furniture',
  BUSINESS_EMAIL: process.env.BUSINESS_EMAIL || 'contact@jayfurniture.com',
  BUSINESS_CITY: process.env.BUSINESS_CITY || 'Mumbai, India',

  JWT_SECRET: process.env.JWT_SECRET || 'jay_furniture_super_secret_jwt_key_2026',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: parseInt(process.env.DB_PORT || '3306', 10),
    USER: process.env.DB_USER || 'root',
    PASSWORD: process.env.DB_PASSWORD || '',
    NAME: process.env.DB_NAME || 'jay_furniture',
    CONNECTION_LIMIT: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
  }
};
