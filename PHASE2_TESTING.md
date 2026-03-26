# Phase 2 Authentication Testing Guide

This guide helps you verify that the authentication system is working correctly.

## Prerequisites

Before testing, ensure you've completed the following setup steps:

1. **MongoDB Atlas Setup**
   - Create a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
   - Create a new cluster (free tier available)
   - Set network access to "Allow access from anywhere" (   )
   - Create database user with username and password
   - Get connection string (mongodb+srv://...)
   - Important: Replace `<password>` with your actual database password

2. **Backend Environment (.env)**
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/amazonclone
   JWT_SECRET=your_super_secret_random_string_at_least_32_chars_long
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   ```

3. **Frontend Environment (.env)**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Step-by-Step Testing

### Step 1: Start the Backend Server

```bash
cd c:\My Websites\AmazonClone\backend
npm start
```

**Expected Output:**
```
Server running on port 5000
Attempting to connect to MongoDB...
MongoDB connected successfully
Database: amazonclone
API Routes mounted at /api
```

**Troubleshooting:**
- If you see "MongoDB connection error": Check your MONGODB_URI in .env and ensure your IP is whitelisted
- If you see "Port 5000 already in use": Change PORT in .env or kill existing process using port 5000
- If you see "JWT_SECRET not found": Ensure JWT_SECRET is in backend/.env

### Step 2: Start the Frontend Development Server

Open a **new terminal** and run:

```bash
cd c:\My Websites\AmazonClone\frontend
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view amazon-clone in the browser.
Local:     http://localhost:3000
```

Browser should automatically open to http://localhost:3000

### Step 3: Test the Registration Flow

1. **Navigate to registration page**
   - Click "Register" in the navbar (top-right)
   - Or directly go to http://localhost:3000/register

2. **Fill out registration form with:**
   - Name: `Test User`
   - Email: `testuser@example.com`
   - Password: `TestPassword123`
   - Confirm Password: `TestPassword123`

3. **Submit the form**
   - Click "Register" button
   - Should see success toast: "Account created successfully!"

4. **Verify the response**
   - Page should redirect to home page (`/`)
   - User should be logged in (see "Hi, Test User" in navbar)
   - Navbar should show "Orders" and "Logout" links

5. **Check browser's Local Storage**
   - Open DevTools: Press `F12`
   - Go to "Application" tab → "Local Storage"
   - Check for `token` key with a JWT value (starts with "eyJ")

### Step 4: Test the Login Flow

1. **Logout first**
   - Click "Logout" button in navbar
   - Should see success toast
   - Page redirects to home
   - Navbar now shows "Login" and "Register" links

2. **Navigate to login page**
   - Click "Login" in navbar
   - Or directly go to http://localhost:3000/login

3. **Method A: Manual login**
   - Email: `testuser@example.com`
   - Password: `TestPassword123`
   - Click "Login"

4. **Method B: Test credentials (demo feature)**
   - Click "Fill test credentials" link
   - Form auto-fills with test account
   - Click "Login"

5. **Verify login success**
   - Should see success toast
   - Page redirects to home
   - Navbar displays "Hi, Test User"
   - Logout link appears

### Step 5: Test Form Validation

**Register page validation:**
- Try registering with missing fields → Should show required field errors
- Try with invalid email format → Should show email validation error
- Try with password < 6 characters → Should show password length error
- Try with non-matching passwords → Should show password mismatch error

**Login page validation:**
- Try logging in with missing email → Should show email required error
- Try with invalid email format → Should show email format error
- Try with missing password → Should show password required error

### Step 6: Test Error Handling

1. **Duplicate email registration**
   - Try registering again with `testuser@example.com`
   - Should see error: "Email already registered"

2. **Wrong password login**
   - Email: `testuser@example.com`
   - Password: `WrongPassword`
   - Should see error: "Invalid email or password"

3. **Non-existent email login**
   - Email: `nonexistent@example.com`
   - Password: `TestPassword123`
   - Should see error: "Invalid email or password"

### Step 7: Test API Endpoints with Postman or curl

**Register Endpoint:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "postman@example.com",
    "password": "TestPassword123",
    "confirmPassword": "TestPassword123",
    "name": "Postman User"
  }'
```

**Expected Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "postman@example.com",
    "name": "Postman User",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Login Endpoint:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123"
  }'
