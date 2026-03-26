# Amazon Clone - Complete Setup Guide

A full-stack e-commerce platform with React frontend, Node.js/Express backend, MongoDB database, Stripe payments, and comprehensive admin dashboard.

## Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ and npm installed
- MongoDB Atlas account (free tier available)
- Stripe account (free tier available)

### 1. Clone Project
```bash
cd c:\My Websites\AmazonClone
```

### 2. Backend Setup
```bash
cd backend

# Copy environment template
copy .env.example .env

# Update .env with your values:
# - MONGODB_URI
# - JWT_SECRET (generate random string)
# - STRIPE_SECRET_KEY
# - STRIPE_PUBLIC_KEY

# Install dependencies
npm install

# Start backend server (runs on port 5000)
npm start
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend

# Copy environment template
copy .env.example .env

# Update .env with Stripe key
# REACT_APP_STRIPE_KEY=pk_test_...
# REACT_APP_API_URL=http://localhost:5000/api

# Install dependencies
npm install

# Start frontend (runs on port 3000)
npm start
```

### 4. Verify Both Are Running
- Backend: `http://localhost:5000/api/health` → Should return success message
- Frontend: `http://localhost:3000` → Should load Amazon Clone homepage

---

## Detailed Setup Instructions

### Backend Setup (Node.js/Express)

#### Step 1: Navigate to Backend
```bash
cd c:\My Websites\AmazonClone\backend
```

#### Step 2: Configure Environment Variables
Copy and update `.env`:
```bash
copy .env.example .env
```

Edit `.env` with your values:
```
PORT=5000
NODE_ENV=development

# MongoDB - Get connection string from MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/amazonclone

# JWT - Generate secure random string
JWT_SECRET=your_super_secret_random_string_here
JWT_EXPIRE=7d

# Stripe - Get from https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_test_4eC39HqLyjWDarhtT657tLT100
STRIPE_PUBLIC_KEY=pk_test_4eC39HqLyjWDarhtT657tLT100

FRONTEND_URL=http://localhost:3000
```

#### Step 3: MongoDB Atlas Setup (Free)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account or login
3. Create new project
4. Build a database cluster (free tier)
5. Set network access to "0.0.0.0" (for development)
6. Create database user and password
7. Get connection string → copy to `.env` MONGODB_URI
8. Replace `<password>` with your database password

#### Step 4: Stripe Setup (Free)

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Create account or login
3. Go to Developers → API Keys
4. Copy "Secret key" → `STRIPE_SECRET_KEY`
5. Copy "Publishable key" → `STRIPE_PUBLIC_KEY`
6. Use test keys (start with `sk_test_` and `pk_test_`)

#### Step 5: Install Dependencies & Run
```bash
# Install all packages
npm install

# Start backend server
npm start

# Expected output:
# ✅ MongoDB connected successfully
# 🚀 Backend server running on http://localhost:5000
```

**Test it works:**
```bash
# In another terminal
curl http://localhost:5000/api/health
# Should return: {"message":"Backend server is running"}
```

---

### Frontend Setup (React)

#### Step 1: Navigate to Frontend
```bash
cd c:\My Websites\AmazonClone\frontend
```

#### Step 2: Configure Environment Variables
```bash
copy .env.example .env
```

Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_KEY=pk_test_4eC39HqLyjWDarhtT657tLT100
```

**Important:** 
- Copy `REACT_APP_STRIPE_KEY` from Stripe publishable key
- Must start with `pk_` (public key, not secret key)

#### Step 3: Install Dependencies & Run
```bash
# Install packages
npm install

# Start dev server
npm start

# Browser should open to http://localhost:3000
# You'll see a hot-reload message if working correctly
```

---

## Troubleshooting

### Backend Issues

**"MongoDB connection error"**
- Verify `MONGODB_URI` in `.env` is correct
- Check IP whitelist in MongoDB Atlas (should be 0.0.0.0 for dev)
- Verify database password is correct

**"Port 5000 already in use"**
- Change `PORT` in `.env` to different value (e.g., 5001)
- Or kill process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)

**"npm: command not found"**
- Node.js not installed correctly
- Restart terminal after Node.js installation
- Verify: `node --version` and `npm --version`

### Frontend Issues

**"Cannot GET /api/products"**
- Backend not running
- Verify backend is on `http://localhost:5000`
- Check `REACT_APP_API_URL` in `.env`

**"Stripe key is invalid"**
- Using secret key instead of publishable key
- Must use `pk_test_` key, not `sk_test_`
- Regenerate keys in Stripe dashboard

**"npm install fails"**
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install --legacy-peer-deps
```

**"React app won't start"**
```bash
# Port 3000 might be in use
# Change in .env or kill process
# Try: npm start -- --port 3001
```

---

## Project Structure

```
AmazonClone/
├── backend/
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API endpoints
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth, error handling
│   ├── config/            # Database config
│   ├── utils/             # Helpers
│   ├── server.js          # Express entry point
│   ├── .env               # Environment (DON'T COMMIT)
│   ├── .env.example       # Template
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── redux/         # State management
│   │   ├── services/      # API calls
│   │   ├── styles/        # CSS files
│   │   ├── utils/         # Helpers
│   │   ├── App.jsx        # Main routing
│   │   └── index.js
│   ├── .env               # Environment (DON'T COMMIT)
│   ├── .env.example       # Template
│   ├── package.json
│   └── README.md
│
├── SETUP.md               # This file
└── README.md              # Project overview
```

---

## Verification Checklist

After setup, verify everything works:

### Backend Checklist
- [ ] `npm start` runs without errors
- [ ] Logs show "✅ MongoDB connected successfully"
- [ ] Server running at `http://localhost:5000`
- [ ] Health check returns success: `GET /api/health`

