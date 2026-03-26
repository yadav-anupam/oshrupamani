# Phase 3: Product Catalog & Shopping - Implementation Plan

## Overview

Phase 3 implements the product catalog and shopping cart functionality. Users will be able to browse products, search, filter, and add items to their cart.

## Deliverables

### Backend Tasks

#### 1. Product Routes (`backend/routes/product.js`)
- `GET /api/products` - List all products with filtering, search, pagination
- `GET /api/products/:id` - Get single product details
- `POST /api/products/:id/review` - Add review to product
- `GET /api/products/search` - Search products by name/description

#### 2. Product Controller (`backend/controllers/productController.js`)
- `getProducts()` - Fetch with filters: category, minPrice, maxPrice, searchQuery, page
- `getProductById()` - Single product with reviews populated
- `addReview()` - Validate rating (1-5), attach userId, prevent duplicate reviews
- `searchProducts()` - Full-text search on title and description

#### 3. Cart Routes (`backend/routes/cart.js`) - Optional for Phase 3
- Cart managed locally via Redux (frontend)
- Backend endpoints added in Phase 4 (orders)

#### 4. Database Seeding
- Seed database with 20-50 test products
- Include various categories: Electronics, Clothing, Books, etc.
- Seed with images (Cloudinary URLs or placeholder images)

### Frontend Tasks

#### 1. Product Components

**ProductCard.jsx** - Reusable product card component
```javascript
Props:
  - product
  - onAddToCart (callback)
  - onViewDetails (callback)

Features:
  - Display product image
  - Show product name, price, discount
  - Display rating and review count
  - Add to Cart button
  - Quick view link
```

**ProductFilters.jsx** - Filter sidebar
```javascript
Features:
  - Search input
  - Category dropdown/filter
  - Price range slider (min-max)
  - Rating filter (1-5 stars)
  - Clear filters button
```

**ProductGrid.jsx** - Product listing grid
```javascript
Features:
  - Responsive grid layout (1-4 columns based on screen)
  - Display ProductCard for each item
  - Pagination buttons
  - Loading spinner
  - No products message
```

#### 2. Product Pages

**Products.jsx** (or ProductCatalog.jsx)
- Product listing with filters
- Search functionality
- Pagination
- Sort options (price low-high, newest, best-seller)

**ProductDetail.jsx**
- Single product view
- Full image gallery
- Product details, specs, description
- Reviews list with ratings
- Add to cart button with quantity selector
- Reviews section with review form (authenticated users only)

#### 3. Redux Updates

**productSlice.js** - Existing slice needs updates
```javascript
State:
  - products: []
  - currentProduct: null
  - filters: { searchQuery, category, minPrice, maxPrice, rating }
  - pagination: { currentPage, totalPages, pageSize }
  - isLoading
  - error

Async Thunks:
  - fetchProductsAsync(filters, page)
  - fetchProductByIdAsync(id)
  - addReviewAsync({ productId, rating, comment })
  - searchProductsAsync(query)
```

#### 4. Styling

**products.css** - Product listing page
- Grid layout with responsive breakpoints
- Filter sidebar styling
- Product card layout

**product-detail.css** - Single product page
- Image gallery layout
- Product info layout
- Reviews section styling

#### 5. Cart Integration

**Update cartSlice.js** with:
- `addToCart(product, quantity)` - Add with quantity selector
- Keep localStorage persistence
- Calculate totalPrice and itemCount

**Update Navbar.jsx**:
- Cart link shows itemCount badge (already implemented)
- Should work seamlessly with new product pages

### Testing Requirements

#### Backend API Tests

```bash
# Get all products with filters
curl "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=500"

# Get single product
curl http://localhost:5000/api/products/:id

# Add review (authenticated)
curl -X POST http://localhost:5000/api/products/:id/review \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rating": 5, "comment": "Great product!"}'

# Search products
curl "http://localhost:5000/api/products/search?query=laptop"
```

#### Frontend Tests

- [ ] Product listing page loads with products
- [ ] Filters work correctly (category, price range, rating)
- [ ] Search functionality returns matching products
- [ ] Pagination works (next/previous pages)
- [ ] Can click product to view details
- [ ] Product detail page shows all info
- [ ] Can add product to cart from listing or detail page
- [ ] Cart count in navbar updates
- [ ] Cart persists after page refresh
- [ ] Can adjust quantity in cart
- [ ] Reviews load on product detail page
- [ ] Authenticated users can submit review (form appears)
- [ ] Non-authenticated users see review form disabled or login prompt

