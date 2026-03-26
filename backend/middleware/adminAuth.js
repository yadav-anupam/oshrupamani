// Check if user is admin (use after authMiddleware)
const adminAuth = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin role required.',
    });
  }

  next();
};

module.exports = adminAuth;
