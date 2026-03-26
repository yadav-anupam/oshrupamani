const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  searchProducts,
  getCategories,
  addReview,
  getProductReviews,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/auth");
// Public routes
router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/categories", getCategories);
router.get("/:id", getProductById);
router.get("/:id/reviews", getProductReviews);

// Protected routes (authentication required)
router.post("/:id/reviews", authMiddleware, addReview);

module.exports = router;
