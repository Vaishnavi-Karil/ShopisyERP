const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { redisClient } = require('../config/redis');

/**
 * @route   GET /api/health
 * @desc    Kubernetes / Docker Health & Readiness Check Endpoint
 * @access  Public
 */
router.get('/', (req, res) => {
  const mongoStatus = mongoose.connection.readyState === 1 ? 'healthy' : 'degraded';
  const redisStatus = redisClient && redisClient.status === 'ready' ? 'healthy' : 'inactive_or_standalone';

  const healthData = {
    status: 'healthy',
    uptime: `${process.uptime().toFixed(2)} seconds`,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    system: {
      nodeVersion: process.version,
      memoryUsage: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`,
      platform: process.platform
    },
    services: {
      database: mongoStatus,
      cacheEngine: redisStatus
    }
  };

  res.status(200).json(healthData);
});

module.exports = router;
