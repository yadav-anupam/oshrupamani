const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
} = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', authMiddleware, getProfile);
router.put('/profile', authMiddleware, updateProfile);
router.post('/logout', authMiddleware, logout);

module.exports = router;
