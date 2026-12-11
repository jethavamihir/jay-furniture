/**
 * Jay Furniture — Health Check Route
 */
const express = require('express');
const router = express.Router();
const db = require('../config/db');
const env = require('../config/env');

router.get('/', async (req, res) => {
  const isDbAlive = await db.checkHealth();
  res.status(200).json({
    success: true,
    message: 'Jay Furniture API Server is healthy and running.',
    timestamp: new Date().toISOString(),
    database: {
      status: isDbAlive ? 'connected' : 'offline_fallback_active',
      name: env.DB.NAME,
    },
    version: '1.0.0'
  });
});

module.exports = router;
