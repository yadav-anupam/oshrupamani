# Quick Reference Card

## Project Structure at a Glance

```
AmazonClone/
├── backend/           # Node.js/Express API
├── frontend/          # React.js UI
├── SETUP.md          # Initial setup
├── PHASE2_TESTING.md # Auth testing
├── PHASE2_COMPLETE.md # What's done
├── PHASE3_PLAN.md    # Next phase
└── README.md         # Project overview
```

---

## Essential Commands

### Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start server (default port 5000)
npm start

# Start with custom port
PORT=5001 npm start
```

### Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server (default port 3000)
npm start

# Build for production
npm run build
```

### Git (Optional)

```bash
# Initialize repo
git init

# Create feature branch
git checkout -b feature/phase3-products

# Commit changes
git add .
git commit -m "Add product listing page"

# Switch branches
git checkout main
```

---

## Environment Variables

### Backend (.env)

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/amazonclone
JWT_SECRET=your_super_secret_random_string_here
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLIC_KEY=pk_test_...
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_KEY=pk_test_...
```

---

## Common API Patterns

### Creating a New Route

**routes/newfeature.js:**
```javascript
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { featureController } = require('../controllers/featureController');

router.get('/', featureController.getAll);
router.post('/', authMiddleware, featureController.create);
router.get('/:id', featureController.getOne);
router.put('/:id', authMiddleware, featureController.update);
router.delete('/:id', authMiddleware, featureController.delete);

module.exports = router;
```

**routes/index.js:**
```javascript
router.use('/newfeature', require('./newfeature'));
```

### Creating a New Mongoose Model

**models/NewModel.js:**
```javascript
const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('NewModel', schema);
```

### Creating a Controller

**controllers/featureController.js:**
```javascript
const Model = require('../models/NewModel');