## Implementation Order

### Week 2, Day 1-2 (Backend)

1. **Create Product Controller** (productController.js)
   - Implement getProducts with MongoDB filters
   - Implement getProductById
   - Implement addReview logic
   - Error handling and validation

2. **Create Product Routes** (routes/product.js)
   - Mount 4 main endpoints
   - Add auth middleware to review endpoint

3. **Update Routes Index** (routes/index.js)
   - Mount product routes at /api/products

4. **Database Seeding** (optional script)
   - Create seed.js script to populate test products
   - Run once to populate database

### Week 2, Day 3-4 (Frontend)

1. **Create Product Components**
   - ProductCard.jsx
   - ProductFilters.jsx
   - ProductGrid.jsx

2. **Create Product Pages**
   - Products.jsx (listing page)
   - ProductDetail.jsx (detail page)

3. **Update Redux**
   - Update productSlice.js with new async thunks
   - Test Redux DevTools to verify state updates

4. **Add Routing**
   - Add `/products` route to App.jsx
   - Add `/products/:id` route to App.jsx
   - Update Navbar to link to products

5. **Create CSS**
   - products.css
   - product-detail.css

### Week 2, Day 5 (Testing)

1. Functional testing of all features
2. Responsive design testing (mobile/tablet/desktop)
3. Error scenario testing
4. Performance optimization (lazy loading images, etc.)

## Key Technical Decisions

### Filtering Strategy
- Backend filters MongoDB documents using $match, $gte, $lte operators
- Frontend sends filter parameters as query string
- Redux caches current results for pagination

### Image Handling
- Use Cloudinary for product images (setup in Phase 4)
- For now, use placeholder images (via placeholder.com or similar)
- Lazy load images for performance

### Search Implementation
- MongoDB text indexes on Product title and description
- Full-text search via `$text` operator
- Frontend debounces search input (wait 300ms before searching)

### Reviews
- Prevent duplicate reviews using unique index on userId + productId
- Show reviews on product detail page
- Calculate average rating from reviews array

### Pagination
- Backend pagination with page and limit parameters
- Default 12 products per page
- Return totalPages to determine when to hide next button

## Dependencies

All dependencies already installed in Phase 1:
- React Router (for product routes)
- Axios (for API calls)
- Redux Toolkit (for state management)
- React Icons (for star ratings, filtering icons)
- Recharts (optional: for product analytics)

**No new npm packages needed** for basic Phase 3

## MongoDB Query Examples

```javascript
// Find products with filters
db.products.find({
  category: "Electronics",
  price: { $gte: 100, $lte: 500 }
}).limit(12).skip(0)

// Full-text search
db.products.find({ $text: { $search: "laptop" } })

// Get product with reviews populated (if using reference)
db.products.findOne({ _id: ObjectId }).populate('reviews')

// Update average rating after new review
db.products.updateOne(
  { _id: ObjectId },
  { $push: { reviews: reviewId } }
)
```

## Estimated Timeline

- **Backend**: 2-3 hours
- **Frontend**: 4-5 hours
- **Testing**: 1-2 hours
- **Total**: 7-10 hours

## Phase 2 Prerequisite

✅ Phase 2 (Authentication) **must be completed & tested** before Phase 3

- Cannot implement reviews without user authentication
- Protected routes needed for authenticated API endpoints
- Redux auth state needed for conditional form rendering

## Known Challenges

1. **Image Upload/Management** - Deferred to Phase 4 (Cloudinary setup)
2. **Advanced Filtering** - Start simple (category, price), expand later
3. **Performance** - May need pagination optimization if product count grows
4. **Reviews** - Moderation features deferred to Phase 5 (admin dashboard)

## Optional Enhancements

- Product recommendations based on viewed products
- Recently viewed products sidebar
- Wishlist functionality
- Product comparison feature
- Stock status indicators
- Discount badges

## Ready to Start?

When ready to begin Phase 3:

1. Ensure Phase 2 is fully tested and working
2. Create feature branch: `git checkout -b feature/phase3-products`
3. Start with backend: Product controller and routes
4. Then implement frontend components
5. Test each feature as you go
6. Commit regularly: `git commit -m "Add product listing page"`

---

**Questions?** Check Phase 2 Testing Guide or refer to existing models/controllers for patterns.
