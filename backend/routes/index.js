const express = require('express');
const authRoutes = require('./auth');
const productRoutes = require('./products');

const router = express.Router();

// Mount auth routes
router.use('/auth', authRoutes);

// Mount product routes
router.use('/products', productRoutes);

// Placeholder routes for other phases
router.get('/orders', (req, res) => {
  res.json({ message: 'Orders endpoint (Phase 4)' });
});

router.get('/admin', (req, res) => {
  res.json({ message: 'Admin endpoint (Phase 5)' });
});

module.exports = router;