### Frontend Checklist
- [ ] `npm start` opens browser to `http://localhost:3000`
- [ ] Amazon Clone homepage loads
- [ ] No console errors in browser DevTools
- [ ] Navbar visible with "Featured Products" section

### Backend-Frontend Integration
- [ ] Frontend loads without CORS errors
- [ ] Network tab shows successful calls to `localhost:5000/api`

---

## Next Steps

### Phase Implementation Status

1. **Phase 2: Authentication** ✅ **COMPLETE**
   - ✅ User model with password hashing (bcryptjs)
   - ✅ JWT middleware for authorization
   - ✅ Auth controller (register, login, profile, logout)
   - ✅ Auth routes (5 endpoints)
   - ✅ Redux auth slice with async thunks
   - ✅ Login/Register pages with validation
   - ✅ Protected route component
   - ✅ Error handling & form validation
   
   **Testing:** See [PHASE2_TESTING.md](./PHASE2_TESTING.md) for complete testing walkthrough

2. **Phase 3: Products** - Build product catalog
   - Create product routes and controllers
   - Implement product filtering and search
   - Build product listing page
   - Add to cart functionality

3. **Phase 4: Payments** - Integrate Stripe
   - Create Order model
   - Implement Stripe payment flow
   - Test with card 4242 4242 4242 4242

4. **Phase 5: Admin Dashboard** - Build admin panel
   - Product management
   - User & order management
   - Analytics & reports

---

## Phase 2 Quick Test

After setup, quickly verify authentication is working:

```bash
# Terminal 1: Start backend
cd backend && npm start

# Terminal 2: Start frontend
cd frontend && npm start

# Then:
# 1. Open http://localhost:3000
# 2. Click "Register" and create an account
# 3. Verify JWT token is stored in browser's Local Storage
# 4. Logout and login again
```

See [PHASE2_TESTING.md](./PHASE2_TESTING.md) for detailed testing instructions.

---

## Development Workflow

### Terminal Setup (Recommended)

**Terminal 1: Backend**
```bash
cd c:\My Websites\AmazonClone\backend
npm start
# Keep running - shows DB connection and API logs
```

**Terminal 2: Frontend**
```bash
cd c:\My Websites\AmazonClone\frontend
npm start
# Keep running - shows build logs and hot-reload
```

**Terminal 3: Additional (Git, other commands)**
```bash
cd c:\My Websites\AmazonClone
git status
# Use for git commands and other utilities
```

### Making Changes

**Backend:**
1. Edit file in `backend/` folder
2. Backend auto-restarts (if using nodemon in future)
3. Test via Postman or browser

**Frontend:**
1. Edit file in `frontend/src/`
2. Browser automatically reloads (hot reload)
3. DevTools shows errors instantly

---

## Useful Testing Commands

### Test Backend API (Postman or curl)

```bash
# Check server health
curl http://localhost:5000/api/health

# List products (when implemented)
curl http://localhost:5000/api/products

# Login (when implemented)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

### Test Frontend

- Open Chrome DevTools: F12
- Go to Network tab to see API requests
- Go to Console to see JS errors
- Go to Redux DevTools to inspect state (after installing extension)

---

## Git Setup (Optional)

```bash
# Initialize git repo
cd c:\My Websites\AmazonClone
git init

# Ignore files
# (Already have .gitignore in both backend/ and frontend/)

# First commit
git add .
git commit -m "Initial project setup"

# Create feature branches for each phase
git checkout -b feature/authentication
git checkout -b feature/products
git checkout -b feature/payments
git checkout -b feature/admin-dashboard
```

---

## Deployment Checklist

Before deploying to production:

- [ ] Update MongoDB to production cluster
- [ ] Change `NODE_ENV=production` in backend `.env`
- [ ] Use production Stripe keys (sk_live_ and pk_live_)
- [ ] Set strong `JWT_SECRET` (random 64+ chars)
- [ ] Remove debug logs from code
- [ ] Add rate limiting to API routes
- [ ] Enable HTTPS on frontend
- [ ] Test payment flow end-to-end
- [ ] Set CORS to allow only frontend domain
- [ ] Create production backups

---

## Quick Reference

| Component | URL | Port | Tech |
|-----------|-----|------|------|
| Frontend | http://localhost:3000 | 3000 | React |
| Backend API | http://localhost:5000/api | 5000 | Express.js |
| MongoDB | Atlas cloud | 27017 | NoSQL |
| Stripe | dashboard.stripe.com | - | Payment |

---

## Support & Resources

- **MongoDB Docs:** https://docs.mongodb.com
- **Stripe Docs:** https://stripe.com/docs
- **Express.js Guide:** https://expressjs.com
- **React Docs:** https://react.dev
- **Redux Toolkit:** https://redux-toolkit.js.org

---

## Environment Checklist

Before running, ensure you have:
- [ ] Node.js v18+ installed
- [ ] npm v9+ available
- [ ] MongoDB Atlas account & cluster
- [ ] Stripe account (free tier)
- [ ] Text editor (VS Code recommended)
- [ ] Browser (Chrome, Firefox, Safari, Edge)

You're all set! Happy coding! 🚀
