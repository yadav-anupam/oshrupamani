const Product = require("../models/Product");

// Get all products with filtering, search, and pagination
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, category, minPrice, maxPrice, search, rating } = req.query;

    // Build filter object
    const filter = { isDeleted: false };

    if (category) {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (rating) {
      filter.rating = { $gte: parseFloat(rating) };
    }

    // Calculate pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Fetch products
    const products = await Product.find(filter)
      .skip(skip)
      .limit(limitNum)
      .select("-isDeleted");

    // Get total count for pagination
    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limitNum);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalProducts,
        pageSize: limitNum,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Get single product by ID
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .select("-isDeleted")
      .populate("reviews");

    if (!product || product.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// Search products
exports.searchProducts = async (req, res, next) => {
  try {
    const { query = "", page = 1, limit = 12 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const filter = {
      isDeleted: false,
      $or: [
        { title: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    };

    const products = await Product.find(filter)
      .skip(skip)
      .limit(limitNum)
      .select("-isDeleted");

    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limitNum);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalProducts,
        pageSize: limitNum,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Get all categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Product.distinct("category", { isDeleted: false });

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (err) {
    next(err);
  }
};

// Add review to product (Protected route)
exports.addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const userId = req.userId; // From auth middleware
    const productId = req.params.id;

    // Validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const product = await Product.findById(productId);

    if (!product || product.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if user already reviewed this product
    const Review = require("../models/Review");
    const existingReview = await Review.findOne({ userId, productId });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this product",
      });
    }

    // Create review
    const review = await Review.create({
      userId,
      productId,
      rating,
      comment,
    });

    // Update product reviews array
    product.reviews.push(review._id);

    // Recalculate average rating
    const allReviews = await Review.find({ productId });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    product.rating = parseFloat(avgRating.toFixed(1));
    product.reviewCount = allReviews.length;
    await product.save();

    res.status(201).json({
      success: true,
      data: review,
      product: {
        id: product._id,
        rating: product.rating,
        reviewCount: product.reviewCount,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Get product reviews
exports.getProductReviews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const Review = require("../models/Review");
    const User = require("../models/User");

    const reviews = await Review.find({ productId: id })
      .skip(skip)
      .limit(limitNum)
      .sort({ createdAt: -1 })
      .lean();

    // Fetch user info for each review
    const reviewsWithUsers = await Promise.all(
      reviews.map(async (review) => {
        const user = await User.findById(review.userId).select("name email").lean();
        return { ...review, user };
      })
    );

    const totalReviews = await Review.countDocuments({ productId: id });
    const totalPages = Math.ceil(totalReviews / limitNum);

    res.status(200).json({
      success: true,
      data: reviewsWithUsers,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalReviews,
        pageSize: limitNum,
      },
    });
  } catch (err) {
    next(err);
  }
};
