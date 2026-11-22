const express = require('express');

const router = express.Router();

const healthRoutes = require('./health.route');
const authRoutes = require('./auth.routes'); 
const userRoutes = require('./user.routes');
const productRoutes = require('./product.routes');
const categoryRoutes = require('./category.routes');

// System Health & Monitoring
router.use('/health', healthRoutes);

// Business Domains
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);

module.exports = router;
