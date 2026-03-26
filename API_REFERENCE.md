# API Reference - Phase 2

Complete documentation of all available API endpoints after Phase 2 implementation.

---

## Base URL

```
Development: http://localhost:5000/api
Production: (to be configured during deployment)
```

---

## Authentication Endpoints

### 1. Register User

Create a new user account.

**Request:**
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Validation Rules:**
- `name` - Required, min 2 characters
- `email` - Required, must be valid email format, must be unique
- `password` - Required, min 6 characters
- `confirmPassword` - Required, must match password

**Error Responses:**

```json
// 400 Bad Request - Missing field
{
  "success": false,
  "message": "Name is required"
}

// 409 Conflict - Email already exists
{
  "success": false,
  "message": "Email already registered. Please login or use a different email."
}

// 500 Server Error
{
  "success": false,
  "message": "Error registering user"
}
```

---

### 2. Login User

Authenticate with existing credentials.

**Request:**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Validation Rules:**
- `email` - Required, must be valid email format
- `password` - Required

**Error Responses:**

```json
// 401 Unauthorized - Wrong credentials
{
  "success": false,
  "message": "Invalid email or password"
}

// 403 Forbidden - Account inactive
{
  "success": false,
  "message": "Your account is inactive. Please contact support."
}

// 400 Bad Request - Missing field
{
  "success": false,
  "message": "Email is required"
}
```

---

### 3. Get User Profile

Retrieve currently authenticated user's profile.

**Request:**
```
GET /api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-123-4567",
    "address": "123 Main St, New York, NY 10001",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Headers Required:**
- `Authorization: Bearer <token>` - JWT token from login/register response

**Error Responses:**

```json
// 401 Unauthorized - Missing or invalid token
{
  "success": false,
  "message": "Token is missing or invalid. Please login."
}

// 401 Unauthorized - Token expired
{
  "success": false,
  "message": "Token has expired. Please login again."
}

// 404 Not Found - User not found
{
  "success": false,
  "message": "User not found"
}
```

---

### 4. Update User Profile

Update authenticated user's profile information.

**Request:**
```
PUT /api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+1-555-999-8888",
  "address": "456 Oak Ave, Boston, MA 02101"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Updated",
    "email": "john@example.com",
    "phone": "+1-555-999-8888",
    "address": "456 Oak Ave, Boston, MA 02101",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:35:00Z"
  }
}
```

**Request Body (All fields optional):**
- `name` - User's full name
- `phone` - Contact phone number
- `address` - User's address

**Headers Required:**
- `Authorization: Bearer <token>` - JWT token

**Error Responses:**

```json
// 401 Unauthorized - Missing or invalid token
{
  "success": false,
  "message": "Token is missing or invalid. Please login."
}

// 400 Bad Request - Validation error
{
  "success": false,
  "message": "Phone number is invalid"
}
```

---

### 5. Logout User

Logout the authenticated user (frontend handles token removal).

**Request:**
```
POST /api/auth/logout
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Headers Required:**
- `Authorization: Bearer <token>` - JWT token

**Error Responses:**

```json
// 401 Unauthorized - Missing or invalid token
{
  "success": false,
  "message": "Token is missing or invalid. Please login."
}
```

**Frontend Handling:**
The frontend handles logout by:
1. Removing token from `localStorage`
2. Clearing Redux auth state
3. Redirecting to home page

---

## Health Check Endpoint

### Check Backend Status

Simple endpoint to verify backend server is running.

**Request:**
```
GET /api/health
```

**Response (200 OK):**
```json
{
  "message": "Backend server is running"
}
```

**No Authorization Required**

Use this to verify:
- Backend server is running
- API base URL is correct
- CORS is properly configured

---

## JWT Token Structure

All authentication endpoints return a JWT token that looks like:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJ1c2VyUm9sZSI6InVzZXIiLCJpYXQiOjE3MDUzMzAwMDAsImV4cCI6MTcwNTkzNTAwMH0.xyz...
```

**Token Content (Decoded):**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "userRole": "user",
  "iat": 1705330000,
  "exp": 1705935000
}
```

**Token Properties:**
- **Expires in:** 7 days
- **Storage:** Browser localStorage (key: `token`)
- **Usage:** Include in `Authorization: Bearer <token>` header for protected endpoints
- **Security:** Signed with `JWT_SECRET` from backend .env

---

## Headers Reference

### All Requests Should Include

**Content-Type (for POST/PUT requests):**
```
Content-Type: application/json
```

### Protected Endpoints Require

**Authorization Header:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Replace the token value with actual JWT from login/register response.

---

## Response Format

### Success Response

```json
{
  "success": true,
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Error Response

```json
{
  "success": false,
  "message": "Description of the error"
}
```

### Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Request successful | Login successful |
| 201 | Created - Resource created | User registered |
| 400 | Bad Request - Invalid input | Missing required field |
| 401 | Unauthorized - Auth failed | Invalid token or password |
| 403 | Forbidden - Not allowed | Admin-only endpoint, non-admin user |
| 404 | Not Found - Resource missing | User doesn't exist |
| 409 | Conflict - Duplicate resource | Email already registered |
| 500 | Server Error | Database connection error |

---

## Testing Examples

### Using curl

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPassword123",
    "confirmPassword": "TestPassword123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123"
  }'
```

