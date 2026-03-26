# Amazon Clone - Backend API

A Node.js/Express REST API for an e-commerce platform with user authentication, product management, orders, and stripe payments.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Payments:** Stripe API
- **Image Storage:** Cloudinary
- **File Upload:** Multer

## Project Structure

```
backend/
├── models/           # MongoDB schemas
├── routes/           # API routes
├── controllers/      # Business logic
├── middleware/       # Auth, error handling
├── config/           # Configuration files
├── utils/            # Utility functions
├── server.js         # Express app initialization
├── .env              # Environment variables
└── package.json
```

## Setup Instructions

### 1. Clone Repository
```bash
cd c:\My Websites\AmazonClone\backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env` file and update with your values:
```bash
cp .env.example .env
```

Update these in `.env`:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A random secret for JWT signing
- `STRIPE_SECRET_KEY` - From Stripe dashboard
- `STRIPE_PUBLIC_KEY` - From Stripe dashboard
- `CLOUDINARY_*` - From Cloudinary dashboard

### 4. Start Development Server
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints (Phase-wise)

### Phase 2: Authentication
- `POST /api/auth/register` - User signup
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get current user

### Phase 3: Products
- `GET /api/products` - List products (with filters)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Phase 4: Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Phase 5: Admin
- `GET /api/admin/products` - List all products
- `GET /api/admin/users` - List all users
- `GET /api/admin/orders` - List all orders
- `GET /api/admin/stats` - Analytics data

## Environment Variables

See `.env` file for all required variables.

## Database Setup

1. Create MongoDB Atlas cluster: https://www.mongodb.com/cloud/atlas
2. Create database called `amazonclone`
3. Get connection URI and add to `.env`

## Testing the API

Use Postman or REST Client VS Code extension:

1. Register user: `POST /api/auth/register`
2. Login: `POST /api/auth/login`
3. Get products: `GET /api/products`

## Deployment

Deploy to Heroku, Railway, or Render:
1. Set environment variables in deployment platform
2. Push code to git repository
3. Platform will auto-deploy

## Notes

- All passwords are hashed with bcryptjs
- JWTs are sent in `Authorization: Bearer <token>` header
- Admin routes require admin role verification
- Images stored on Cloudinary (scalable, CDN)

## Troubleshooting

**MongoDB Connection Error**
- Verify `MONGODB_URI` in `.env`
- Check IP whitelist in MongoDB Atlas

**Stripe Errors**
- Ensure keys are from same environment (test/production)
- Check Stripe API documentation

**Port Already in Use**
- Change PORT in `.env` to different value
- Or kill process using port 5000

## Contact & Support

For issues, refer to plan documentation.