exports.getAll = async (req, res, next) => {
  try {
    const items = await Model.find();
    res.status(200).json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const item = await Model.findById(req.params.id);
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await Model.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
```

---

## Common Redux Patterns

### Creating an Async Thunk

**redux/slices/featureSlice.js:**
```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as featureService from '../services/featureService';

export const fetchFeaturesAsync = createAsyncThunk(
  'feature/fetchFeatures',
  async (_, { rejectWithValue }) => {
    try {
      const response = await featureService.getFeatures();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const featureSlice = createSlice({
  name: 'feature',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeaturesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFeaturesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchFeaturesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default featureSlice.reducer;
```

### Using in a Component

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { fetchFeaturesAsync } from '../redux/slices/featureSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const { items, isLoading, error } = useSelector(state => state.feature);

  useEffect(() => {
    dispatch(fetchFeaturesAsync());
  }, [dispatch]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {items.map(item => <div key={item.id}>{item.name}</div>)}
    </div>
  );
}
```

---

## Testing with API

### API Health Check

```bash
curl http://localhost:5000/api/health
```

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123","name":"User"}'
```

### Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'
```

### Get Protected Endpoint

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## File Locations Quick Lookup

| Purpose | Location |
|---------|----------|
| User authentication | `backend/controllers/authController.js` |
| Auth middleware | `backend/middleware/auth.js` |
| User model | `backend/models/User.js` |
| Login page | `frontend/src/pages/Auth/Login.jsx` |
| Register page | `frontend/src/pages/Auth/Register.jsx` |
| Redux auth state | `frontend/src/redux/slices/authSlice.js` |
| API service | `frontend/src/services/api.js` |
| Auth service | `frontend/src/services/authService.js` |
| Navbar | `frontend/src/components/Navbar.jsx` |
| Protected route | `frontend/src/components/ProtectedRoute.jsx` |
| Global styles | `frontend/src/styles/global.css` |
| Auth styles | `frontend/src/styles/auth.css` |
| Express server | `backend/server.js` |
| Route aggregator | `backend/routes/index.js` |

---

## Database Collections (MongoDB)

After Phase 2, MongoDB contains:

```javascript
// Users (created during registration/seeding)
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  name: String,
  phone: String,
  address: String,
  role: String, // 'user' or 'admin'
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// Products (for Phase 3)
{
  _id: ObjectId,
  title: String,
  description: String,
  price: Number,
  discountPrice: Number,
  category: String,
  stock: Number,
  rating: Number,
  reviewCount: Number,
  reviews: [ObjectId], // Review references
  isDeleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// (Orders and Reviews for Phase 4+)
```

---

## Debugging Tips

### Browser Console Issues

**Check LocalStorage:**
```javascript
// Open browser console (F12)
localStorage.getItem('token')           // Should show JWT if logged in
localStorage.getItem('cartItems')      // Should show cart data
```

**Check Redux State (with Redux DevTools):**
- Install Redux DevTools Chrome extension
- Open DevTools → Redux tab
- Inspect `auth`, `cart`, `products` slices

### Backend Logs

```bash
# Monitor server while running
# Look for:
# ✅ "MongoDB connected successfully"
# ✅ "Server running on port 5000"
# ❌ "Cannot connect to MongoDB" (fix .env MONGODB_URI)
# ❌ "Port 5000 already in use" (use different port)
```

### API Testing

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Get verbose response
curl -v http://localhost:5000/api/auth/login

# Pretty print JSON
curl http://localhost:5000/api/health | json_pp
```

---

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| Cannot GET /api/products | Backend not running | Start backend: `npm start` |
| CORS error | Missing FRONTEND_URL in backend .env | Add `FRONTEND_URL=http://localhost:3000` |
| MongooseError: querySrv ECONNREFUSED | Wrong MongoDB URI | Check MONGODB_URI, whitelist IP in Atlas |
| JWT is malformed | Token in localStorage corrupted | Clear localStorage: `localStorage.clear()` |
| Port 5000 already in use | Another process on port | Use different port: `PORT=5001 npm start` |
| npm: command not found | Node.js not installed | Install Node.js from nodejs.org |

---

## Development Workflow

### 3-Terminal Setup (Recommended)

**Terminal 1: Backend**
```bash
cd backend
npm start
# Keep running - shows all API logs
```

**Terminal 2: Frontend**
```bash
cd frontend
npm start
# Auto-reloads when you save files
```

**Terminal 3: Git/Misc**
```bash
cd .
# Use for git commands, npm install, etc.
```

### Typical Development Session

1. Modify a component in `frontend/src/`
2. Frontend auto-refreshes (see changes immediately)
3. If modifying backend, restart backend with Ctrl+C and `npm start`
4. Test in browser at `http://localhost:3000`
5. Check API errors in browser console (F12)
6. Check backend logs in terminal 1
7. Commit changes: `git add . && git commit -m "message"`

---

## Useful Extensions & Tools

### VS Code Extensions
- **REST Client** - Test APIs without Postman
- **Thunder Client** - Built-in API testing
- **Redux DevTools** - Redux state inspection
- **ES7+ React Snippets** - Code autocomplete
- **Thunder Client** - API testing in VS Code
- **Prettier** - Code formatting

### Browser Extensions
- **Redux DevTools** - Inspect Redux state
- **React Developer Tools** - Inspect React components
- **Axios DevTools** - Monitor HTTP requests

### External Tools
- **Postman** - Advanced API testing
- **MongoDB Compass** - GUI for MongoDB
- **DBeaver** - Database client (if switching to SQL)

---

## Key Files to Know

### Backend Core Files (Usually Modify)
- `backend/models/` - Add new data models here
- `backend/controllers/` - Add business logic here
- `backend/routes/` - Add API endpoints here
- `backend/middleware/` - Add auth/validation here
- `backend/.env` - Store secrets (don't commit)

### Frontend Core Files (Usually Modify)
- `frontend/src/pages/` - Add new pages here
- `frontend/src/components/` - Reusable components here
- `frontend/src/redux/slices/` - Add state management here
- `frontend/src/services/` - Add data fetching here
- `frontend/src/styles/` - Add CSS here
- `frontend/src/App.jsx` - Update routes here
- `frontend/.env` - Store config (don't commit)

### Generally Don't Modify
- `package.json` - Only if adding dependencies
- `server.js` - Only if changing Express setup
- `index.js` - Entry point (rare changes)
- `store.js` - Only if adding new Redux slices

---

## Next Steps

### Right Now
✅ Phase 2 (Authentication) is complete and tested

### Next: Phase 3
- Create product listing pages
- Implement product filtering/search
- Add to cart functionality
- See `PHASE3_PLAN.md` for details

### Then: Phase 4
- Integrate Stripe payments
- Create order processing
- Implement checkout flow

### Finally: Phase 5
- Build admin dashboard
- User management
- Sales analytics
- Product management

---

## Pro Tips

1. **Use branches for each phase:**
   ```bash
   git checkout -b feature/phase3-products
   ```

2. **Commit frequently:**
   ```bash
   git commit -m "Add product card component"
   ```

3. **Test as you develop:**
   - Frontend: Check browser for UI issues
   - Backend: Check logs for API errors
   - Use curl/Postman to test endpoints before integrating into UI

4. **Keep .env files secret:**
   - Never commit .env to git
   - Use .env.example as template
   - Share .env.example with team, not actual .env

5. **Use Redux DevTools:**
   - Monitor state changes in real-time
   - Debug async thunks easily
   - Time-travel debugging

6. **Leverage hot-reload:**
   - Frontend automatically refreshes on save
   - Backend requires manual restart (Ctrl+C, npm start)
   - Speeds up development significantly

---

## Getting Help

### Documentation Files
- [SETUP.md](./SETUP.md) - Initial setup
- [PHASE2_TESTING.md](./PHASE2_TESTING.md) - Testing auth
- [PHASE3_PLAN.md](./PHASE3_PLAN.md) - Phase 3 planning
- [PHASE2_COMPLETE.md](./PHASE2_COMPLETE.md) - What's done
- [README.md](./README.md) - Project overview

### Check These First
1. Browser console (F12) - Shows errors
2. Backend terminal - Shows API logs
3. Network tab (F12) - Shows API requests
4. Redux DevTools - Shows state
5. This quick reference card!

---

**Last Updated:** Phase 2 Complete
**Status:** ✅ Authentication working, ready for Phase 3
**Next:** Start building products catalog
