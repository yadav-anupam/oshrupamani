import api from './api';

// Get all products with filters
export const getProducts = async (filters = {}) => {
  const { search, category, minPrice, maxPrice, rating, page = 1 } = filters;

  const params = {
    page,
    limit: 12,
  };

  if (search) params.search = search;
  if (category) params.category = category;
  if (minPrice) params.minPrice = minPrice;
  if (maxPrice) params.maxPrice = maxPrice;
  if (rating) params.rating = rating;

  return api.get('/products', { params });
};

// Get single product by ID
export const getProductById = async (id) => {
  return api.get(`/products/${id}`);
};

// Search products
export const searchProducts = async (query = '', page = 1) => {
  return api.get('/products/search', {
    params: {
      query,
      page,
      limit: 12,
    },
  });
};

// Get all categories
export const getCategories = async () => {
  return api.get('/products/categories');
};

// Get product reviews
export const getProductReviews = async (productId, page = 1) => {
  return api.get(`/products/${productId}/reviews`, {
    params: {
      page,
      limit: 10,
    },
  });
};

// Add review to product (requires authentication)
export const addReview = async (productId, rating, comment) => {
  return api.post(`/products/${productId}/reviews`, {
    rating,
    comment,
  });
};
