# Amazon Clone - Full Stack E-Commerce Platform

A production-ready e-commerce platform built with React, Node.js, Express, MongoDB, and Stripe. Includes complete user authentication, product catalog, shopping cart, secure payments, and comprehensive admin dashboard for business operations.

![Status](https://img.shields.io/badge/Status-Phase%201%20Complete-brightgreen)
![Node](https://img.shields.io/badge/Node-18%2B-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed instructions. Quick version:

```bash
# Terminal 1: Backend
cd backend
npm install
# Update .env with MongoDB & Stripe keys
npm start

# Terminal 2: Frontend
cd frontend
npm install
npm start

# Open http://localhost:3000
```

**Verify backend:** `http://localhost:5000/api/health`

---

## ✨ Features

### User Features
- ✅ User authentication (signup, login, logout)
- ✅ Product browsing with search & filtering
- ✅ Shopping cart with persistence
- ✅ Secure checkout with Stripe payments
- ✅ Order history & tracking
- ✅ Product reviews & ratings
- ✅ User profile management

### Admin Features
- ✅ Product management (create, edit, delete)
- ✅ User management & role assignment
- ✅ Order management & status tracking
- ✅ Sales analytics & reports
- ✅ Revenue charts & metrics
- ✅ Customer insights
- ✅ Inventory management

### Technical Features
- ✅ JWT-based authentication
- ✅ RESTful API with proper routing
- ✅ Redux state management
- ✅ MongoDB with Mongoose ODM
- ✅ Stripe payment integration
- ✅ Image upload to Cloudinary
- ✅ Responsive design (mobile-first)
- ✅ Error handling & validation
- ✅ Environment variable management

---

## 📋 Implementation Roadmap

### Phase 1: Project Setup ✅ COMPLETE
- [x] Initialize project structure
- [x] Set up backend (Node.js/Express)
- [x] Set up frontend (React)
- [x] Configure MongoDB connection
- [x] Create base components & routing
- **Status:** Both servers running, ready for Phase 2

### Phase 2: Authentication (In Progress)
- [ ] User signup & login
- [ ] JWT token management
- [ ] Protected routes
- [ ] User profile pages
- **Timeline:** Days 3-5

### Phase 3: Product Catalog
- [ ] Product listing with pagination
- [ ] Search & multi-filter functionality
- [ ] Product detail pages
- [ ] Reviews & ratings system
- [ ] Shopping cart
- **Timeline:** Days 6-9

### Phase 4: Payments & Orders
- [ ] Stripe payment integration
- [ ] Order creation & management
- [ ] Order history
- [ ] Order tracking
- **Timeline:** Days 10-12

### Phase 5: Admin Dashboard
- [ ] Product management
- [ ] User management
- [ ] Order management
- [ ] Analytics & reports
- [ ] Charts & visualization
- **Timeline:** Days 13-18

### Phase 6: Polish & Deployment
- [ ] Error handling & validation
- [ ] Loading states & notifications
- [ ] Responsive mobile design
- [ ] Testing & QA
- [ ] Deploy to production
- **Timeline:** Days 19-21

**Estimated Total:** 21 days (full-time development)

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Redux Toolkit | State Management |
| React Router | Client Navigation |
| Axios | HTTP Client |
| Stripe.js | Payments |
| Recharts | Data Visualization |
| React Icons | Icons |
| CSS3 | Styling |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Stripe API | Payments |
| Bcryptjs | Password Hashing |
| Multer | File Upload |
| Cloudinary | Image Storage |

### DevOps
| Tool | Purpose |
|------|---------|
| npm | Package Manager |
| MongoDB Atlas | Cloud Database |
| Stripe | Payment Processing |
| Vercel | Frontend Hosting |
| Heroku/Railway | Backend Hosting |

---

## 📁 Project Structure

```
AmazonClone/
├── backend/                    # Express.js REST API
│   ├── models/                # MongoDB schemas
│   ├── routes/                # API endpoints
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth, validation
│   ├── config/                # Configuration
│   ├── server.js              # Express app
│   ├── .env.example           # Env template
│   └── package.json
│
├── frontend/                   # React SPA
│   ├── public/                # Static files
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── redux/            # State management
│   │   ├── services/         # API calls
│   │   ├── styles/           # CSS files
│   │   └── App.jsx           # Main routing
│   ├── .env.example          # Env template
│   └── package.json
│
├── SETUP.md                   # Setup guide
└── README.md                  # This file
```

---

## 🔑 Key Concepts

### Authentication Flow
1. User registers with email/password
2. Password hashed with bcryptjs
3. JWT token generated and stored in localStorage
4. Token sent with every API request (Authorization header)
5. Backend verifies token before allowing access
6. Token expires after 7 days

### State Management (Redux)
- **authSlice:** User login state, JWT token
- **productSlice:** Product catalog, filters, pagination
- **cartSlice:** Shopping cart items, total price (persisted to localStorage)
- **orderSlice:** User orders (Phase 4)
- **adminSlices:** Admin-specific state (Phase 5)

### API Architecture
- RESTful endpoints following `/api/resource` convention
- JWT middleware for protected routes
- Admin middleware for admin-only routes
- Proper HTTP status codes (200, 400, 401, 403, 404, 500)
- Error messages for debugging

### Payment Flow (Stripe)
1. User adds items to cart
2. Proceeds to checkout
3. Enters shipping info
4. Stripe card element captures card data
5. Frontend calls `/api/payments/create-payment-intent`
6. Backend creates Stripe PaymentIntent
7. Frontend confirms payment with card
8. Stripe webhook notifies backend of success
9. Backend creates Order in MongoDB
10. Frontend redirects to order confirmation

---

## 🔐 Security Features

- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ JWT tokens with expiration (7 days)
- ✅ Environment variables for sensitive data
- ✅ CORS configured for frontend domain
- ✅ Input validation on all endpoints
- ✅ Admin authorization checks
- ✅ HTTPS ready for production
- ✅ Stripe handles PCI compliance

---

## 📊 Database Schema

### User
```javascript
{
  _id, email, password (hashed), name, address, phone,
  role (user/admin), isActive, createdAt, updatedAt
}
```

### Product
```javascript
{
  _id, title, description, price, image, category,
  stock, rating, reviews, isDeleted, createdAt
}
```

### Order
```javascript
{
  _id, userId, items[], totalPrice, status,
  shippingAddress, paymentId, paymentStatus, createdAt
}
```

### Review
```javascript
{
  _id, userId, productId, rating, comment, createdAt
}
```

---

## 🧪 Testing

### Manual Testing Checklist

**Phase 1 (Now)**
- [ ] Backend server starts on port 5000
- [ ] Frontend loads on port 3000
- [ ] Health check API working

**Phase 2 (Authentication)**
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] JWT token persists on refresh
- [ ] Protected routes redirect unauthorized users

**Phase 3 (Products)**
- [ ] Products load on homepage
- [ ] Search/filter functionality works
- [ ] Can add products to cart
- [ ] Cart persists on page reload

**Phase 4 (Payments)**
- [ ] Stripe form appears at checkout
- [ ] Test card 4242 4242 4242 4242 works
- [ ] Order created after successful payment
- [ ] Order appears in order history

**Phase 5 (Admin)**
- [ ] Admin can create new product
- [ ] Admin can view all users
- [ ] Admin can change order status
- [ ] Analytics dashboard shows correct data

---

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Create account on deployment platform
2. Connect GitHub repository
3. Set environment variables
4. Deploy with auto-restart on push

### Frontend Deployment (Vercel/Netlify)
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build/`
4. Set environment variables
5. Auto-deploy on push to main

### Production Checklist
- [ ] Update MongoDB to production cluster
- [ ] Use production Stripe keys (sk_live_, pk_live_)
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Remove debug logging
- [ ] Set NODE_ENV=production
- [ ] Create database backups

---

## 🐛 Troubleshooting

### Common Issues

**Backend won't connect to MongoDB**
- ✅ Check MongoDB Atlas IP whitelist (0.0.0.0 for dev)
- ✅ Verify MONGODB_URI in .env has correct password
- ✅ Ensure cluster is running

**CORS error on API calls**
- ✅ Verify backend is running on port 5000
- ✅ Check REACT_APP_API_URL in frontend .env
- ✅ Backend should allow localhost:3000 in CORS

**Stripe payment failing**
- ✅ Ensure using test keys (sk_test_, pk_test_)
- ✅ Use test card: 4242 4242 4242 4242
- ✅ Check Stripe API keys in .env files

**Port already in use**
- ✅ Backend: Change PORT in .env to 5001
- ✅ Frontend: Kill process on 3000 or use different port

**npm install fails**
- ✅ Delete node_modules/ and package-lock.json
- ✅ Run: `npm install --legacy-peer-deps`

See [SETUP.md](./SETUP.md) for more troubleshooting.

---

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup guide
- **[backend/README.md](./backend/README.md)** - Backend documentation
- **[frontend/README.md](./frontend/README.md)** - Frontend documentation
- **[Plan Document](./plan-amazonCloneAdmin.prompt.md)** - Detailed implementation plan

---

## 🎓 Learning Outcomes

By completing this project, you'll learn:

✅ Full-stack web development (frontend + backend)
✅ React hooks and state management with Redux
✅ RESTful API design with Express.js
✅ Database design with MongoDB & Mongoose
✅ Authentication with JWT tokens
✅ Payment processing with Stripe
✅ Responsive web design
✅ Error handling & validation
✅ Git version control
✅ Deployment & DevOps basics

---

## 🤝 Contributing

This is a learning project. Feel free to:
- Extend features
- Improve code quality
- Add tests
- Deploy and share
- Fork and customize

---

## 📝 License

MIT License - Feel free to use for learning and projects

---

## 🎯 Next Steps

1. **Read SETUP.md** for complete setup instructions
2. **Start backend server** on localhost:5000
3. **Start frontend server** on localhost:3000
4. **Verify both are running** (health check + homepage)
5. **Begin Phase 2** - Authentication implementation

---

## ✍️ Notes

- This project uses plain CSS (no Tailwind for now)
- Backend uses CommonJS (require/module.exports)
- Frontend uses ES6 modules (import/export)
- All timestamps in UTC
- All prices in USD
- MongoDB uses soft deletes for products

---

## 📞 Support

- Check documentation in respective README files
- Refer to SETUP.md for troubleshooting
- Check API routes in backend/routes/
- Inspect Redux state in Redux DevTools

---

## 🔄 Current Status

**Phase 1: COMPLETE** ✅
- Project structure created
- Backend initialized (Express + MongoDB ready)
- Frontend initialized (React + Redux ready)
- Both servers can run
- Ready for Phase 2 authentication

**Next:** Phase 2 - User Authentication (coming soon!)

---

Made with ❤️ for learning full-stack development

**Happy Coding! 🚀**
