# Phase 3 Quick Start - Getting Products Running

Complete testing in 10 minutes!

## Step 1: Seed the Database (2 minutes)

```bash
cd c:\My Websites\AmazonClone\backend
npm run seed
```

**Expected Output:**
```
✅ Connected to MongoDB
✅ Inserted 20 products
✨ Database is ready for Phase 3 testing!
```

## Step 2: Start Backend Server (1 minute)

```bash
npm start
```

**Wait for:**
```
✅ MongoDB connected successfully
🚀 Backend server running on http://localhost:5000
API Routes mounted at /api
```

## Step 3: Start Frontend (New Terminal) (1 minute)

```bash
cd c:\My Websites\AmazonClone\frontend
npm start
```

**Browser opens to:** `http://localhost:3000`

## Step 4: Test Features (6 minutes)

### Test 1: Product Listing
1. Click "Shop" in navbar
2. See products in grid
3. Verify pagination (Next button visible)

### Test 2: Filters
1. Select category from dropdown
2. Set price range (e.g., 0-500)
3. Click "Apply Filters"
4. Products update ✓

### Test 3: Search
1. Type "laptop" in search box
2. Click "Apply Filters"
3. See matching products ✓

### Test 4: Add to Cart
1. Click "Add to Cart" on any product
2. See green toast notification ✓
3. Check navbar - cart count updates ✓

### Test 5: Pagination
1. Scroll down to bottom
2. Click "Next" button
3. New products load ✓
4. Page number updates ✓

### Test 6: Responsive
1. Press F12 (DevTools)
2. Click mobile icon
3. Try iPhone view
4. Filters collapse, grid responsive ✓

---

## Troubleshooting

### "Products endpoint not found"
```
❌ Backend not running
✓ Solution: Run `npm start` in backend terminal
```

### "Cannot get /api/products"
```
❌ Wrong API URL
✓ Check frontend/.env has:
  REACT_APP_API_URL=http://localhost:5000/api
```

### "No products showing"
```
❌ Database not seeded
✓ Solution: Run `npm run seed` in backend
```

### Grid not responsive
```
❌ CSS not applied
✓ Solution: Clear browser cache (Ctrl+Shift+Delete)
✓ Hard refresh with Ctrl+Shift+R
```

---

## API Testing with Curl

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Filter by Category
```bash
curl "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=500"
```

### Search Products
```bash
curl "http://localhost:5000/api/products/search?query=headphones"
```

### Get Categories
```bash
curl http://localhost:5000/api/products/categories
```

### Get Single Product
```bash
curl http://localhost:5000/api/products/{product_id}
```

---

## What's Working

✅ Product listing with pagination
✅ Filtering by category, price, rating
✅ Search functionality
✅ Add to cart
✅ Cart persists in localStorage
✅ Responsive mobile design
✅ Toast notifications

---

## What's Coming in Phase 4

- 🔄 Product detail page
- 🔄 Checkout flow
- 🔄 Stripe payment
- 🔄 Order history

---

## Next Command

When ready for Phase 4:
```bash
npm install stripe
```

---

**🎉 Phase 3 is LIVE! Enjoy shopping!**