**Get Profile (replace TOKEN with actual JWT):**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Update Profile:**
```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "phone": "+1-555-999-8888"
  }'
```

**Logout:**
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. **Create POST request** to `http://localhost:5000/api/auth/register`
2. **Go to Body tab** → Select "raw" and "JSON"
3. **Paste JSON body:**
   ```json
   {
     "name": "Test User",
     "email": "test@example.com",
     "password": "TestPassword123",
     "confirmPassword": "TestPassword123"
   }
   ```
4. **Click Send**
5. **Copy token** from response
6. **Create GET request** to `/api/auth/profile`
7. **Go to Headers tab** → Add:
   - Key: `Authorization`
   - Value: `Bearer [paste-token-here]`
8. **Click Send**

---

## Rate Limiting & Constraints

- **Token Expiration:** 7 days
- **Max Request Size:** 10MB
- **Connection Timeout:** 10 seconds
- **Max Concurrent Connections:** Unlimited (development)
- **Rate Limiting:** Not implemented (add in production)

---

## Future Endpoints (Phase 3+)

### Products Endpoints (Phase 3)
```
GET    /api/products
GET    /api/products/:id
GET    /api/products/search?query=...
POST   /api/products/:id/review (authenticated)
```

### Orders Endpoints (Phase 4)
```
POST   /api/orders (authenticated)
GET    /api/orders (authenticated)
GET    /api/orders/:id (authenticated)
```

### Admin Endpoints (Phase 5)
```
POST   /api/products (admin only)
PUT    /api/products/:id (admin only)
DELETE /api/products/:id (admin only)
GET    /api/admin/users (admin only)
GET    /api/admin/orders (admin only)
GET    /api/admin/analytics (admin only)
```

---

## Common Integration Patterns

### Frontend with Axios

**Using the API service:**
```javascript
import { loginUser, getUserProfile } from '../services/authService';

// Login
const response = await loginUser(email, password);
if (response.success) {
  localStorage.setItem('token', response.token);
  navigate('/');
}

// Get profile (token auto-attached by interceptor)
const profile = await getUserProfile();
console.log(profile.user.name);
```

**Or direct Axios call:**
```javascript
import api from '../services/api';

// Login
const response = await api.post('/auth/login', { email, password });
localStorage.setItem('token', response.data.token);

// Get profile (token auto-attached)
const profile = await api.get('/auth/profile');
```

---

## Error Handling Guide

### Common Errors & Fixes

**"Invalid email or password"**
- Double-check email spelling
- Ensure password is correct
- Verify user exists (try registering if not)

**"Token is missing or invalid"**
- Token not stored in localStorage
- Token formatted incorrectly in Authorization header
- Use: `Authorization: Bearer <token>` (not just `<token>`)

**"Email already registered"**
- Use different email for new account
- Or use login endpoint with existing email

**"CORS error"**
- Backend not running
- FRONTEND_URL not set in backend .env
- Missing CORS headers in server.js

**"Cannot reach http://localhost:5000"**
- Backend server not started
- Using wrong port number
- Check `PORT=5000` in .env or terminal output

---

## Security Notes

1. **Never expose tokens:**
   - Don't log tokens in console
   - Don't add to version control
   - Only send over HTTPS in production

2. **Token storage:**
   - localStorage is XSS-vulnerable
   - For production, consider httpOnly cookies
   - Current implementation suitable for MVP

3. **CORS configuration:**
   - Currently allows `FRONTEND_URL`
   - Restrict to specific origins in production
   - Never use `*` in production

4. **Password handling:**
   - Never send hashed password from backend
   - Always use HTTPS in production
   - Implement rate limiting for login attempts

---

## Troubleshooting

### API Returns 500 Error

**Check:**
1. Is MongoDB connected? (see backend terminal)
2. Is MongoDB_URI correct? (check .env)
3. Are indexes created? (automatic with Mongoose)
4. Is JWT_SECRET set? (check .env)

### Frontend Can't Reach Backend

**Check:**
1. Is backend running on port 5000?
2. Is REACT_APP_API_URL set to `http://localhost:5000/api`?
3. Is FRONTEND_URL set in backend .env to `http://localhost:3000`?
4. Check browser console for CORS errors

### Token Doesn't Persist

**Check:**
1. Is localStorage enabled?
2. Is token being saved after login?
3. Check browser: Open DevTools → Application → Local Storage → Look for `token` key
4. Is token being sent in Authorization header?

---

## Version Information

- **API Version:** 1.0 (v1)
- **Phase:** 2 (Authentication)
- **Last Updated:** Phase 2 Complete
- **Status:** ✅ Production Ready (for authentication)

---

## Next API Additions

When implementing Phase 3 (Products), new endpoints will be added:

```
GET /api/products              # List with filters
GET /api/products/:id          # Single product
POST /api/products/:id/review  # Add review
GET /api/products/search       # Search
```

---

**Questions?** See [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) or [PHASE2_TESTING.md](./PHASE2_TESTING.md)