```

**Expected Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439012",
    "email": "testuser@example.com",
    "name": "Test User",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:25:00Z"
  }
}
```

**Get Profile Endpoint (requires token):**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Expected Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439012",
    "email": "testuser@example.com",
    "name": "Test User",
    "role": "user",
    "phone": "",
    "address": "",
    "isActive": true,
    "createdAt": "2024-01-15T10:25:00Z"
  }
}
```

## Common Issues and Solutions

### Issue 1: CORS Error

**Error:** "Access to XMLHttpRequest blocked by CORS policy"

**Solution:**
- Ensure backend is running on port 5000
- Check `FRONTEND_URL` in backend .env matches your frontend URL (http://localhost:3000)
- Restart backend server after changes

### Issue 2: MongoDB Connection Fails

**Error:** "MongoDB connection error: connect ECONNREFUSED"

**Solution:**
- Verify MongoDB Atlas cluster is running
- Check MONGODB_URI format: `mongodb+srv://username:password@cluster.mongodb.net/dbname`
- Ensure you replaced `<password>` with actual password
- Whitelist your IP in MongoDB Atlas (Network Access: 0.0.0.0/0)

### Issue 3: Token Not Stored in LocalStorage

**Error:** "Login successful but redirect doesn't work"

**Solution:**
- Open DevTools → Application → Local Storage
- Check if `token` key exists
- If missing, check browser console for errors
- Verify Redux dispatch is working (check Redux DevTools if installed)

### Issue 4: Auth Pages Show Blank

**Error:** Pages don't display any content

**Solution:**
- Clear browser cache: Ctrl+Shift+Delete
- Hard refresh: Ctrl+Shift+R
- Check browser console (F12) for JavaScript errors
- Ensure all imports in Login.jsx and Register.jsx are correct

### Issue 5: Can't See Toast Notifications

**Error:** Success/error messages don't appear

**Solution:**
- Check that React Hot Toast is imported in App.jsx
- Verify `<Toaster />` component is in App.jsx
- Check browser console for errors
- Ensure toast.success() and toast.error() are called in components

## Phase 2 Completion Checklist

- [ ] Backend server starts without errors
- [ ] Frontend development server starts without errors
- [ ] Can register new user with valid credentials
- [ ] Registration stores JWT token in localStorage
- [ ] User data displays in navbar after registration
- [ ] Can logout successfully
- [ ] Can login with registered credentials
- [ ] Form validation shows correct error messages
- [ ] Duplicate email registration shows error
- [ ] Wrong password login shows error
- [ ] Protected route component works (token in localStorage = access, no token = redirect to login)
- [ ] API endpoints respond with correct status codes
- [ ] JWT token is valid and contains correct user data

## Next Steps

Once Phase 2 is fully tested and working:

1. Create Profile page to view/edit user information
2. Create Orders page to display user's orders
3. Proceed to Phase 3: Product Catalog & Shopping

## Useful Developer Tools

### 1. Redux DevTools Browser Extension
Install from Chrome Web Store to inspect Redux state in real-time

### 2. Postman
Free tool to test API endpoints: https://www.postman.com/downloads/

### 3. MongoDB Compass
GUI tool for MongoDB: https://www.mongodb.com/products/tools/compass

### 4. VS Code Extensions
- REST Client: Test API endpoints directly from VS Code
- Thunder Client: Built-in API testing
- ES7+ React/Redux/React-Native snippets

## Getting Help

If you encounter issues:

1. Check this testing guide and the Troubleshooting section
2. Review the error message in browser console (F12)
3. Check backend server logs for API errors
4. Verify all .env variables are correctly set
5. Make sure MongoDB connection is active (try connecting with MongoDB Compass)
6. Clear browser cache and local storage if pages look stale
