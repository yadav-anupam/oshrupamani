# Amazon Clone - Frontend React Application

A modern React frontend for an e-commerce platform with user authentication, product browsing, shopping cart, and admin dashboard.

## Tech Stack

- **React 18** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS/CSS Modules** - Styling
- **Stripe.js** - Payment integration
- **React Icons** - Icon library
- **React Hot Toast** - Notifications
- **Recharts** - Data visualization

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── redux/          # Redux store & slices
│   ├── services/       # API service layer
│   ├── styles/         # CSS stylesheets
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app routing
│   └── index.js        # React entry point
├── .env                # Environment variables
└── package.json
```

## Setup Instructions

### 1. Clone/Navigate to Project
```bash
cd c:\My Websites\AmazonClone\frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create/update `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_KEY=pk_test_your_stripe_public_key
```

### 4. Start Development Server
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Available Scripts

### `npm start`
Runs the app in development mode
- Open [http://localhost:3000](http://localhost:3000) to view in browser
- Page reloads when you make changes

### `npm build`
Builds the app for production to the `build/` folder
- Optimized build for best performance

### `npm test`
Launches the test runner in interactive watch mode

## Key Features (Phase-wise Implementation)

### Phase 2: Authentication
- User signup/login
- JWT token management
- Protected routes
- User profile

### Phase 3: Product Catalog
- Product listing with pagination
- Search and filtering
- Product detail pages
- Reviews and ratings
- Shopping cart

### Phase 4: Checkout & Orders
- Stripe payment integration
- Order creation and history
- Order status tracking

### Phase 5: Admin Dashboard
- Product management (CRUD)
- User management
- Order management
- Sales analytics & charts

## Redux State Management

### Slices
- `authSlice` - User authentication state
- `productSlice` - Product catalog state
- `cartSlice` - Shopping cart state
- `orderSlice` - Order data (Phase 4)
- `adminProductSlice` - Admin product management (Phase 5)
- `adminAnalyticsSlice` - Analytics data (Phase 5)

## API Integration

All API calls go through the centralized Axios instance in `src/services/api.js`:
- Automatically adds JWT token to requests
- Handles 401 errors (token expiration)
- Timeout set to 10 seconds

### Service Files
- `authService.js` - Login, register, profile
- `productService.js` - Product fetching
- `orderService.js` - Order operations
- `stripeService.js` - Payment operations
- `adminService.js` - Admin operations

## Routing

```
/                 - Home (product listing)
/product/:id      - Product detail
/cart             - Shopping cart
/checkout         - Checkout with Stripe
/orders           - User order history
/login            - User login
/register         - User registration
/admin/*          - Admin dashboard (protected)
```

## Component Hierarchy

```
App
├── Navbar
├── Routes
│  ├── Home
│  │  └── ProductCard (grid)
│  ├── ProductDetail
│  ├── Cart
│  ├── Checkout
│  │  └── StripeElement
│  ├── login/Register
│  └── Admin/
│     ├── AdminDashboard
│     ├── AdminProducts
│     ├── AdminUsers
│     └── AdminOrders
└── Footer
```

## Styling Approach

Using CSS modules combined with global CSS:
- `global.css` - Root variables and base styles
- `navbar.css`, `home.css`, etc. - Component-specific styles
- CSS variables for theming: `--primary-color`, `--secondary-color`, etc.

## Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:5000/api` |
| `REACT_APP_STRIPE_KEY` | Stripe public key | `pk_test_...` |

## Testing

Unit tests using Jest (to be implemented):
- Component tests
- Redux reducer tests
- API service mocking

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Optimizations

- Code splitting with `React.lazy()`
- Memoization with `React.memo`
- Redux for global state (avoid prop drilling)
- Image optimization (lazy loading, compression)
- Debounced search input

## Troubleshooting

**API calls failing with CORS error**
- Ensure backend is running on `localhost:5000`
- Check `.env` `REACT_APP_API_URL` is correct

**Stripe payment not working**
- Verify `REACT_APP_STRIPE_KEY` is from test mode
- Use test card: `4242 4242 4242 4242`

**Redux DevTools not showing**
- Install Redux DevTools browser extension
- Extension requires Redux state to be present

**Build fails**
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel login
vercel
```

### Netlify
- Connect GitHub repo
- Set build command: `npm run build`
- Set publish directory: `build/`

### Environment Variables in Production
Set on deployment platform:
- `REACT_APP_API_URL` = deployed backend URL
- `REACT_APP_STRIPE_KEY` = production Stripe key

## Learning Resources

- [React Docs](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Router](https://reactrouter.com)
- [Axios](https://axios-http.com)
- [Stripe Docs](https://stripe.com/docs)

## Notes

- All sensitive keys should be in `.env`, never commit them
- Use `REACT_APP_` prefix for env variables (CRA requirement)
- Frontend must be in separate folder from backend
- Keep public files in `public/` folder only

## Support

Refer to plan documentation for detailed implementation guide.
